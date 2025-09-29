'use client'

import { useState, useEffect } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { Video } from '@/lib/localStorage'

interface SearchPageProps {
  videos: Video[]
  onVideoSelect: (index: number) => void
}

export default function SearchPage({ videos, onVideoSelect }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Video[]>(videos)

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults(videos)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = videos.filter(
        (video) =>
          video.title.toLowerCase().includes(query) ||
          video.description?.toLowerCase().includes(query) ||
          video.username.toLowerCase().includes(query)
      )
      setSearchResults(filtered)
    }
  }, [searchQuery, videos])

  return (
    <div className="h-screen bg-black text-white overflow-y-auto">
      <div className="sticky top-0 bg-black/90 backdrop-blur-sm z-10 p-4 border-b border-gray-800">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search videos, users, or descriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 text-white pl-10 pr-4 py-3 rounded-full outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {searchResults.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No results found for "{searchQuery}"</p>
            <p className="text-gray-500 mt-2">Try searching for something else</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {searchResults.map((video, index) => (
              <div
                key={video.id}
                onClick={() => {
                  const originalIndex = videos.findIndex(v => v.id === video.id)
                  onVideoSelect(originalIndex)
                }}
                className="cursor-pointer group"
              >
                <div className="aspect-[9/16] bg-gray-900 rounded-lg overflow-hidden relative">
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
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-sm font-medium truncate">{video.title}</p>
                    <p className="text-xs text-gray-300">@{video.username}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {video.likes} likes • {video.comments} comments
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}