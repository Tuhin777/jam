import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatRelativeTime(date: string | Date): string {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(d);
}

export function getDaysUntilExam(examDate: string): number {
  const exam = new Date(examDate);
  const today = new Date();
  const diffTime = exam.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function getTimeOfDayGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
}

export function calculateStreak(progressDates: string[]): number {
  if (!progressDates || progressDates.length === 0) return 0;

  // Sort dates in descending order
  const sortedDates = progressDates
    .map((d) => new Date(d).toDateString())
    .filter((v, i, a) => a.indexOf(v) === i) // Remove duplicates
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  let streak = 0;
  const today = new Date().toDateString();

  for (let i = 0; i < sortedDates.length; i++) {
    const expectedDate = new Date();
    expectedDate.setDate(expectedDate.getDate() - i);
    const expectedDateString = expectedDate.toDateString();

    if (sortedDates[i] === expectedDateString || (i === 0 && sortedDates[i] !== today)) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export function getHeatmapLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 6) return 3;
  return 4;
}

export function generateHeatmapData(progressData: Array<{ completed_at: string }>): Array<{ date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }> {
  const days = 365;
  const heatmap: Array<{ date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }> = [];
  
  // Create date map for counting
  const dateMap = new Map<string, number>();
  
  progressData.forEach((p) => {
    if (p.completed_at) {
      const date = new Date(p.completed_at).toISOString().split('T')[0];
      dateMap.set(date, (dateMap.get(date) || 0) + 1);
    }
  });

  // Generate last 365 days
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateString = date.toISOString().split('T')[0];
    const count = dateMap.get(dateString) || 0;
    
    heatmap.push({
      date: dateString,
      count,
      level: getHeatmapLevel(count),
    });
  }

  return heatmap;
}
