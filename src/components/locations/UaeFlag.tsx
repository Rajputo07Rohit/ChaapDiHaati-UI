import { cn } from '@/utils/cn';

/** Inline UAE flag — emoji flags render as plain letters on Windows. */
export function UaeFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 6"
      aria-hidden="true"
      className={cn('inline-block h-[0.7em] w-auto shrink-0 rounded-[2px] shadow-sm', className)}
    >
      <rect width="12" height="2" fill="#00732f" />
      <rect y="2" width="12" height="2" fill="#ffffff" />
      <rect y="4" width="12" height="2" fill="#000000" />
      <rect width="3" height="6" fill="#ff0000" />
    </svg>
  );
}
