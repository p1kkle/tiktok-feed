'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Heart, MessageCircle, Share, Music, ChevronUp, ChevronDown, Plus, Volume2, VolumeX } from 'lucide-react'
import { useSwipeable } from 'react-swipeable'
import VideoUpload from './VideoUpload'
import CommentsModal from './CommentsModal'
import { VideoSkeleton } from './LoadingSpinner'
import {
  getVideosFromLocalStorage,
  addVideoToLocalStorage,
  type Video,
  getCurrentUser,
  setCurrentUser,
  isVideoLiked,
  toggleVideoLike
} from '@/lib/localStorage'

interface VideoItemProps {
  video: Video
  isActive: boolean
}

function VideoItem({ video, isActive }: VideoItemProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [isLiked, setIsLiked] = useState(() => isVideoLiked(video.id))
  const [localLikes, setLocalLikes] = useState(video.likes)
  const [showComments, setShowComments] = useState(false)
  const [localComments, setLocalComments] = useState(video.comments)
  const [progress, setProgress] = useState(0)
  const [showHeartAnimation, setShowHeartAnimation] = useState(false)
  const lastTapRef = useRef<number>(0)

  // Sync like state from localStorage when component mounts or video changes
  useEffect(() => {
    setIsLiked(isVideoLiked(video.id))
  }, [video.id])

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        if (isPlaying) {
          videoRef.current.play()
        }
      } else {
        videoRef.current.pause()
        videoRef.current.currentTime = 0
        setIsPlaying(true) // Reset play state when video becomes inactive
        setProgress(0) // Reset progress when video becomes inactive
      }
    }
  }, [isActive, isPlaying])

  // Update progress bar
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateProgress = () => {
      if (video.duration && !isNaN(video.duration)) {
        const percent = (video.currentTime / video.duration) * 100
        setProgress(percent || 0)
      }
    }

    video.addEventListener('timeupdate', updateProgress)
    video.addEventListener('loadedmetadata', updateProgress)
    return () => {
      video.removeEventListener('timeupdate', updateProgress)
      video.removeEventListener('loadedmetadata', updateProgress)
    }
  }, [])

  const handleVideoClick = () => {
    const now = Date.now()
    const timeSinceLastTap = now - lastTapRef.current

    if (timeSinceLastTap < 300) {
      // Double tap detected
      handleDoubleTap()
    } else {
      // Single tap - play/pause
      if (videoRef.current) {
        if (videoRef.current.paused) {
          videoRef.current.play()
          setIsPlaying(true)
        } else {
          videoRef.current.pause()
          setIsPlaying(false)
        }
      }
    }

    lastTapRef.current = now
  }

  const handleDoubleTap = () => {
    // Always like on double tap (don't unlike)
    if (!isLiked) {
      handleLike()
    }

    // Show heart animation
    setShowHeartAnimation(true)
    setTimeout(() => {
      setShowHeartAnimation(false)
    }, 1000)
  }

  const handleVolumeClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(!isMuted)
    }
  }

  const handleLike = () => {
    // Ensure we have a current user (create a default one if none exists)
    const currentUser = getCurrentUser()
    if (!currentUser) {
      setCurrentUser('guest_user')
    }

    // Toggle the like in localStorage
    const newLikeStatus = toggleVideoLike(video.id)

    // Update local state
    setIsLiked(newLikeStatus)
    if (newLikeStatus) {
      setLocalLikes(localLikes + 1)
    } else {
      setLocalLikes(localLikes - 1)
    }
  }

  const handleShare = async () => {
    const shareUrl = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: `Check out this video by @${video.username}`,
          url: shareUrl,
        })
      } catch (err) {
        console.log('Share cancelled or failed')
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareUrl)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div className="relative h-screen w-full snap-start snap-always flex items-center justify-center bg-black">
      <div className="relative h-full flex items-center justify-center">
        <video
          ref={videoRef}
          src={video.video_url}
          className="h-full w-auto max-w-full object-contain cursor-pointer"
          loop
          muted={isMuted}
          playsInline
          onClick={handleVideoClick}
        />

        {/* Progress bar - positioned at the bottom of the video */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-600/50 z-50">
          <div
            className="h-full bg-white"
            style={{
              width: `${progress}%`,
              transition: 'width 0.1s linear'
            }}
          />
        </div>
      </div>

      {/* Play/Pause indicator */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-black/50 rounded-full p-6">
            <div className="w-16 h-16 border-l-[20px] border-t-[12px] border-b-[12px] border-l-white border-t-transparent border-b-transparent ml-2" />
          </div>
        </div>
      )}

      {/* Double-tap heart animation */}
      {showHeartAnimation && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Heart
            className="w-32 h-32 text-white fill-white animate-ping"
            style={{
              animation: 'heartPulse 1s ease-out forwards'
            }}
          />
        </div>
      )}

      <div className="absolute bottom-1 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
        <div className="text-white">
          <h3 className="font-semibold text-lg">@{video.username}</h3>
          <p className="text-sm mb-2">{video.title}</p>
          <p className="text-xs opacity-80">{video.description}</p>
        </div>
      </div>

      <div className="absolute right-4 bottom-20 flex flex-col items-center space-y-4">
        <button
          onClick={handleLike}
          className="flex flex-col items-center text-white hover:scale-110 transition"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
            <Heart
              className={`w-6 h-6 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : ''}`}
            />
          </div>
          <span className="text-xs mt-1">{localLikes}</span>
        </button>

        <button
          onClick={() => setShowComments(true)}
          className="flex flex-col items-center text-white hover:scale-110 transition"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
            <MessageCircle className="w-6 h-6" />
          </div>
          <span className="text-xs mt-1">{localComments}</span>
        </button>

        <button
          onClick={handleShare}
          className="flex flex-col items-center text-white hover:scale-110 transition"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
            <Share className="w-6 h-6" />
          </div>
          <span className="text-xs mt-1">{video.shares}</span>
        </button>

        <button
          onClick={handleVolumeClick}
          className="flex flex-col items-center text-white hover:scale-110 transition"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
            {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
          </div>
        </button>

        <button className="flex flex-col items-center text-white hover:scale-110 transition">
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-3 animate-spin-slow">
            <Music className="w-6 h-6" />
          </div>
        </button>
      </div>

      <CommentsModal
        videoId={video.id}
        videoTitle={video.title}
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        commentCount={localComments}
        onCommentAdded={() => setLocalComments(localComments + 1)}
      />
    </div>
  )
}

