'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getDashboardStats, getUserProgress, getSyllabus, getUser, getLeaderboard } from '@/lib/supabase';
import type { DashboardStats, SubjectProgress, Subject } from '@/types';
import { Award, TrendingUp, Target, Users } from 'lucide-react';

const SUBJECT_COLORS_HEX: Record<Subject, string> = {
  'Physical Chemistry':  '#58a6ff',
  'Organic Chemistry':   '#3fb950',
  'Inorganic Chemistry': '#bc8cff',
  'Basic Mathematics':   '#e3b341',
};

export default function ProgressPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [subjectProgress, setSubjectProgress] = useState<SubjectProgress[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUser().then(async user => {
      if (!user) { setLoading(false); return; }
      const [s, progress, syllabus, lb] = await Promise.all([
        getDashboardStats(user.id),
        getUserProgress(user.id),
        getSyllabus(),
        getLeaderboard().catch(() => []),
      ]);
      setStats(s);
      setLeaderboard(lb);

      const subjects: Subject[] = ['Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Basic Mathematics'];
      const progressMap = new Map(progress.map(p => [p.topic_id, p]));
      const sp: SubjectProgress[] = subjects.map(sub => {
        const subTopics = syllabus.filter(t => t.subject === sub);
        const done = subTopics.filter(t => { const p = progressMap.get(t.id); return p?.video_watched || p?.notes_read; }).length;
        return { subject: sub, total: subTopics.length, completed: done, percentage: subTopics.length ? Math.round(done/subTopics.length*100) : 0, color: SUBJECT_COLORS_HEX[sub] };
      });
      setSubjectProgress(sp);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="space-y-4">{[1,2,3,4].map(i => <div key={i} className="skeleton h-24 rounded-md"/>)}</div>;

  const barData = subjectProgress.map(s => ({ name: s.subject.split(' ')[0], completed: s.completed, total: s.total }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-light-text dark:text-dark-text">Progress</h1>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-0.5">Your study analytics</p>
      </div>

      {/* Summary cards */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: Target, label: 'Completion', value: `${stats.completion_percentage}%`, color: 'text-light-primary dark:text-dark-primary' },
            { icon: TrendingUp, label: 'Topics Done', value: `${stats.completed_topics}/${stats.total_topics}`, color: 'text-light-accent-green dark:text-dark-accent-green' },
            { icon: Award, label: 'Day Streak', value: stats.streak_days, color: 'text-[#e3b341]' },
            { icon: Users, label: 'Videos', value: stats.videos_watched, color: 'text-light-accent-purple dark:text-dark-accent-purple' },
          ].map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div key={c.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="gh-card p-4">
                <Icon className={`w-4 h-4 mb-2 ${c.color}`} />
                <div className="text-2xl font-bold text-light-text dark:text-dark-text">{c.value}</div>
                <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{c.label}</div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Subject bars */}
      <div className="gh-card p-5">
        <h2 className="text-sm font-semibold text-light-text dark:text-dark-text mb-4">By Subject</h2>
        <div className="space-y-3">
          {subjectProgress.map(s => (
            <div key={s.subject}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-light-text dark:text-dark-text">{s.subject}</span>
                <span className="text-xs font-mono text-light-text-secondary dark:text-dark-text-secondary">{s.completed}/{s.total} · {s.percentage}%</span>
              </div>
              <div className="progress-track">
                <motion.div initial={{ width: 0 }} animate={{ width: `${s.percentage}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full" style={{ backgroundColor: s.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bar chart */}
      <div className="gh-card p-5">
        <h2 className="text-sm font-semibold text-light-text dark:text-dark-text mb-4">Topics Breakdown</h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={barData} barSize={28}>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#8b949e' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#8b949e' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: 6, fontSize: 12 }}
              labelStyle={{ color: '#e6edf3' }} itemStyle={{ color: '#8b949e' }} />
            <Bar dataKey="completed" name="Completed" radius={[4,4,0,0]}>
              {barData.map((_, i) => (
                <Cell key={i} fill={subjectProgress[i]?.color || '#58a6ff'} />
              ))}
            </Bar>
            <Bar dataKey="total" name="Total" fill="#30363d" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Leaderboard */}
      <div className="gh-card overflow-hidden">
        <div className="px-5 py-3 border-b border-light-border dark:border-dark-border bg-light-surface2 dark:bg-dark-surface2">
          <h2 className="text-sm font-semibold text-light-text dark:text-dark-text">Leaderboard</h2>
        </div>
        <div className="divide-y divide-light-border dark:divide-dark-border">
          {(leaderboard.length > 0 ? leaderboard : Array.from({length:5},(_,i) => ({
            user_id: i, full_name: ['Priya Rao','Arjun Singh','Rahul Mehta','Ananya Kumar','Dev Patel'][i],
            email: '', topics_completed: [87,73,65,58,44][i], completion_percentage: [85,72,64,57,43][i]
          }))).map((u, i) => (
            <div key={u.user_id} className="flex items-center gap-3 px-5 py-3">
              <span className={`text-sm font-bold w-6 text-center ${i === 0 ? 'text-[#e3b341]' : 'text-light-text-secondary dark:text-dark-text-secondary'}`}>
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
              </span>
              <div className="w-7 h-7 rounded-full bg-light-primary dark:bg-dark-primary flex items-center justify-center text-white text-xs font-bold">
                {(u.full_name || u.email)?.[0]?.toUpperCase() || '?'}
              </div>
              <span className="flex-1 text-sm text-light-text dark:text-dark-text">{u.full_name || u.email}</span>
              <div className="text-right">
                <div className="text-sm font-semibold text-light-text dark:text-dark-text">{u.topics_completed} topics</div>
                <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{u.completion_percentage}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
