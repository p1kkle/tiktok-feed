-- Run this in your Supabase SQL Editor to create a storage bucket for videos

-- Create a storage bucket for videos (if not exists)
INSERT INTO storage.buckets (id, name, public)
VALUES ('videos', 'videos', true)
ON CONFLICT (id) DO NOTHING;

-- Create a policy to allow public access to videos
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'videos');

-- Create a policy to allow authenticated uploads
CREATE POLICY "Allow uploads" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'videos');

-- Create a policy to allow authenticated deletes
CREATE POLICY "Allow deletes" ON storage.objects
FOR DELETE USING (bucket_id = 'videos');