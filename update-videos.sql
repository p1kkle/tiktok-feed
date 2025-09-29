-- First, delete the existing sample data
DELETE FROM videos WHERE username IN ('user1', 'dancer123', 'chef_mike');

-- Insert videos with real sample URLs (these are free sample videos)
INSERT INTO videos (title, description, video_url, username, likes, comments, shares) VALUES
('Big Buck Bunny', 'A fun animated short film', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 'animation_fan', 1250, 234, 56),
('Nature Documentary', 'Beautiful forest scenes', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 'nature_lover', 892, 123, 45),
('Tech Demo', 'Amazing visuals', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 'tech_guru', 2341, 432, 123),
('Ocean Life', 'Underwater wonders', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 'ocean_explorer', 567, 89, 23),
('Adventure Time', 'Extreme sports compilation', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 'adrenaline_junkie', 3456, 567, 234),
('Elephant Dream', 'Another animated masterpiece', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', 'art_enthusiast', 789, 123, 34);