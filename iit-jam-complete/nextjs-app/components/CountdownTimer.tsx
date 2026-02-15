'use client';
import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps { examDate: string; }
interface TimeLeft { days: number; hours: number; minutes: number; seconds: number; }

export default function CountdownTimer({ examDate }: CountdownTimerProps) {
  const [time, setTime] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function calc() {
      const diff = new Date(examDate).getTime() - Date.now();
      if (diff <= 0) return;
      setTime({
        days:    Math.floor(diff / 86400000),
        hours:   Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, [examDate]);

  const units = [
    { label: 'Days',    val: time.days },
    { label: 'Hours',   val: time.hours },
    { label: 'Minutes', val: time.minutes },
    { label: 'Seconds', val: time.seconds },
  ];

  return (
    <div className="gh-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
        <h3 className="text-sm font-semibold text-light-text dark:text-dark-text">Time Until IIT JAM 2026</h3>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {units.map((u) => (
          <div key={u.label} className="text-center">
            <div className="bg-light-primary dark:bg-dark-surface2 border border-light-border dark:border-dark-border rounded-md py-3">
              <span className="text-2xl font-mono font-bold text-light-primary dark:text-dark-primary">
                {String(u.val).padStart(2, '0')}
              </span>
            </div>
            <div className="text-[11px] text-light-text-secondary dark:text-dark-text-secondary mt-1">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
