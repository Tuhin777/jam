-- ═══════════════════════════════════════════════════════════════════
-- IIT JAM Chemistry Study Tracker — Schema v2
-- Run this in Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════════

-- (Include all of supabase_schema.sql first, then add these patches)

-- Fix: ensure users can delete their own doubts (and replies cascade)
DROP POLICY IF EXISTS "Users can delete own doubts" ON public.doubts;
CREATE POLICY "Users can delete own doubts"
  ON public.doubts FOR DELETE
  USING (auth.uid() = user_id);

-- Fix: users can update their own doubts
DROP POLICY IF EXISTS "Users can update own doubts" ON public.doubts;
CREATE POLICY "Users can update own doubts"
  ON public.doubts FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Auto-create user profile on signup (trigger)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url, role)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url',
    'student'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── Seed all 102 topics from seed_syllabus.json ───────────────────────
-- Use the Supabase Table Editor to import seed_syllabus.json as CSV
-- OR run the Node seed script: node scripts/seed.js
