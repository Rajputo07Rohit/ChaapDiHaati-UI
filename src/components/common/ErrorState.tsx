import type { ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  description?: ReactNode;
  action?: ReactNode;
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'Please refresh the page or try again in a moment.',
  action,
}: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center px-6 py-16 text-center">
      <span className="mb-4 grid size-14 place-items-center rounded-full bg-flame text-ink-950 shadow-warm">
        <CircleAlert className="size-6" aria-hidden="true" />
      </span>
      <h2 className="text-3xl">{title}</h2>
      <p className="mt-2 max-w-md text-ink-600">{description}</p>
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
