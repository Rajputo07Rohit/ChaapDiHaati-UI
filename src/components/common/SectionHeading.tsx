import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  as: Heading = 'h2',
  id,
  className,
}: SectionHeadingProps) {
  const light = tone === 'light';
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className={cn('eyebrow mb-5', light && 'eyebrow-light')}>{eyebrow}</p>}
      <Heading
        id={id}
        className={cn(
          'text-[2.1rem] leading-[1.05] sm:text-[2.6rem] lg:text-[3.1rem]',
          light ? 'text-cream-50' : 'text-ink-900',
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            light ? 'text-cream-200/80' : 'text-ink-700',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
