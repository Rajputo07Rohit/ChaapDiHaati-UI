import { LoaderCircle } from 'lucide-react';

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-ink-600"
    >
      <LoaderCircle className="size-7 animate-spin text-orange-500" aria-hidden="true" />
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}
