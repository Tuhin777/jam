'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { supabaseUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !supabaseUser) router.replace('/login');
  }, [loading, supabaseUser, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg">
        <div className="text-center">
          <div className="flex gap-1 justify-center">
            {[0,1,2].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
          <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-3">Loading…</p>
        </div>
      </div>
    );
  }

  if (!supabaseUser) return null;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-16 md:pb-0 min-w-0">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
