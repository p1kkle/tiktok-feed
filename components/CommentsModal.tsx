'use client'

import { useState, useEffect } from 'react'
import { X, Send, Heart } from 'lucide-react'

interface Comment {
  id: string
  text: string
  username: string
  timestamp: string
  likes: number
  isLiked?: boolean
}

interface CommentsModalProps {
  videoId: string
  videoTitle: string
  isOpen: boolean
  onClose: () => void
  commentCount: number
  onCommentAdded: () => void
}

export default function CommentsModal({
  videoId,
  videoTitle,
  isOpen,
  onClose,
  commentCount,
  onCommentAdded
}: CommentsModalProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      loadComments()
    }
  }, [isOpen, videoId])

  const loadComments = () => {
    // Load from localStorage for now (would be from Firebase in production)
    const stored = localStorage.getItem(`comments_${videoId}`)
    if (stored) {
      setComments(JSON.parse(stored))
    } else {
      // Sample comments
      setComments([
        {
          id: '1',
          text: 'Amazing video! 🔥',
          username: 'user123',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          likes: 12,
          isLiked: false
        },
        {
          id: '2',
          text: 'Love this content!',
          username: 'creator99',
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          likes: 5,
          isLiked: false
        }
      ])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || isSubmitting) return

    setIsSubmitting(true)

    const comment: Comment = {
      id: Date.now().toString(),
      text: newComment,
      username: 'current_user', // Would come from auth
      timestamp: new Date().toISOString(),
      likes: 0,
      isLiked: false
    }

    const updatedComments = [comment, ...comments]
    setComments(updatedComments)

    // Save to localStorage
    localStorage.setItem(`comments_${videoId}`, JSON.stringify(updatedComments))

    setNewComment('')
    setIsSubmitting(false)
    onCommentAdded()
  }

  const handleLikeComment = (commentId: string) => {
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
          isLiked: !comment.isLiked
        }
      }
      return comment
    }))
  }

  const formatTime = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) return `${days}d`
    if (hours > 0) return `${hours}h`
    if (minutes > 0) return `${minutes}m`
    return 'now'
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
      <div
        className="bg-gray-900 w-full md:max-w-lg h-[70vh] md:h-[600px] rounded-t-2xl md:rounded-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <div className="flex-1">
            <h3 className="text-white text-center font-semibold">
              {comments.length} Comments
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {comments.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              <p>No comments yet</p>
              <p className="text-sm mt-1">Be the first to comment!</p>
            </div>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className="flex space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {comment.username[0].toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-white font-medium text-sm">
                      @{comment.username}
                    </span>
                    <span className="text-gray-500 text-xs">
                      {formatTime(comment.timestamp)}
                    </span>
                  </div>
                  <p className="text-gray-200 text-sm mt-1">{comment.text}</p>
                  <button
                    onClick={() => handleLikeComment(comment.id)}
                    className="flex items-center space-x-1 mt-2 text-gray-400 hover:text-red-500 transition"
                  >
                    <Heart
                      className={`w-4 h-4 ${comment.isLiked ? 'fill-red-500 text-red-500' : ''}`}
                    />
                    <span className="text-xs">{comment.likes || ''}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Comment Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
              U
            </div>
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-full outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <button
              type="submit"
              disabled={!newComment.trim() || isSubmitting}
              className="text-blue-500 hover:text-blue-400 disabled:text-gray-600 transition"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}