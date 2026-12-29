import { CircleCheck } from 'lucide-react';
import { dubaiLaunch, liveStates } from '@/data/locations';
import { UaeFlag } from './UaeFlag';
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
      <li className="relative isolate inline-flex overflow-hidden rounded-pill p-[2px]">
        <span
          aria-hidden="true"
          className="animate-border-spin absolute top-1/2 left-1/2 -z-10 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,#f26b1d,#fcc730,#ff8a3d,transparent,#f26b1d)]"
        />
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-pill px-4 py-1.5 text-sm font-bold',
            dark ? 'bg-ink-900 text-yellow-300' : 'bg-white text-ink-900',
          )}
        >
          <UaeFlag />
          {dubaiLaunch.label}
          <span className="rounded-pill bg-flame px-1.5 py-px text-[0.6rem] font-extrabold tracking-widest text-ink-950 uppercase">
            New
          </span>
        </span>
      </li>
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
