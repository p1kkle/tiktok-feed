import { NextResponse } from 'next/server'

// Try to use Firebase, but fall back to local storage if not configured
const useFirebase = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
                   process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'your_project_id_here'

export async function GET() {
  try {
    if (useFirebase) {
      const { getVideosFromFirestore } = await import('@/lib/firebase')
      const videos = await getVideosFromFirestore()
      return NextResponse.json(videos)
    } else {
      // Return empty array for local storage (handled on client side)
      return NextResponse.json([])
    }
  } catch (error) {
    console.error('Failed to fetch videos:', error)
    return NextResponse.json(
      { error: 'Failed to fetch videos' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (useFirebase) {
      const { addVideoToFirestore } = await import('@/lib/firebase')
      const videoId = await addVideoToFirestore({
        title: body.title,
        description: body.description || '',
        video_url: body.video_url,
        thumbnail_url: body.thumbnail_url || '',
        username: body.username,
        likes: body.likes || 0,
        comments: body.comments || 0,
        shares: body.shares || 0
      })

      if (!videoId) {
        throw new Error('Failed to add video')
      }

      return NextResponse.json({ id: videoId, ...body })
    } else {
      // For local storage, just return success
      // The client will handle actual storage
      return NextResponse.json({
        id: Date.now().toString(),
        ...body,
        localStorage: true
      })
    }
  } catch (error) {
    console.error('Failed to create video:', error)
    return NextResponse.json(
      { error: 'Failed to create video' },
      { status: 500 }
    )
  }
}