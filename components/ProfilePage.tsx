'use client'

import { useState } from 'react'
import { Settings, Grid3x3, Heart, Bookmark } from 'lucide-react'
import { Video, getLikedVideosByUser, getCurrentUser } from '@/lib/localStorage'

interface ProfilePageProps {
  videos: Video[]
  username?: string
  onVideoSelect: (index: number) => void
}

export default function ProfilePage({ videos, username = 'guest_user', onVideoSelect }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'posts' | 'liked'>('posts')
  const [isFollowing, setIsFollowing] = useState(false)
  const [followerCount, setFollowerCount] = useState(0)

  // Filter videos by current user (in a real app, this would be based on auth)
  const userVideos = videos.filter(v => v.username === username)
  const totalLikes = userVideos.reduce((sum, video) => sum + video.likes, 0)

  // Get liked videos for this user
  const likedVideos = getLikedVideosByUser(username)

  // Check if viewing own profile
  const currentUser = getCurrentUser()
  const isOwnProfile = currentUser?.username === username

  const handleFollow = () => {
    if (isFollowing) {
      setFollowerCount(prev => prev - 1)
    } else {
      setFollowerCount(prev => prev + 1)
    }
    setIsFollowing(!isFollowing)
  }

  return (
    <div className="h-screen bg-black text-white overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-3xl font-bold">
                {username[0].toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold">@{username}</h1>
                <p className="text-gray-400 mt-1">Content Creator</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-900 rounded-lg transition">
              <Settings className="w-6 h-6" />
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-8 mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold">0</p>
              <p className="text-gray-400 text-sm">Following</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{followerCount}</p>
              <p className="text-gray-400 text-sm">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{userVideos.length}</p>
              <p className="text-gray-400 text-sm">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{totalLikes}</p>
              <p className="text-gray-400 text-sm">Likes</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            {isOwnProfile ? (
              <>
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                  Edit Profile
                </button>
                <button className="flex-1 bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition">
                  Share Profile
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleFollow}
                  className={`flex-1 py-2 rounded-lg transition font-semibold ${
                    isFollowing
                      ? 'bg-gray-900 text-white hover:bg-gray-800'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
                  Message
                </button>
              </>
            )}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-800">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 flex items-center justify-center space-x-2 transition ${
              activeTab === 'posts'
                ? 'text-white border-b-2 border-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Grid3x3 className="w-5 h-5" />
            <span>Posts</span>
          </button>
          <button
            onClick={() => setActiveTab('liked')}
            className={`flex-1 py-3 flex items-center justify-center space-x-2 transition ${
              activeTab === 'liked'
                ? 'text-white border-b-2 border-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span>Liked</span>
          </button>
        </div>

        {/* Content Grid */}
        <div className="p-4">
          {activeTab === 'posts' ? (
            userVideos.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No videos yet</p>
                <p className="text-gray-500 mt-2">Upload your first video to get started</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {userVideos.map((video, index) => (
                  <div
                    key={video.id}
                    onClick={() => {
                      const originalIndex = videos.findIndex(v => v.id === video.id)
                      onVideoSelect(originalIndex)
                    }}
                    className="aspect-[9/16] bg-gray-900 rounded-lg overflow-hidden cursor-pointer group relative"
                  >
                    <video
                      src={video.video_url}
                      className="w-full h-full object-cover"
                      muted
                      loop
                      onMouseEnter={(e) => e.currentTarget.play()}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause()
                        e.currentTarget.currentTime = 0
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-xs text-white">{video.likes} likes</p>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            likedVideos.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No liked videos yet</p>
                <p className="text-gray-500 mt-2">Videos you like will appear here</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {likedVideos.map((video, index) => (
                  <div
                    key={video.id}
                    onClick={() => {
                      const originalIndex = videos.findIndex(v => v.id === video.id)
                      onVideoSelect(originalIndex)
                    }}
                    className="aspect-[9/16] bg-gray-900 rounded-lg overflow-hidden cursor-pointer group relative"
                  >
                    <video
                      src={video.video_url}
                      className="w-full h-full object-cover"
                      muted
                      loop
                      onMouseEnter={(e) => e.currentTarget.play()}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause()
                        e.currentTarget.currentTime = 0
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-xs text-white">{video.likes} likes</p>
                    </div>
                    <div className="absolute top-2 right-2 bg-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-3 h-3 text-white fill-white" />
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
    </div>
  )
}