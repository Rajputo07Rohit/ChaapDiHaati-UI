import { CircleCheck } from 'lucide-react';
import { liveStates } from '@/data/locations';
import { cn } from '@/utils/cn';

export function StatesList({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <ul className="flex flex-wrap gap-2.5">
      {liveStates.map((state) => (
        <li
          key={state}
          className={cn(
            'inline-flex items-center gap-2 rounded-pill px-4 py-2 text-sm font-semibold',
            dark
              ? 'bg-white/5 text-cream-100 ring-1 ring-white/10'
              : 'bg-white text-ink-800 shadow-soft ring-1 ring-orange-100',
          )}
        >
          <CircleCheck className="size-4 text-yellow-500" aria-hidden="true" />
          {state}
        </li>
      ))}
      <li
        className={cn(
          'inline-flex items-center rounded-pill border border-dashed px-4 py-2 text-sm font-semibold',
          dark ? 'border-white/20 text-cream-200/70' : 'border-ink-900/20 text-ink-600',
        )}
      >
        More coming soon…
      </li>
    </ul>
  );
}