interface VideoFeedProps {
  initialIndex?: number
}

export default function VideoFeed({ initialIndex = 0 }: VideoFeedProps) {
  const [videos, setVideos] = useState<Video[]>([])
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [loading, setLoading] = useState(true)
  const [showUpload, setShowUpload] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Ensure we have a current user
    const currentUser = getCurrentUser()
    if (!currentUser) {
      setCurrentUser('guest_user')
    }

    fetchVideos()
  }, [])

  useEffect(() => {
    if (initialIndex !== currentIndex && videos.length > 0) {
      scrollToIndex(initialIndex)
    }
  }, [initialIndex])

  const fetchVideos = async () => {
    try {
      const response = await fetch('/api/videos')
      const data = await response.json()

      // If no Firebase data, check local storage
      if (data.length === 0) {
        const localVideos = getVideosFromLocalStorage()
        setVideos(localVideos)
      } else {
        setVideos(data)
      }
    } catch (error) {
      console.error('Failed to fetch videos:', error)
      // Fall back to local storage on error
      const localVideos = getVideosFromLocalStorage()
      setVideos(localVideos)
    } finally {
      setLoading(false)
    }
  }

  const scrollToIndex = useCallback((index: number) => {
    if (containerRef.current && videos.length > 0) {
      const newIndex = Math.max(0, Math.min(index, videos.length - 1))
      setCurrentIndex(newIndex)
      const scrollPosition = newIndex * window.innerHeight
      containerRef.current.scrollTo({
        top: scrollPosition,
        behavior: 'smooth'
      })
    }
  }, [videos])

  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      const scrollPosition = containerRef.current.scrollTop
      const newIndex = Math.round(scrollPosition / window.innerHeight)
      if (newIndex !== currentIndex && newIndex >= 0 && newIndex < videos.length) {
        setCurrentIndex(newIndex)
      }
    }
  }, [currentIndex, videos.length])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      scrollToIndex(currentIndex + 1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      scrollToIndex(currentIndex - 1)
    }
  }, [currentIndex, scrollToIndex])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      container.addEventListener('scroll', handleScroll)
      return () => container.removeEventListener('scroll', handleScroll)
    }
  }, [handleScroll])

  // Swipe handlers for mobile
  const swipeHandlers = useSwipeable({
    onSwipedUp: () => scrollToIndex(currentIndex + 1),
    onSwipedDown: () => scrollToIndex(currentIndex - 1),
    trackMouse: false,
    trackTouch: true,
    delta: 50,
    preventScrollOnSwipe: true
  })

  if (loading) {
    return <VideoSkeleton />
  }

  if (videos.length === 0) {
    return (
      <>
        <div className="relative flex items-center justify-center h-screen bg-black text-white">
          <div className="text-center">
            <h2 className="text-2xl mb-4">No videos yet!</h2>
            <p className="opacity-80 mb-6">Upload the first video to get started</p>
            <button
              onClick={() => setShowUpload(true)}
              className="bg-blue-600 text-white rounded-full px-6 py-3 hover:bg-blue-700 transition inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Upload Video
            </button>
          </div>

          <button
            onClick={() => setShowUpload(true)}
            className="absolute top-4 right-4 bg-blue-600 text-white rounded-full p-3 hover:bg-blue-700 transition shadow-lg"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        {showUpload && (
          <VideoUpload
            onClose={() => setShowUpload(false)}
            onUploadSuccess={() => {
              setShowUpload(false)
              fetchVideos()
            }}
          />
        )}
      </>
    )
  }

  return (
    <>
      <div className="relative h-screen overflow-hidden" {...swipeHandlers}>
        <div
          ref={containerRef}
          className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
          style={{ scrollBehavior: 'smooth' }}
        >
          {videos.map((video, index) => (
            <VideoItem
              key={video.id}
              video={video}
              isActive={index === currentIndex}
            />
          ))}
        </div>

        <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex flex-col space-y-2">
          <button
            onClick={() => scrollToIndex(currentIndex - 1)}
            className="bg-white/20 backdrop-blur-sm text-white rounded-full p-2 hover:bg-white/30 transition disabled:opacity-50"
            disabled={currentIndex === 0}
          >
            <ChevronUp className="w-6 h-6" />
          </button>
          <button
            onClick={() => scrollToIndex(currentIndex + 1)}
            className="bg-white/20 backdrop-blur-sm text-white rounded-full p-2 hover:bg-white/30 transition disabled:opacity-50"
            disabled={currentIndex === videos.length - 1}
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>

        <button
          onClick={() => setShowUpload(true)}
          className="absolute top-4 right-4 bg-blue-600 text-white rounded-full p-3 hover:bg-blue-700 transition shadow-lg"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {showUpload && (
        <VideoUpload
          onClose={() => setShowUpload(false)}
          onUploadSuccess={() => {
            setShowUpload(false)
            fetchVideos()
          }}
        />
      )}
    </>
  )
}