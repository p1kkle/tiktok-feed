'use client'

import { useState } from 'react'
import { Home, Search, User, X, Menu } from 'lucide-react'

interface SidebarProps {
  currentPage: 'home' | 'search' | 'profile'
  onPageChange: (page: 'home' | 'search' | 'profile') => void
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { id: 'home' as const, label: 'For You', icon: Home },
    { id: 'search' as const, label: 'Search', icon: Search },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ]

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 bg-black/50 backdrop-blur-sm text-white rounded-full p-3 md:hidden"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-black/90 backdrop-blur-md transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } w-64 md:w-20 lg:w-64`}
      >
        <div className="flex flex-col h-full pt-20 md:pt-8">
          <div className="flex flex-col space-y-2 px-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id)
                    setIsOpen(false)
                  }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="md:hidden lg:inline">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}