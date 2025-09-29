# Firebase Setup Instructions

## Step 1: Create a Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Create a project" (or "Add project")
3. Enter a project name (e.g., "tiktok-feed")
4. Disable Google Analytics (not needed for this project)
5. Click "Create project"

## Step 2: Get Your Configuration Keys

1. In your Firebase project, click the gear icon ⚙️ → "Project settings"
2. Scroll down to "Your apps" section
3. Click the "</>" (Web) icon to add a web app
4. Register your app with a nickname (e.g., "TikTok Feed Web")
5. You'll see your Firebase configuration - it looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

6. Copy each of these values to your `.env.local` file:
   - apiKey → NEXT_PUBLIC_FIREBASE_API_KEY
   - authDomain → NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   - projectId → NEXT_PUBLIC_FIREBASE_PROJECT_ID
   - storageBucket → NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   - messagingSenderId → NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   - appId → NEXT_PUBLIC_FIREBASE_APP_ID

## Step 3: Enable Firestore Database

1. In Firebase Console, go to "Build" → "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select your preferred location (closest to you)
5. Click "Enable"

## Step 4: Enable Storage

1. In Firebase Console, go to "Build" → "Storage"
2. Click "Get started"
3. Choose "Start in test mode"
4. Select your storage location (same as database)
5. Click "Done"

## Step 5: Update Storage Rules (Important!)

1. In Storage, go to "Rules" tab
2. Replace the rules with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      // Allow read access to all
      allow read: if true;
      // Allow write access to all (for demo purposes)
      // In production, you'd want authentication
      allow write: if true;
    }
  }
}
```

3. Click "Publish"

## Step 6: Update Firestore Rules

1. In Firestore, go to "Rules" tab
2. Replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      // Allow read/write access to all documents
      // For demo purposes only - add authentication in production
      allow read, write: if true;
    }
  }
}
```

3. Click "Publish"

## Step 7: Install Dependencies

Run this in your terminal:
```bash
cd tiktok-feed
npm install
```

## Step 8: Start Your App

```bash
npm run dev
```

Your app should now be connected to Firebase! Visit http://localhost:3002 (or whatever port it's running on).

## Testing

1. Click the blue "+" button to upload a video
2. Videos will be stored in Firebase Storage
3. Video metadata will be saved in Firestore
4. The feed will automatically update with new videos

## Free Tier Limits

Firebase free tier includes:
- 1GB Firestore storage
- 50K reads/day, 20K writes/day
- 5GB Storage
- 1GB/day download bandwidth

This is more than enough for development and small projects!