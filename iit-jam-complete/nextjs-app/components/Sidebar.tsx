'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, BookOpen, TrendingUp, MessageCircle, User, FlaskConical, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { signOut } from '@/lib/supabase';
import toast from 'react-hot-toast';

const navItems = [
  { icon: Home,          label: 'Dashboard', href: '/dashboard' },
  { icon: BookOpen,      label: 'Syllabus',  href: '/syllabus' },
  { icon: TrendingUp,    label: 'Progress',  href: '/progress' },
  { icon: MessageCircle, label: 'Doubts',    href: '/doubts' },
  { icon: User,          label: 'Profile',   href: '/profile' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, supabaseUser } = useAuth();

  const displayName = profile?.full_name || supabaseUser?.email?.split('@')[0] || 'Student';
  const initial = displayName[0]?.toUpperCase() || 'S';

  async function handleSignOut() {
    await signOut();
    toast.success('Signed out');
    router.push('/login');
  }

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 z-40 hidden md:flex flex-col bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border">

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-light-border dark:border-dark-border">
        <div className="w-7 h-7 rounded-md bg-light-primary dark:bg-dark-primary flex items-center justify-center">
          <FlaskConical className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="text-sm font-bold text-light-text dark:text-dark-text leading-tight">IIT JAM Chemistry</div>
          <div className="text-[11px] text-light-text-secondary dark:text-dark-text-secondary">2026 Prep Tracker</div>
        </div>
      </div>

      {/* User pill */}
      <div className="mx-3 mt-3 mb-1 flex items-center gap-2.5 px-2 py-2 rounded-md bg-light-surface2 dark:bg-dark-surface2 border border-light-border dark:border-dark-border">
        <div className="w-7 h-7 rounded-full bg-light-primary dark:bg-dark-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {initial}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-light-text dark:text-dark-text truncate">{displayName}</div>
          <div className="text-[10px] text-light-text-secondary dark:text-dark-text-secondary truncate">{supabaseUser?.email}</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} className={cn('sidebar-link', active && 'active')}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-2 py-3 border-t border-light-border dark:border-dark-border space-y-1">
        <div className="flex items-center justify-between px-2">
          <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Theme</span>
          <ThemeToggle />
        </div>
        <button onClick={handleSignOut}
          className="sidebar-link w-full text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20">
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
