import { Link } from 'react-router';
import { SITE } from '@/utils/constants';
import { cn } from '@/utils/cn';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
  className?: string;
  onNavigate?: () => void;
}

export function BrandMark({ tone = 'dark', className, onNavigate }: BrandMarkProps) {
  const light = tone === 'light';
  return (
    <Link
      to="/"
      onClick={onNavigate}
      className={cn('group inline-flex items-center gap-2', className)}
      aria-label={`${SITE.name} — home`}
    >
      <img
        src="/images/branding/logo.webp"
        alt=""
        width={48}
        height={52}
        className="size-12 object-contain transition duration-500 ease-spring group-hover:scale-110"
      />
      <span
        className={cn(
          'font-display text-[1.15rem] leading-none font-extrabold whitespace-nowrap xs:text-xl sm:text-[1.4rem]',
          light ? 'text-cream-50' : 'text-ink-900',
        )}
      >
        Desi <span className="text-flame">Chaap</span> Di Hatti
        <sup className={cn('ml-0.5 text-[0.5em]', light ? 'text-cream-200/60' : 'text-ink-400')}>
          ™
        </sup>
      </span>
    </Link>
  );
}
