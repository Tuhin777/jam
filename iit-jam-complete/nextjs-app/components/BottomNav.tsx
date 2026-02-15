'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, TrendingUp, MessageCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { icon: Home,          label: 'Home',     href: '/dashboard' },
  { icon: BookOpen,      label: 'Syllabus', href: '/syllabus' },
  { icon: TrendingUp,    label: 'Progress', href: '/progress' },
  { icon: MessageCircle, label: 'Doubts',   href: '/doubts' },
  { icon: User,          label: 'Profile',  href: '/profile' },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-light-surface dark:bg-dark-surface border-t border-light-border dark:border-dark-border safe-bottom">
      <div className="flex items-center">
        {items.map(({ icon: Icon, label, href }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname?.startsWith(href));
          return (
            <Link key={href} href={href}
              className={cn('flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors', active ? 'text-light-primary dark:text-dark-primary' : 'text-light-text-secondary dark:text-dark-text-secondary')}>
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
