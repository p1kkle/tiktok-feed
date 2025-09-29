import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc, getDocs, orderBy, query, Timestamp } from 'firebase/firestore'
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

// Initialize Storage
export const storage = getStorage(app)

// Collection references
export const videosCollection = collection(db, 'videos')

// Video type
export interface Video {
  id: string
  title: string
  description: string
  video_url: string
  thumbnail_url?: string
  username: string
  likes: number
  comments: number
  shares: number
  created_at: Date | Timestamp
}

// Upload video to Firebase Storage
export async function uploadVideoToStorage(file: File): Promise<string | null> {
  try {
    const timestamp = Date.now()
    const fileName = `videos/${timestamp}-${file.name}`
    const storageRef = ref(storage, fileName)

    const snapshot = await uploadBytes(storageRef, file)
    const downloadURL = await getDownloadURL(snapshot.ref)

    return downloadURL
  } catch (error) {
    console.error('Error uploading video:', error)
    return null
  }
}

// Add video to Firestore
export async function addVideoToFirestore(videoData: Omit<Video, 'id' | 'created_at'>) {
  try {
    const docRef = await addDoc(videosCollection, {
      ...videoData,
      created_at: Timestamp.now()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding video to Firestore:', error)
    return null
  }
}

// Get all videos from Firestore
export async function getVideosFromFirestore(): Promise<Video[]> {
  try {
    const q = query(videosCollection, orderBy('created_at', 'desc'))
    const querySnapshot = await getDocs(q)

    const videos: Video[] = []
    querySnapshot.forEach((doc) => {
      videos.push({
        id: doc.id,
        ...doc.data()
      } as Video)
    })

    return videos
  } catch (error) {
    console.error('Error getting videos:', error)
    return []
  }
}