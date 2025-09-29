export default function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }

  return (
    <div className="flex items-center justify-center">
      <div className={`${sizeClasses[size]} animate-spin`}>
        <div className="h-full w-full border-4 border-t-blue-500 border-b-blue-500 border-l-transparent border-r-transparent rounded-full"></div>
      </div>
    </div>
  )
}

export function VideoSkeleton() {
  return (
    <div className="h-screen w-full bg-black animate-pulse">
      <div className="h-full w-full bg-gray-900/50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="text-gray-500 mt-4">Loading video...</p>
        </div>
      </div>
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-blue-500/30 rounded-full"></div>
          <div className="w-20 h-20 border-4 border-t-blue-500 border-l-blue-500 border-r-transparent border-b-transparent rounded-full animate-spin absolute top-0 left-0"></div>
        </div>
        <p className="text-white mt-4 font-semibold">Loading...</p>
      </div>
    </div>
  )
}