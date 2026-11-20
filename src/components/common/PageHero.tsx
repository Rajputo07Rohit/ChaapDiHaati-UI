import type { ReactNode } from 'react';
import { Container } from './Container';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: { src: string; alt: string };
  children?: ReactNode;
}

/** Flame-gradient title band used at the top of every inner page. */
export function PageHero({ eyebrow, title, description, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-flame text-ink-950">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dots opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 -z-10 size-[34rem] rounded-full bg-yellow-300/50 blur-3xl"
      />
      <Container className="grid grid-cols-1 items-center gap-10 pt-14 pb-20 sm:pt-16 lg:grid-cols-[1.25fr_0.75fr] lg:pt-20 lg:pb-24">
        <div className="max-w-2xl">
          <p className="eyebrow bg-white/80 text-orange-800">{eyebrow}</p>
          <h1 className="mt-5 text-[2.75rem] leading-[0.98] sm:text-6xl lg:text-7xl">{title}</h1>
          {description && (
            <p className="mt-5 text-base leading-relaxed font-semibold text-ink-900/80 sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="relative hidden lg:block">
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-yellow-300 blur-2xl"
            />
            <img
              src={image.src}
              alt={image.alt}
              className="animate-float relative aspect-square w-full rounded-full object-cover shadow-lift ring-[10px] ring-white/50"
            />
          </div>
        )}
      </Container>
      {/* soft wave into the page */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-8 w-full text-cream-100 sm:h-12"
      >
        <path
          d="M0 60V30c120 18 240 27 360 27S600 30 720 21s240-21 360-21 240 15 360 30v30H0Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
