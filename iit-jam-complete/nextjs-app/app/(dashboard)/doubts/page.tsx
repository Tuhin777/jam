'use client';
import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getDoubts, getReplies, postDoubt, updateDoubt, deleteDoubt, subscribeToDoubts } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import type { Doubt } from '@/types';
import { MessageCircle, Send, ChevronDown, ChevronUp, Tag, Clock, Pencil, Trash2, Check, X, Reply } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';
import toast from 'react-hot-toast';

const TAGS = ['General', 'Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Basic Mathematics'] as const;
const BADGE: Record<string, string> = {
  'Physical Chemistry': 'badge-blue', 'Organic Chemistry': 'badge-green',
  'Inorganic Chemistry': 'badge-purple', 'Basic Mathematics': 'badge-orange', 'General': 'badge-blue',
};

function Avatar({ name, size = 'md' }: { name?: string | null; size?: 'sm' | 'md' }) {
  const letter = (name || '?')[0].toUpperCase();
  return (
    <div className={`rounded-full bg-light-primary dark:bg-dark-primary text-white font-bold flex items-center justify-center flex-shrink-0 ${size === 'sm' ? 'w-6 h-6 text-[10px]' : 'w-7 h-7 text-xs'}`}>
      {letter}
    </div>
  );
}

function DoubtCard({ doubt, currentUserId, onRefresh }: { doubt: Doubt; currentUserId: string | null; onRefresh: () => void }) {
  const [repliesOpen, setRepliesOpen] = useState(false);
  const [replies, setReplies] = useState<Doubt[] | null>(null);
  const [replyText, setReplyText] = useState('');
  const [postingReply, setPostingReply] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(doubt.message);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isOwner = currentUserId && doubt.user_id === currentUserId;

  async function loadReplies() {
    const r = await getReplies(doubt.id);
    setReplies(r);
  }

  async function toggleReplies() {
    if (!repliesOpen && !replies) await loadReplies();
    setRepliesOpen(v => !v);
  }

  async function handleReply() {
    if (!currentUserId || !replyText.trim()) return;
    setPostingReply(true);
    try {
      await postDoubt(currentUserId, replyText.trim(), null, doubt.id);
      setReplyText('');
      await loadReplies();
      toast.success('Reply posted!');
    } catch { toast.error('Failed to reply'); }
    setPostingReply(false);
  }

  async function handleSaveEdit() {
    if (!editText.trim()) { toast.error('Message cannot be empty'); return; }
    setSaving(true);
    try {
      await updateDoubt(doubt.id, editText);
      toast.success('Doubt updated!');
      setEditing(false);
      onRefresh();
    } catch { toast.error('Failed to update'); }
    setSaving(false);
  }

  async function handleDelete() {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setDeleting(true);
    try {
      await deleteDoubt(doubt.id);
      toast.success('Doubt deleted');
      onRefresh();
    } catch { toast.error('Failed to delete'); }
    setDeleting(false);
    setConfirmDelete(false);
  }

  const displayName = doubt.user?.full_name || doubt.user?.email?.split('@')[0] || 'Anonymous';

  return (
    <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
      className="gh-card overflow-hidden">

      <div className="p-4">
        <div className="flex items-start gap-3">
          <Avatar name={displayName} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-light-text dark:text-dark-text">{displayName}</span>
              {doubt.topic_tag && <span className={`badge ${BADGE[doubt.topic_tag] || 'badge-blue'}`}>{doubt.topic_tag}</span>}
              <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary flex items-center gap-0.5 ml-auto">
                <Clock className="w-3 h-3" />{formatRelativeTime(doubt.created_at)}
              </span>
            </div>

            {editing ? (
              <div className="mt-2">
                <textarea
                  className="gh-input resize-none w-full text-sm mt-1"
                  rows={3}
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  autoFocus
                />
                <div className="flex gap-1.5 mt-2">
                  <button onClick={handleSaveEdit} disabled={saving}
                    className="btn-gh-primary text-xs py-1 px-3 gap-1 disabled:opacity-60">
                    <Check className="w-3 h-3" />{saving ? 'Saving…' : 'Save'}
                  </button>
                  <button onClick={() => { setEditing(false); setEditText(doubt.message); }}
                    className="btn-gh-secondary text-xs py-1 px-3 gap-1">
                    <X className="w-3 h-3" />Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-light-text dark:text-dark-text mt-1.5 leading-relaxed">{doubt.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-light-border dark:border-dark-border px-4 py-2 flex items-center gap-3 bg-light-surface2/40 dark:bg-dark-surface2/40">
        <button onClick={toggleReplies}
          className="flex items-center gap-1.5 text-xs text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text transition-colors">
          <MessageCircle className="w-3.5 h-3.5" />
          {repliesOpen ? 'Hide' : `${replies?.length ?? 'View'} repl${replies?.length === 1 ? 'y' : 'ies'}`}
          {repliesOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>

        {/* Owner actions */}
        {isOwner && !editing && (
          <div className="ml-auto flex items-center gap-1">
            <button onClick={() => { setEditing(true); setConfirmDelete(false); }}
              className="flex items-center gap-1 text-xs text-light-text-secondary dark:text-dark-text-secondary hover:text-light-primary dark:hover:text-dark-primary transition-colors px-2 py-1 rounded hover:bg-light-hover dark:hover:bg-dark-hover">
              <Pencil className="w-3 h-3" />Edit
            </button>
            {confirmDelete ? (
              <div className="flex items-center gap-1">
                <span className="text-xs text-red-500 dark:text-red-400">Sure?</span>
                <button onClick={handleDelete} disabled={deleting}
                  className="text-xs text-red-500 dark:text-red-400 hover:underline px-1 disabled:opacity-60">
                  {deleting ? '…' : 'Yes'}
                </button>
                <button onClick={() => setConfirmDelete(false)} className="text-xs text-light-text-secondary dark:text-dark-text-secondary hover:underline px-1">No</button>
              </div>
            ) : (
              <button onClick={handleDelete}
                className="flex items-center gap-1 text-xs text-light-text-secondary dark:text-dark-text-secondary hover:text-red-500 dark:hover:text-red-400 transition-colors px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-950/20">
                <Trash2 className="w-3 h-3" />Delete
              </button>
            )}
          </div>
        )}
      </div>

      {/* Replies section */}
      <AnimatePresence>
        {repliesOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="border-t border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-bg px-4 py-3">

              {/* Existing replies */}
              {replies && replies.length > 0 && (
                <div className="space-y-3 mb-3">
                  {replies.map(r => {
                    const rName = r.user?.full_name || r.user?.email?.split('@')[0] || 'Anonymous';
                    const isReplyOwner = currentUserId && r.user_id === currentUserId;
                    return (
                      <div key={r.id} className="flex gap-2.5">
                        <Avatar name={rName} size="sm" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-light-text dark:text-dark-text">{rName}</span>
                            <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{formatRelativeTime(r.created_at)}</span>
                            {isReplyOwner && (
                              <button onClick={async () => { await deleteDoubt(r.id); await loadReplies(); toast.success('Reply deleted'); }}
                                className="ml-auto text-[10px] text-light-text-secondary dark:text-dark-text-secondary hover:text-red-500 dark:hover:text-red-400 flex items-center gap-0.5">
                                <Trash2 className="w-2.5 h-2.5" />
                              </button>
                            )}
                          </div>
                          <p className="text-sm text-light-text dark:text-dark-text mt-0.5">{r.message}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {replies?.length === 0 && (
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-3">No replies yet — be the first!</p>
              )}

              {/* Reply input */}
              {currentUserId ? (
                <div className="flex gap-2">
                  <input ref={inputRef} className="gh-input flex-1 text-xs py-1.5" placeholder="Write a reply…"
                    value={replyText} onChange={e => setReplyText(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) handleReply(); }} />
                  <button onClick={handleReply} disabled={postingReply || !replyText.trim()}
                    className="btn-gh-secondary text-xs px-3 py-1.5 gap-1 disabled:opacity-50">
                    <Reply className="w-3 h-3" />{postingReply ? '…' : 'Reply'}
                  </button>
                </div>
              ) : (
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Sign in to reply</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function DoubtsPage() {
  const { supabaseUser } = useAuth();
  const [doubts, setDoubts] = useState<Doubt[]>([]);
  const [message, setMessage] = useState('');
  const [tag, setTag] = useState<string>('General');
  const [posting, setPosting] = useState(false);
  const [filterTag, setFilterTag] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  const loadDoubts = useCallback(async () => {
    try {
      const d = await getDoubts(filterTag === 'All' ? null : filterTag);
      setDoubts(d);
    } catch { /* silent */ }
    setLoading(false);
  }, [filterTag]);

  useEffect(() => {
    setLoading(true);
    loadDoubts();
  }, [loadDoubts]);

  // Realtime subscription
  useEffect(() => {
    const channel = subscribeToDoubts(() => loadDoubts());
    return () => { channel.unsubscribe(); };
  }, [loadDoubts]);

  async function handlePost() {
    if (!supabaseUser) { toast.error('Please sign in to post'); return; }
    if (!message.trim()) { toast.error('Write a message first'); return; }
    setPosting(true);
    try {
      await postDoubt(supabaseUser.id, message.trim(), tag === 'General' ? null : tag);
      setMessage('');
      await loadDoubts();
      toast.success('Doubt posted! 🙋');
    } catch (e: any) { toast.error(e?.message || 'Failed to post'); }
    setPosting(false);
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-light-text dark:text-dark-text">Doubts</h1>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-0.5">
          Ask questions · get answers · real-time community
        </p>
      </div>

      {/* Post box */}
      {supabaseUser ? (
        <div className="gh-card p-4">
          <textarea rows={3} className="gh-input resize-none w-full text-sm"
            placeholder="What's your doubt? Be specific — topic, concept, or problem…"
            value={message} onChange={e => setMessage(e.target.value)} />
          <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-light-text-secondary dark:text-dark-text-secondary" />
              <select value={tag} onChange={e => setTag(e.target.value)}
                className="gh-input w-auto text-xs py-1 px-2">
                {TAGS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <button onClick={handlePost} disabled={posting || !message.trim()}
              className="btn-gh-accent text-xs gap-1.5 px-3 py-1.5 disabled:opacity-60">
              <Send className="w-3.5 h-3.5" />{posting ? 'Posting…' : 'Post Doubt'}
            </button>
          </div>
        </div>
      ) : (
        <div className="gh-card p-4 text-center">
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            <a href="/login" className="text-light-primary dark:text-dark-primary hover:underline">Sign in</a> to post doubts and replies
          </p>
        </div>
      )}

      {/* Filter tabs */}
      <div className="flex gap-1.5 flex-wrap">
        {(['All', ...TAGS] as string[]).map(t => (
          <button key={t} onClick={() => setFilterTag(t)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${filterTag === t ? 'bg-light-primary dark:bg-dark-primary text-white border-transparent' : 'border-light-border dark:border-dark-border text-light-text-secondary dark:text-dark-text-secondary hover:border-light-primary dark:hover:border-dark-primary'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Doubts list */}
      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="skeleton h-24 rounded-md" />)}</div>
      ) : (
        <AnimatePresence mode="popLayout">
          {doubts.length > 0 ? (
            doubts.map(d => (
              <DoubtCard key={d.id} doubt={d} currentUserId={supabaseUser?.id ?? null} onRefresh={loadDoubts} />
            ))
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <MessageCircle className="w-8 h-8 mx-auto mb-2 text-light-text-secondary dark:text-dark-text-secondary opacity-40" />
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                No doubts in this category yet.<br />Be the first to ask!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
