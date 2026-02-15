'use client';
import { HeatmapData } from '@/types';
import { cn } from '@/lib/utils';

interface HeatmapProps { data: HeatmapData[]; }

const LEVEL_CLASSES = {
  0: 'bg-light-surface2 dark:bg-dark-surface2',
  1: 'bg-[#caedfb] dark:bg-[#0d2149]',
  2: 'bg-[#79c0ff] dark:bg-[#1f4d9e]',
  3: 'bg-[#388bfd] dark:bg-[#388bfd]',
  4: 'bg-[#0969da] dark:bg-[#58a6ff]',
};

export default function Heatmap({ data }: HeatmapProps) {
  const weeks: HeatmapData[][] = [];
  for (let i = 0; i < data.length; i += 7) weeks.push(data.slice(i, i + 7));

  return (
    <div className="gh-card p-4">
      <h3 className="text-sm font-semibold text-light-text dark:text-dark-text mb-3">
        Study Activity <span className="text-light-text-secondary dark:text-dark-text-secondary font-normal text-xs">(last 365 days)</span>
      </h3>
      <div className="overflow-x-auto pb-2">
        <div className="inline-flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) => (
                <div key={`${wi}-${di}`} title={`${day.date}: ${day.count} topic${day.count !== 1 ? 's' : ''}`}
                  className={cn('hcell', LEVEL_CLASSES[day.level])} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5 mt-2">
        <span className="text-[11px] text-light-text-secondary dark:text-dark-text-secondary">Less</span>
        {([0,1,2,3,4] as const).map(l => (
          <div key={l} className={cn('w-[10px] h-[10px] rounded-[2px]', LEVEL_CLASSES[l])} />
        ))}
        <span className="text-[11px] text-light-text-secondary dark:text-dark-text-secondary">More</span>
      </div>
    </div>
  );
}
