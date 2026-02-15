'use client';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme} aria-label="Toggle theme"
      className="p-1.5 rounded-md border border-light-border dark:border-dark-border
        bg-light-surface2 dark:bg-dark-surface2
        text-light-text-secondary dark:text-dark-text-secondary
        hover:text-light-text dark:hover:text-dark-text
        hover:bg-light-hover dark:hover:bg-dark-hover
        transition-all duration-150">
      {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </button>
  );
}
