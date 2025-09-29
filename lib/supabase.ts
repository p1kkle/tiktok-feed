import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Video = {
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