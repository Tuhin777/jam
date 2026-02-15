'use client';
import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSyllabus, getUserProgress, upsertProgress, getUser } from '@/lib/supabase';
import type { SyllabusTopic, Progress, Subject } from '@/types';
import { Search, ChevronDown, ChevronRight, CheckCircle2, Circle, Video, FileText, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

const SUBJECT_COLORS: Record<Subject, string> = {
  'Physical Chemistry':  'badge-blue',
  'Organic Chemistry':   'badge-green',
  'Inorganic Chemistry': 'badge-purple',
  'Basic Mathematics':   'badge-orange',
};

export default function SyllabusPage() {
  const [topics, setTopics] = useState<SyllabusTopic[]>([]);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [activeSubject, setActiveSubject] = useState<Subject | 'All'>('All');
  const [openChapters, setOpenChapters] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getSyllabus(), getUser()]).then(([syl, user]) => {
      setTopics(syl);
      if (user) {
        setUserId(user.id);
        getUserProgress(user.id).then(setProgress);
      }
      setLoading(false);
    });
  }, []);

  const progressMap = useMemo(() => {
    const map = new Map<string, Progress>();
    progress.forEach(p => map.set(p.topic_id, p));
    return map;
  }, [progress]);

  const subjects: Subject[] = ['Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Basic Mathematics'];

  const filtered = useMemo(() => {
    return topics.filter(t => {
      const matchSub = activeSubject === 'All' || t.subject === activeSubject;
      const matchSearch = !search || t.topic_name.toLowerCase().includes(search.toLowerCase()) || t.chapter_name.toLowerCase().includes(search.toLowerCase());
      return matchSub && matchSearch;
    });
  }, [topics, search, activeSubject]);

  const grouped = useMemo(() => {
    const g: Record<string, Record<string, SyllabusTopic[]>> = {};
    filtered.forEach(t => {
      if (!g[t.subject]) g[t.subject] = {};
      if (!g[t.subject][t.chapter_name]) g[t.subject][t.chapter_name] = [];
      g[t.subject][t.chapter_name].push(t);
    });
    return g;
  }, [filtered]);

  async function toggleMark(topicId: string, field: 'video_watched' | 'notes_read') {
    if (!userId) { toast.error('Please sign in'); return; }
    const existing = progressMap.get(topicId);
    const newVal = !existing?.[field];
    try {
      const updated = await upsertProgress(userId, topicId, { [field]: newVal });
      setProgress(prev => {
        const idx = prev.findIndex(p => p.topic_id === topicId);
        if (idx >= 0) { const next = [...prev]; next[idx] = updated; return next; }
        return [...prev, updated];
      });
      toast.success(newVal ? '✓ Marked!' : 'Unmarked');
    } catch { toast.error('Failed to update'); }
  }

  function toggleChapter(key: string) {
    setOpenChapters(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }

  const totalCompleted = progress.filter(p => p.video_watched || p.notes_read).length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-light-text dark:text-dark-text">Syllabus</h1>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-0.5">
          {totalCompleted} of {topics.length} topics completed
        </p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
          <input className="gh-input pl-8" placeholder="Search topics…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1 flex-wrap">
          {(['All', ...subjects] as const).map(sub => (
            <button key={sub} onClick={() => setActiveSubject(sub as any)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${activeSubject === sub ? 'bg-light-primary dark:bg-dark-primary text-white border-transparent' : 'border-light-border dark:border-dark-border text-light-text-secondary dark:text-dark-text-secondary hover:border-light-primary dark:hover:border-dark-primary'}`}>
              {sub === 'All' ? 'All' : sub.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Overall progress per subject */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {subjects.map(sub => {
          const subTopics = topics.filter(t => t.subject === sub);
          const done = subTopics.filter(t => { const p = progressMap.get(t.id); return p?.video_watched || p?.notes_read; }).length;
          const pct = subTopics.length ? Math.round(done/subTopics.length*100) : 0;
          return (
            <div key={sub} className="gh-card p-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-light-text dark:text-dark-text truncate">{sub.split(' ')[0]}</span>
                <span className="text-xs font-mono text-light-text-secondary dark:text-dark-text-secondary">{done}/{subTopics.length}</span>
              </div>
              <div className="progress-track h-1.5">
                <div className="progress-fill-blue h-full rounded-full" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Topic list */}
      {loading ? (
        <div className="space-y-2">{[1,2,3].map(i => <div key={i} className="skeleton h-12 rounded-md"/>)}</div>
      ) : (
        <div className="space-y-4">
          {Object.entries(grouped).map(([subject, chapters]) => (
            <div key={subject} className="gh-card overflow-hidden">
              <div className="px-4 py-2 bg-light-surface2 dark:bg-dark-surface2 border-b border-light-border dark:border-dark-border">
                <span className={`text-xs font-semibold ${SUBJECT_COLORS[subject as Subject]}`}>{subject}</span>
              </div>
              {Object.entries(chapters).map(([chapter, chapterTopics]) => {
                const key = `${subject}::${chapter}`;
                const isOpen = openChapters.has(key);
                const done = chapterTopics.filter(t => { const p = progressMap.get(t.id); return p?.video_watched || p?.notes_read; }).length;
                return (
                  <div key={chapter} className="border-b border-light-border dark:border-dark-border last:border-b-0">
                    <button onClick={() => toggleChapter(key)}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-left hover:bg-light-hover dark:hover:bg-dark-hover transition-colors">
                      {isOpen ? <ChevronDown className="w-3.5 h-3.5 text-light-text-secondary dark:text-dark-text-secondary flex-shrink-0" />
                               : <ChevronRight className="w-3.5 h-3.5 text-light-text-secondary dark:text-dark-text-secondary flex-shrink-0" />}
                      <span className="text-sm font-medium text-light-text dark:text-dark-text flex-1">{chapter}</span>
                      <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{done}/{chapterTopics.length}</span>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                          {chapterTopics.map(topic => {
                            const p = progressMap.get(topic.id);
                            const isComplete = p?.video_watched || p?.notes_read;
                            return (
                              <div key={topic.id} className={`flex items-start gap-3 px-4 py-2.5 pl-10 border-t border-light-border/50 dark:border-dark-border/50 ${isComplete ? 'bg-[#f0fff4] dark:bg-[#0f2a1a]' : ''}`}>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    {isComplete
                                      ? <CheckCircle2 className="w-3.5 h-3.5 text-light-accent-green dark:text-dark-accent-green flex-shrink-0" />
                                      : <Circle className="w-3.5 h-3.5 text-light-border dark:text-dark-border flex-shrink-0" />}
                                    <span className={`text-sm ${isComplete ? 'line-through text-light-text-secondary dark:text-dark-text-secondary' : 'text-light-text dark:text-dark-text'}`}>
                                      {topic.topic_name}
                                    </span>
                                  </div>
                                  {topic.description && <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-0.5 ml-5.5">{topic.description}</p>}
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                  {topic.youtube_video_id && (
                                    <a href={`https://youtube.com/watch?v=${topic.youtube_video_id}`} target="_blank" rel="noopener noreferrer"
                                      className="p-1 rounded text-light-text-secondary dark:text-dark-text-secondary hover:text-red-500 transition-colors">
                                      <Video className="w-3.5 h-3.5" />
                                    </a>
                                  )}
                                  {topic.drive_pdf_link && (
                                    <a href={topic.drive_pdf_link} target="_blank" rel="noopener noreferrer"
                                      className="p-1 rounded text-light-text-secondary dark:text-dark-text-secondary hover:text-light-primary dark:hover:text-dark-primary transition-colors">
                                      <FileText className="w-3.5 h-3.5" />
                                    </a>
                                  )}
                                  <button onClick={() => toggleMark(topic.id, 'video_watched')}
                                    className={`p-1 rounded transition-colors ${p?.video_watched ? 'text-red-500' : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-red-500'}`}
                                    title="Mark video watched">
                                    <Video className="w-3.5 h-3.5" />
                                  </button>
                                  <button onClick={() => toggleMark(topic.id, 'notes_read')}
                                    className={`p-1 rounded transition-colors ${p?.notes_read ? 'text-light-primary dark:text-dark-primary' : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-light-primary dark:hover:text-dark-primary'}`}
                                    title="Mark notes read">
                                    <FileText className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
