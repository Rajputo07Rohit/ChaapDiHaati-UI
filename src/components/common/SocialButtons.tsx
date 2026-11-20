import { socialLinks } from '@/data/socialLinks';
import { cn } from '@/utils/cn';

interface SocialButtonsProps {
  /** `compact` = round icon buttons with a hover label; `full` = labelled pills. */
  variant?: 'compact' | 'full';
  className?: string;
}

export function SocialButtons({ variant = 'compact', className }: SocialButtonsProps) {
  return (
    <ul className={cn('flex flex-wrap gap-3', className)}>
      {socialLinks.map((link) => {
        const Icon = link.icon;
        const compact = variant === 'compact';
        return (
          <li key={link.id} className="relative">
            <a
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              aria-label={compact ? `${link.label}: ${link.action}` : undefined}
              className={cn(
                'peer inline-flex items-center gap-2 shadow-lift transition duration-300 ease-spring hover:-translate-y-1 hover:scale-110 active:scale-95',
                compact
                  ? 'size-12 justify-center rounded-full'
                  : 'h-12 rounded-pill pr-5 pl-4 font-display font-bold',
                link.colour,
              )}
            >
              <Icon size={compact ? 22 : 20} />
              {!compact && link.label}
            </a>
            {compact && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 rounded-pill bg-ink-950 px-2.5 py-1 text-xs font-bold whitespace-nowrap text-cream-50 opacity-0 transition duration-200 peer-hover:translate-y-0 peer-hover:opacity-100 peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100"
              >
                {link.label}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
