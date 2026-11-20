import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';

export type ButtonVariant =
  'primary' | 'primary-on-dark' | 'yellow' | 'dark' | 'outline' | 'outline-light' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * "Flame" buttons: pill shape, warm glow, a light sweep across the surface on
 * hover, icons that nudge forward, and a soft spring press on click.
 */
const base = [
  'group/btn relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-pill font-display font-bold tracking-wide whitespace-nowrap select-none',
  'transition-[transform,box-shadow,background-color,color] duration-300 ease-spring hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.96]',
  'focus-visible:outline-3 focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-60',
  // light sweep
  'before:absolute before:inset-y-0 before:-left-1/3 before:-z-10 before:w-1/4 before:-skew-x-12 before:bg-white/45 before:blur-[2px] before:transition-transform before:duration-700 before:ease-out hover:before:translate-x-[520%]',
  // icons nudge on hover
  '[&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg:last-child]:translate-x-0.5 hover:[&_svg:last-child]:-rotate-6',
].join(' ');

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-flame text-ink-950 shadow-[0_10px_28px_-10px_rgb(242_107_29/0.85)] hover:shadow-[0_16px_36px_-10px_rgb(242_107_29/0.95)] focus-visible:outline-orange-500',
  'primary-on-dark':
    'bg-flame text-ink-950 shadow-[0_0_0_1px_rgb(252_199_48/0.4),0_10px_30px_-8px_rgb(242_107_29/0.9)] hover:shadow-[0_0_0_1px_rgb(252_199_48/0.6),0_16px_40px_-8px_rgb(242_107_29/1)] focus-visible:outline-yellow-400',
  yellow:
    'bg-yellow-400 text-ink-950 shadow-[0_10px_28px_-12px_rgb(201_138_12/0.9)] hover:bg-yellow-300 focus-visible:outline-yellow-500',
  dark: 'bg-ink-900 text-cream-50 shadow-[0_10px_28px_-12px_rgb(42_22_11/0.9)] before:bg-orange-400/35 hover:bg-ink-800 focus-visible:outline-ink-900',
  outline:
    'bg-white text-ink-900 shadow-soft ring-2 ring-orange-200 ring-inset before:bg-orange-200/60 hover:ring-orange-500',
  'outline-light':
    'bg-white/5 text-cream-50 ring-2 ring-cream-50/30 ring-inset backdrop-blur before:bg-white/20 hover:bg-white/10 hover:ring-yellow-400',
  ghost: 'text-ink-900 before:hidden hover:translate-y-0 hover:text-orange-700 active:scale-100',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-6 text-base',
  lg: 'h-14 px-8 text-lg',
};

function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = StyleProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof StyleProps> & { to?: never; href?: never };
type ButtonAsLink = StyleProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof StyleProps> & { href?: never };
type ButtonAsAnchor = StyleProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof StyleProps> & { href: string; to?: never };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const isExternal = (href: string) => /^https?:\/\//.test(href);

/**
 * One button API for all three targets:
 * `to` → internal <Link>, `href` → <a> (external links open in a new tab), otherwise <button>.
 */
export function Button(props: ButtonProps) {
  const { variant, size, className, ...rest } = props;
  const classes = buttonClasses(variant, size, className);

  if ('to' in rest && rest.to !== undefined) {
    return <Link {...(rest as ComponentPropsWithoutRef<typeof Link>)} className={classes} />;
  }

  if ('href' in rest && rest.href !== undefined) {
    const anchor = rest as ComponentPropsWithoutRef<'a'> & { href: string };
    const external = isExternal(anchor.href);
    return (
      <a
        {...anchor}
        className={classes}
        target={anchor.target ?? (external ? '_blank' : undefined)}
        rel={anchor.rel ?? (external ? 'noopener noreferrer' : undefined)}
      />
    );
  }

  const button = rest as ComponentPropsWithoutRef<'button'>;
  return <button type="button" {...button} className={classes} />;
}
