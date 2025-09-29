'use client'

import { useState, useEffect } from 'react'
import VideoFeed from './VideoFeed'
import Sidebar from './Sidebar'
import SearchPage from './SearchPage'
import ProfilePage from './ProfilePage'
import AuthModal from './AuthModal'
import { getVideosFromLocalStorage, type Video, getCurrentUser, setCurrentUser as setStorageUser } from '@/lib/localStorage'

export default function MainLayout() {
  const [currentPage, setCurrentPage] = useState<'home' | 'search' | 'profile'>('home')
  const [videos, setVideos] = useState<Video[]>([])
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    fetchVideos()

    // Check for logged in user using our utility function
    const savedUser = getCurrentUser()
    if (savedUser) {
      setCurrentUser(savedUser)
    } else {
      // Set default user if none exists
      const defaultUser = { username: 'guest_user' }
      setStorageUser('guest_user')
      setCurrentUser(defaultUser)
    }
  }, [])

  const fetchVideos = async () => {
    try {
      const response = await fetch('/api/videos')
      const data = await response.json()

      if (data.length === 0) {
        const localVideos = getVideosFromLocalStorage()
        setVideos(localVideos)
      } else {
        setVideos(data)
      }
    } catch (error) {
      console.error('Failed to fetch videos:', error)
      const localVideos = getVideosFromLocalStorage()
      setVideos(localVideos)
    }
  }

  const handleVideoSelect = (index: number) => {
    setSelectedVideoIndex(index)
    setCurrentPage('home')
  }

  const handlePageChange = (page: 'home' | 'search' | 'profile') => {
    if (page === 'profile' && !currentUser) {
      setShowAuthModal(true)
    } else {
      setCurrentPage(page)
      // Refresh profile data when visiting profile page
      if (page === 'profile') {
        setRefreshKey(prev => prev + 1)
      }
    }
  }

  // Function to trigger refresh of liked videos (can be called from VideoFeed)
  const refreshLikedVideos = () => {
    setRefreshKey(prev => prev + 1)
  }

  return (
    <div className="relative h-screen overflow-hidden">
      <Sidebar currentPage={currentPage} onPageChange={handlePageChange} />

      <div className="md:ml-20 lg:ml-64 h-full">
        {currentPage === 'home' && (
          <VideoFeed initialIndex={selectedVideoIndex} />
        )}

        {currentPage === 'search' && (
          <SearchPage videos={videos} onVideoSelect={handleVideoSelect} />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            key={refreshKey}
            videos={videos}
            username={currentUser?.username || 'guest_user'}
            onVideoSelect={handleVideoSelect}
          />
        )}
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(user) => {
          setCurrentUser(user)
          setShowAuthModal(false)
          setCurrentPage('profile')
        }}
      />
    </div>
  )
}