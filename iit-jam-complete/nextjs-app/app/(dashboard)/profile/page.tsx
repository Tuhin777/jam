'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { updateProfile, getDashboardStats, signOut } from '@/lib/supabase';
import { User as UserIcon, Mail, Calendar, Edit3, Save, LogOut, CheckCircle2, BookOpen, Video, Flame, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import type { DashboardStats } from '@/types';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

export default function ProfilePage() {
  const router = useRouter();
  const { supabaseUser, profile, loading, refreshProfile } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState('');
  const [examDate, setExamDate] = useState('2026-02-08');
  const [saving, setSaving] = useState(false);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setExamDate(profile.target_exam_date || '2026-02-08');
    }
  }, [profile]);

  useEffect(() => {
    if (!supabaseUser) return;
    getDashboardStats(supabaseUser.id)
      .then(setStats)
      .catch(() => {})
      .finally(() => setStatsLoading(false));
  }, [supabaseUser]);

  async function handleSave() {
    if (!supabaseUser) return;
    if (!fullName.trim()) { toast.error('Name cannot be empty'); return; }
    setSaving(true);
    try {
      await updateProfile(supabaseUser.id, { full_name: fullName.trim(), target_exam_date: examDate });
      await refreshProfile();
      setEditing(false);
      toast.success('Profile updated! ✓');
    } catch { toast.error('Failed to update'); }
    setSaving(false);
  }

  async function handleSignOut() {
    await signOut();
    toast.success('Signed out');
    router.push('/login');
  }

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="skeleton h-32 rounded-md" />)}</div>;

  const displayName = profile?.full_name || supabaseUser?.email?.split('@')[0] || 'Student';

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-light-text dark:text-dark-text">Profile</h1>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-0.5">Manage your account</p>
      </div>

      {/* Avatar + details */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="gh-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-light-primary to-light-accent-green dark:from-dark-primary dark:to-dark-accent-green flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {displayName[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            {editing ? (
              <div className="space-y-2.5">
                <div>
                  <label className="block text-xs font-medium text-light-text dark:text-dark-text mb-1">Full name</label>
                  <input className="gh-input" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-light-text dark:text-dark-text mb-1">Target exam date</label>
                  <input type="date" className="gh-input" value={examDate} onChange={e => setExamDate(e.target.value)} />
                </div>
                <div className="flex gap-2 pt-1">
                  <button onClick={handleSave} disabled={saving} className="btn-gh-primary text-xs py-1.5 px-3 gap-1 disabled:opacity-60">
                    <Save className="w-3.5 h-3.5" />{saving ? 'Saving…' : 'Save changes'}
                  </button>
                  <button onClick={() => setEditing(false)} className="btn-gh-secondary text-xs py-1.5 px-3 gap-1">
                    <X className="w-3.5 h-3.5" />Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold text-light-text dark:text-dark-text">{displayName}</h2>
                <div className="flex items-center gap-1.5 text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1.5">
                  <Mail className="w-3.5 h-3.5" />{supabaseUser?.email}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                  <Calendar className="w-3.5 h-3.5" />Exam: {formatDate(profile?.target_exam_date || '2026-02-08')}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className={profile?.role === 'admin' ? 'badge badge-purple' : 'badge badge-blue'}>{profile?.role || 'student'}</span>
                </div>
                <button onClick={() => setEditing(true)} className="btn-gh-secondary text-xs py-1.5 px-3 mt-3 gap-1">
                  <Edit3 className="w-3.5 h-3.5" />Edit profile
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="gh-card p-5">
        <h3 className="text-sm font-semibold text-light-text dark:text-dark-text mb-4">Your Stats</h3>
        {statsLoading ? (
          <div className="grid grid-cols-4 gap-4">{[1,2,3,4].map(i => <div key={i} className="skeleton h-12 rounded" />)}</div>
        ) : stats ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { icon: CheckCircle2, label: 'Topics Done', value: `${stats.completed_topics}/${stats.total_topics}`, color: 'text-light-accent-green dark:text-dark-accent-green' },
                { icon: Video, label: 'Videos', value: stats.videos_watched, color: 'text-light-primary dark:text-dark-primary' },
                { icon: BookOpen, label: 'Notes Read', value: stats.notes_read, color: 'text-light-accent-purple dark:text-dark-accent-purple' },
                { icon: Flame, label: 'Streak', value: `${stats.streak_days}d`, color: 'text-[#e3b341]' },
              ].map(s => {
                const Icon = s.icon;
                return (
                  <div key={s.label}>
                    <Icon className={`w-5 h-5 mx-auto mb-1 ${s.color}`} />
                    <div className="text-xl font-bold text-light-text dark:text-dark-text">{s.value}</div>
                    <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{s.label}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">
                <span>Overall progress</span>
                <span className="font-mono font-semibold">{stats.completion_percentage}%</span>
              </div>
              <div className="progress-track">
                <motion.div initial={{ width: 0 }} animate={{ width: `${stats.completion_percentage}%` }} transition={{ duration: 1 }}
                  className="progress-fill-blue" />
              </div>
            </div>
          </>
        ) : null}
      </motion.div>

      {/* Account */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="gh-card p-5">
        <h3 className="text-sm font-semibold text-light-text dark:text-dark-text mb-3">Account</h3>
        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
          Member since {profile?.created_at ? formatDate(profile.created_at) : '—'}
        </p>
        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">
          User ID: <code className="text-[10px] bg-light-surface2 dark:bg-dark-surface2 px-1 py-0.5 rounded">{supabaseUser?.id?.slice(0,8)}…</code>
        </p>
        <button onClick={handleSignOut}
          className="btn-gh-secondary text-xs py-1.5 px-3 mt-4 gap-1 border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20">
          <LogOut className="w-3.5 h-3.5" />Sign out
        </button>
      </motion.div>
    </div>
  );
}
