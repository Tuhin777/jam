'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import CountdownTimer from '@/components/CountdownTimer';
import Heatmap from '@/components/Heatmap';
import { getTimeOfDayGreeting, generateHeatmapData } from '@/lib/utils';
import { getDashboardStats, getHeatmapData, getLeaderboard } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import type { DashboardStats, HeatmapData } from '@/types';
import { Trophy, BookOpen, Video, Flame, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { supabaseUser, profile } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [heatmap, setHeatmap] = useState<HeatmapData[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const greeting = getTimeOfDayGreeting();
  const firstName = profile?.full_name?.split(' ')[0] || supabaseUser?.email?.split('@')[0] || 'Student';

  useEffect(() => {
    if (!supabaseUser) return;
    // Seed a visual heatmap while real data loads
    const mock = Array.from({ length: 55 }, (_, i) => ({
      completed_at: new Date(Date.now() - Math.random() * 55 * 86400000).toISOString(),
    }));
    setHeatmap(generateHeatmapData(mock));

    Promise.all([
      getDashboardStats(supabaseUser.id),
      getHeatmapData(supabaseUser.id),
      getLeaderboard(),
    ]).then(([s, h, lb]) => {
      setStats(s);
      if (h.some(d => d.count > 0)) setHeatmap(h);
      setLeaderboard(lb.slice(0, 5));
    }).catch(console.error).finally(() => setLoading(false));
  }, [supabaseUser]);

  const statCards = stats ? [
    { label: 'Completion',  value: `${stats.completion_percentage}%`, icon: Trophy,   badge: 'badge-purple' },
    { label: 'Topics Done', value: `${stats.completed_topics}/${stats.total_topics}`, icon: BookOpen, badge: 'badge-blue' },
    { label: 'Videos',      value: stats.videos_watched,  icon: Video,   badge: 'badge-green' },
    { label: 'Day Streak',  value: stats.streak_days,     icon: Flame,   badge: 'badge-orange' },
  ] : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-light-text dark:text-dark-text">
          {greeting}, {firstName}! 🎯
        </h1>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
          Every topic you master brings you closer to IIT. Keep going!
        </p>
      </div>

      <CountdownTimer examDate={profile?.target_exam_date || '2026-02-08'} />

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-24 rounded-md" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {statCards.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
                className="gh-card p-4">
                <div className={`inline-flex p-2 rounded-md mb-3 ${s.badge.replace('badge-', 'bg-').includes('blue') ? 'bg-[#ddf4ff] dark:bg-[#0d2149]' : s.badge.includes('green') ? 'bg-[#dafbe1] dark:bg-[#1a4721]' : s.badge.includes('purple') ? 'bg-[#fbefff] dark:bg-[#231633]' : 'bg-[#fff8c5] dark:bg-[#272115]'}`}>
                  <Icon className={`w-4 h-4 ${s.badge.includes('blue') ? 'text-light-primary dark:text-dark-primary' : s.badge.includes('green') ? 'text-light-accent-green dark:text-dark-accent-green' : s.badge.includes('purple') ? 'text-light-accent-purple dark:text-dark-accent-purple' : 'text-[#bc4c00] dark:text-[#e3b341]'}`} />
                </div>
                <div className="text-2xl font-bold text-light-text dark:text-dark-text">{s.value}</div>
                <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-0.5">{s.label}</div>
              </motion.div>
            );
          })}
        </div>
      )}

      {stats && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="gh-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              <h3 className="text-sm font-semibold text-light-text dark:text-dark-text">Overall Progress</h3>
            </div>
            <span className="text-sm font-mono font-bold text-light-primary dark:text-dark-primary">{stats.completion_percentage}%</span>
          </div>
          <div className="progress-track">
            <motion.div initial={{ width: 0 }} animate={{ width: `${stats.completion_percentage}%` }} transition={{ duration: 1.2, ease: 'easeOut' }} className="progress-fill-blue" />
          </div>
          <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
            {stats.completed_topics} of {stats.total_topics} topics completed
          </p>
        </motion.div>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2"><Heatmap data={heatmap} /></div>
        <div className="gh-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
            <h3 className="text-sm font-semibold text-light-text dark:text-dark-text">Top Learners</h3>
          </div>
          <div className="space-y-3">
            {(leaderboard.length > 0 ? leaderboard : [
              {user_id:'1',full_name:'Priya R.',completion_percentage:85},
              {user_id:'2',full_name:'Arjun S.',completion_percentage:73},
              {user_id:'3',full_name:'Rahul M.',completion_percentage:65},
            ]).map((u, i) => (
              <div key={u.user_id} className="flex items-center gap-2">
                <span className="text-xs font-mono text-light-text-secondary dark:text-dark-text-secondary w-4">{i+1}</span>
                <div className="w-6 h-6 rounded-full bg-light-primary dark:bg-dark-primary flex items-center justify-center text-white text-xs font-bold">
                  {(u.full_name||u.email||'?')[0].toUpperCase()}
                </div>
                <span className="text-sm text-light-text dark:text-dark-text flex-1 truncate">{u.full_name||u.email}</span>
                <span className="badge badge-blue text-[10px]">{u.completion_percentage}%</span>
              </div>
            ))}
          </div>
          <Link href="/progress" className="block mt-4 text-xs text-center text-light-primary dark:text-dark-primary hover:underline">Full leaderboard →</Link>
        </div>
      </div>

      <div className="gh-card p-5">
        <h3 className="text-sm font-semibold text-light-text dark:text-dark-text mb-3">Quick actions</h3>
        <div className="flex flex-wrap gap-2">
          <Link href="/syllabus" className="btn-gh-primary text-xs py-1.5">Continue Learning</Link>
          <Link href="/doubts"   className="btn-gh-secondary text-xs py-1.5">Ask a Doubt</Link>
          <Link href="/progress" className="btn-gh-secondary text-xs py-1.5">View Progress</Link>
        </div>
      </div>
    </div>
  );
}
