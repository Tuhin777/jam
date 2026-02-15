import { createBrowserClient } from '@supabase/auth-helpers-nextjs';
import type { User, SyllabusTopic, Progress, Doubt, DashboardStats, HeatmapData } from '@/types';
import { generateHeatmapData, calculateStreak } from './utils';

// Browser client (safe to call client-side multiple times — cached)
let _client: ReturnType<typeof createBrowserClient> | null = null;
export function getClient() {
  if (!_client) {
    _client = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }
  return _client;
}

// Named export kept for backward-compat with older imports
export const supabase = {
  get auth() { return getClient().auth; },
  from: (...args: Parameters<ReturnType<typeof createBrowserClient>['from']>) =>
    getClient().from(...args),
  channel: (...args: Parameters<ReturnType<typeof createBrowserClient>['channel']>) =>
    getClient().channel(...args),
};

// ─── Auth ────────────────────────────────────────────────────────────────
export async function getUser() {
  const { data: { user } } = await getClient().auth.getUser();
  return user;
}

export async function getSession() {
  const { data: { session } } = await getClient().auth.getSession();
  return session;
}

export async function getUserProfile(userId: string): Promise<User | null> {
  const { data } = await getClient()
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  return data ?? null;
}

export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await getClient().auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signUpWithEmail(email: string, password: string, fullName: string) {
  const { data, error } = await getClient().auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
    },
  });
  if (error) throw error;
  // Eagerly create profile row (safe to fail if email confirmation pending)
  if (data.user) {
    await getClient().from('users').upsert({
      id: data.user.id,
      email,
      full_name: fullName,
      role: 'student',
      target_exam_date: '2026-02-08',
    }, { onConflict: 'id' });
  }
  return data;
}

export async function signInWithGoogle() {
  const { error } = await getClient().auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${window.location.origin}/auth/callback` },
  });
  if (error) throw error;
}

export async function resetPassword(email: string) {
  const { error } = await getClient().auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  });
  if (error) throw error;
}

export async function signOut() {
  const { error } = await getClient().auth.signOut();
  if (error) throw error;
}

export async function updateProfile(userId: string, updates: Partial<User>) {
  const { data, error } = await getClient()
    .from('users')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ─── Syllabus ─────────────────────────────────────────────────────────────
export async function getSyllabus(): Promise<SyllabusTopic[]> {
  const { data, error } = await getClient()
    .from('syllabus')
    .select('*')
    .order('display_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

// ─── Progress ─────────────────────────────────────────────────────────────
export async function getUserProgress(userId: string): Promise<Progress[]> {
  const { data, error } = await getClient()
    .from('progress')
    .select('*')
    .eq('user_id', userId);
  if (error) throw error;
  return data ?? [];
}

export async function upsertProgress(
  userId: string,
  topicId: string,
  updates: { video_watched?: boolean; notes_read?: boolean }
): Promise<Progress> {
  const isComplete = updates.video_watched || updates.notes_read;
  const { data, error } = await getClient()
    .from('progress')
    .upsert(
      {
        user_id: userId,
        topic_id: topicId,
        ...updates,
        completed_at: isComplete ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,topic_id' }
    )
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getDashboardStats(userId: string): Promise<DashboardStats> {
  const [syllabus, progress] = await Promise.all([getSyllabus(), getUserProgress(userId)]);
  const total = syllabus.length;
  const completedTopics = progress.filter(p => p.video_watched || p.notes_read);
  const completed = completedTopics.length;
  const videos = progress.filter(p => p.video_watched).length;
  const notes = progress.filter(p => p.notes_read).length;
  const completedDates = completedTopics.filter(p => p.completed_at).map(p => p.completed_at!);
  const streak = calculateStreak(completedDates);
  const last = completedTopics.map(p => p.completed_at).filter(Boolean).sort().pop() ?? null;
  return {
    total_topics: total,
    completed_topics: completed,
    videos_watched: videos,
    notes_read: notes,
    completion_percentage: total > 0 ? Math.round((completed / total) * 1000) / 10 : 0,
    streak_days: streak,
    last_activity: last,
  };
}

export async function getHeatmapData(userId: string): Promise<HeatmapData[]> {
  const progress = await getUserProgress(userId);
  return generateHeatmapData(progress.filter(p => p.completed_at).map(p => ({ completed_at: p.completed_at! })));
}

// ─── Leaderboard ──────────────────────────────────────────────────────────
export async function getLeaderboard() {
  const { data, error } = await getClient()
    .from('user_progress_summary')
    .select('*')
    .order('topics_completed', { ascending: false })
    .limit(20);
  if (error) throw error;
  return data ?? [];
}

// ─── Doubts ───────────────────────────────────────────────────────────────
export async function getDoubts(filterTag?: string | null): Promise<Doubt[]> {
  let query = getClient()
    .from('doubts')
    .select(`*, user:users(id, full_name, email, avatar_url)`)
    .is('parent_id', null)
    .order('created_at', { ascending: false });

  if (filterTag && filterTag !== 'All') {
    query = query.eq('topic_tag', filterTag);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getReplies(parentId: string): Promise<Doubt[]> {
  const { data, error } = await getClient()
    .from('doubts')
    .select(`*, user:users(id, full_name, email, avatar_url)`)
    .eq('parent_id', parentId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function postDoubt(
  userId: string,
  message: string,
  topicTag: string | null,
  parentId: string | null = null
): Promise<Doubt> {
  const { data, error } = await getClient()
    .from('doubts')
    .insert({ user_id: userId, message: message.trim(), topic_tag: topicTag, parent_id: parentId })
    .select(`*, user:users(id, full_name, email, avatar_url)`)
    .single();
  if (error) throw error;
  return data;
}

// ── NEW: Update a doubt message (only owner can do this via RLS) ──────────
export async function updateDoubt(doubtId: string, newMessage: string): Promise<Doubt> {
  const { data, error } = await getClient()
    .from('doubts')
    .update({ message: newMessage.trim() })
    .eq('id', doubtId)
    .select(`*, user:users(id, full_name, email, avatar_url)`)
    .single();
  if (error) throw error;
  return data;
}

// ── NEW: Delete a doubt (and all replies cascade) ─────────────────────────
export async function deleteDoubt(doubtId: string): Promise<void> {
  const { error } = await getClient()
    .from('doubts')
    .delete()
    .eq('id', doubtId);
  if (error) throw error;
}

// ─── Realtime ─────────────────────────────────────────────────────────────
export function subscribeToDoubts(callback: (payload: any) => void) {
  return getClient()
    .channel('public:doubts')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'doubts' }, callback)
    .subscribe();
}
