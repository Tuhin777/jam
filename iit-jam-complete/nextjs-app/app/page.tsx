'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    // Check auth then redirect
    import('@/lib/supabase').then(({ getUser }) => {
      getUser().then((user) => {
        router.replace(user ? '/dashboard' : '/login');
      });
    });
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-primary dark:bg-dark-primary mb-4">
          <span className="text-3xl">⚗️</span>
        </div>
        <h1 className="text-2xl font-bold text-light-text dark:text-dark-text">IIT JAM Chemistry</h1>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">Loading…</p>
        <div className="mt-4 flex justify-center gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary animate-bounce"
              style={{ animationDelay: `${i*0.15}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
