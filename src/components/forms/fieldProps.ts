import { cn } from '@/utils/cn';

/** ARIA wiring that links a control to its hint or error message in <FormField>. */
export function fieldA11y(id: string, error?: string, hint?: string) {
  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  } as const;
}

export const inputClasses = (hasError?: boolean) =>
  cn(
    'w-full rounded-2xl border bg-cream-50 px-4 text-base text-ink-900 transition duration-200 outline-none placeholder:text-ink-400 hover:border-orange-300 focus:bg-white focus:ring-4',
    hasError
      ? 'border-orange-600 focus:ring-orange-600/15'
      : 'border-orange-100 focus:border-orange-500 focus:ring-orange-500/15',
  );
