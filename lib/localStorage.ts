// Local storage fallback when Firebase is not configured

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
  created_at: string
}

const STORAGE_KEY = 'tiktok_videos'
const LIKED_VIDEOS_KEY = 'liked_videos'
const CURRENT_USER_KEY = 'currentUser'

export function getVideosFromLocalStorage(): Video[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function addVideoToLocalStorage(video: Omit<Video, 'id' | 'created_at'>): string {
  const videos = getVideosFromLocalStorage()
  const newVideo: Video = {
    ...video,
    id: Date.now().toString(),
    created_at: new Date().toISOString()
  }

  videos.unshift(newVideo) // Add to beginning
  localStorage.setItem(STORAGE_KEY, JSON.stringify(videos))

  return newVideo.id
}

// Liked videos management
export interface LikedVideosData {
  [username: string]: string[] // Array of video IDs
}

export function getCurrentUser(): { username: string } | null {
  if (typeof window === 'undefined') return null

  try {
    const userData = localStorage.getItem(CURRENT_USER_KEY)
    return userData ? JSON.parse(userData) : null
  } catch {
    return null
  }
}

export function setCurrentUser(username: string): void {
  if (typeof window === 'undefined') return

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ username }))
}

export function getLikedVideos(username?: string): string[] {
  if (typeof window === 'undefined') return []

  const user = username || getCurrentUser()?.username
  if (!user) return []

  try {
    const stored = localStorage.getItem(LIKED_VIDEOS_KEY)
    const likedData: LikedVideosData = stored ? JSON.parse(stored) : {}
    return likedData[user] || []
  } catch {
    return []
  }
}

export function isVideoLiked(videoId: string, username?: string): boolean {
  const likedVideos = getLikedVideos(username)
  return likedVideos.includes(videoId)
}

export function toggleVideoLike(videoId: string, username?: string): boolean {
  if (typeof window === 'undefined') return false

  const user = username || getCurrentUser()?.username
  if (!user) return false

  try {
    const stored = localStorage.getItem(LIKED_VIDEOS_KEY)
    const likedData: LikedVideosData = stored ? JSON.parse(stored) : {}

    if (!likedData[user]) {
      likedData[user] = []
    }

    const userLikedVideos = likedData[user]
    const isCurrentlyLiked = userLikedVideos.includes(videoId)

    if (isCurrentlyLiked) {
      // Remove from liked videos
      likedData[user] = userLikedVideos.filter(id => id !== videoId)
    } else {
      // Add to liked videos
      likedData[user].push(videoId)
    }

    localStorage.setItem(LIKED_VIDEOS_KEY, JSON.stringify(likedData))
    return !isCurrentlyLiked // Return new like status
  } catch {
    return false
  }
}

export function getLikedVideosByUser(username: string): Video[] {
  const likedVideoIds = getLikedVideos(username)
  const allVideos = getVideosFromLocalStorage()

  return allVideos.filter(video => likedVideoIds.includes(video.id))
}