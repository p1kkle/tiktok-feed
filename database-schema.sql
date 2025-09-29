-- Create videos table
CREATE TABLE videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  username VARCHAR(100) NOT NULL,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create index for faster queries
CREATE INDEX idx_videos_created_at ON videos(created_at DESC);

-- Insert some sample data (optional)
INSERT INTO videos (title, description, video_url, username, likes, comments, shares) VALUES
('Welcome to TikTok Clone', 'Check out this awesome app!', 'https://example.com/video1.mp4', 'user1', 150, 23, 5),
('Amazing Dance', 'New dance trend!', 'https://example.com/video2.mp4', 'dancer123', 500, 45, 20),
('Cooking Tutorial', 'How to make pasta', 'https://example.com/video3.mp4', 'chef_mike', 320, 67, 15);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access
CREATE POLICY "Allow public read access" ON videos
  FOR SELECT USING (true);