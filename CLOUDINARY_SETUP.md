# Cloudinary Setup - 100% FREE, No Credit Card Required!

## Why Cloudinary?
- ✅ **25 GB storage FREE**
- ✅ **25 GB bandwidth FREE** per month
- ✅ **No credit card required**
- ✅ Works perfectly for videos
- ✅ Automatic video optimization

## Step 1: Create Your Free Cloudinary Account

1. Go to https://cloudinary.com/users/register_free
2. Sign up with your email (or use Google/GitHub)
3. Verify your email
4. You're in! No payment needed.

## Step 2: Get Your API Credentials

1. After logging in, you'll see your **Dashboard**
2. Look for the "API Environment variable" section
3. You'll see something like:
   ```
   CLOUDINARY_URL=cloudinary://API_KEY:API_SECRET@CLOUD_NAME
   ```

4. Extract these values:
   - **Cloud Name**: The part after @ (e.g., "dxxxxxxx")
   - **API Key**: The numbers after // (e.g., "123456789012345")
   - **API Secret**: The part between : and @ (e.g., "abcdefghijklmnop...")

## Step 3: Update Your .env.local File

Replace the placeholders in your `.env.local` file:

```env
# Cloudinary Configuration (for video storage)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

Example:
```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=dmyproject
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz
```

## Step 4: Enable Unsigned Uploads (Optional but easier)

1. In Cloudinary Dashboard, go to **Settings** (gear icon)
2. Click on **Upload** tab
3. Scroll down to **Upload presets**
4. Click **Add upload preset**
5. Set:
   - Signing Mode: **Unsigned**
   - Folder: `tiktok-videos`
6. Click **Save**
7. Note down the preset name (you'll see it in the list)

## Step 5: That's It!

Your app now has:
- ✅ Free video storage (25GB)
- ✅ Free bandwidth (25GB/month)
- ✅ Automatic video optimization
- ✅ No payment required ever

## Test It Out

1. Run `npm install` to get the cloudinary package
2. Run `npm run dev`
3. Click the blue + button to upload a video
4. Your videos will be stored in Cloudinary!

## Free Tier Limits

- 25 GB storage
- 25 GB bandwidth per month
- 25,000 transformations per month
- Perfect for your TikTok clone!

## Troubleshooting

If uploads fail:
1. Double-check your API credentials in `.env.local`
2. Make sure you copied them correctly (no extra spaces)
3. Restart your dev server after updating `.env.local`