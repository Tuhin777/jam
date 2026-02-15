-- ============================================
-- IIT JAM CHEMISTRY STUDY TRACKER
-- Supabase Database Schema with RLS
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. USERS TABLE (extends auth.users)
-- ============================================
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT CHECK (role IN ('admin', 'student')) DEFAULT 'student',
  target_exam_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies for users
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all profiles"
  ON public.users FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================
-- 2. SYLLABUS TABLE (3-level hierarchy)
-- ============================================
CREATE TABLE public.syllabus (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  subject TEXT CHECK (subject IN ('Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Basic Mathematics')) NOT NULL,
  chapter_name TEXT NOT NULL,
  topic_name TEXT NOT NULL,
  youtube_video_id TEXT, -- Just the ID, e.g., "dQw4w9WgXcQ"
  drive_pdf_link TEXT,   -- Full Google Drive share link
  description TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(subject, chapter_name, topic_name)
);

-- RLS Policies for syllabus
ALTER TABLE public.syllabus ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view syllabus"
  ON public.syllabus FOR SELECT
  USING (true);

CREATE POLICY "Only admins can insert syllabus"
  ON public.syllabus FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Only admins can update syllabus"
  ON public.syllabus FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Only admins can delete syllabus"
  ON public.syllabus FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- 3. PROGRESS TABLE (user activity tracking)
-- ============================================
CREATE TABLE public.progress (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  topic_id UUID REFERENCES public.syllabus(id) ON DELETE CASCADE NOT NULL,
  video_watched BOOLEAN DEFAULT false,
  notes_read BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, topic_id)
);

-- RLS Policies for progress
ALTER TABLE public.progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own progress"
  ON public.progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view all progress (for leaderboard)"
  ON public.progress FOR SELECT
  USING (true);

CREATE POLICY "Users can insert own progress"
  ON public.progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON public.progress FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================
-- 4. DOUBTS TABLE (real-time Q&A)
-- ============================================
CREATE TABLE public.doubts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  topic_tag TEXT, -- References subject or chapter name
  message TEXT NOT NULL,
  parent_id UUID REFERENCES public.doubts(id) ON DELETE CASCADE, -- For replies
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies for doubts
ALTER TABLE public.doubts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view doubts"
  ON public.doubts FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert doubts"
  ON public.doubts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own doubts"
  ON public.doubts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own doubts"
  ON public.doubts FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- 5. RESOURCES TABLE (formulas, extra links)
-- ============================================
CREATE TABLE public.resources (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  resource_type TEXT CHECK (resource_type IN ('formula', 'cheatsheet', 'link', 'video')) NOT NULL,
  content TEXT, -- For formulas or text
  external_link TEXT, -- For YouTube or Drive links
  subject TEXT CHECK (subject IN ('Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Basic Mathematics')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies for resources
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view resources"
  ON public.resources FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage resources"
  ON public.resources FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- INDEXES for performance
-- ============================================
CREATE INDEX idx_syllabus_subject ON public.syllabus(subject);
CREATE INDEX idx_progress_user ON public.progress(user_id);
CREATE INDEX idx_progress_topic ON public.progress(topic_id);
CREATE INDEX idx_doubts_user ON public.doubts(user_id);
CREATE INDEX idx_doubts_parent ON public.doubts(parent_id);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_syllabus_updated_at BEFORE UPDATE ON public.syllabus
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_progress_updated_at BEFORE UPDATE ON public.progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- HELPER VIEWS
-- ============================================

-- View for user progress summary
CREATE OR REPLACE VIEW user_progress_summary AS
SELECT 
  u.id AS user_id,
  u.full_name,
  u.email,
  COUNT(DISTINCT p.topic_id) AS topics_completed,
  COUNT(DISTINCT CASE WHEN p.video_watched THEN p.topic_id END) AS videos_watched,
  COUNT(DISTINCT CASE WHEN p.notes_read THEN p.topic_id END) AS notes_read,
  (SELECT COUNT(*) FROM public.syllabus) AS total_topics,
  ROUND(
    (COUNT(DISTINCT p.topic_id)::DECIMAL / NULLIF((SELECT COUNT(*) FROM public.syllabus), 0)) * 100,
    2
  ) AS completion_percentage
FROM public.users u
LEFT JOIN public.progress p ON u.id = p.user_id
GROUP BY u.id, u.full_name, u.email;

-- View for syllabus hierarchy with progress
CREATE OR REPLACE VIEW syllabus_with_progress AS
SELECT 
  s.*,
  COUNT(DISTINCT p.user_id) AS users_completed_count
FROM public.syllabus s
LEFT JOIN public.progress p ON s.id = p.topic_id AND (p.video_watched OR p.notes_read)
GROUP BY s.id;
