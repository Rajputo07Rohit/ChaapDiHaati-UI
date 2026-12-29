import { motion } from 'framer-motion';
import { MessageCircle, Plane, Sparkles } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { dubaiLaunch } from '@/data/locations';
import { CONTACT } from '@/utils/constants';
import { cn } from '@/utils/cn';
import { UaeFlag } from './UaeFlag';

/** Decorative Ranchi → Dubai route; the arc matches `.flight-plane`'s offset-path. */
function FlightRoute() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[110px] w-[280px]">
      <svg viewBox="0 0 280 110" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="dubai-route" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#ff8a3d" />
            <stop offset="100%" stopColor="#fcc730" />
          </linearGradient>
        </defs>
        <path
          d="M24 92 Q140 -18 256 92"
          fill="none"
          stroke="url(#dubai-route)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 6"
          className="animate-dash-march"
        />
        {/* origin */}
        <circle cx="24" cy="92" r="5" fill="#ff8a3d" />
        {/* destination with pulse */}
        <circle
          cx="256"
          cy="92"
          r="12"
          fill="#fcc730"
          opacity="0.25"
          className="animate-ping-slow origin-center [transform-box:fill-box]"
        />
        <circle cx="256" cy="92" r="6" fill="#fcc730" />
      </svg>

      <span className="flight-plane absolute top-0 left-0 grid size-8 place-items-center text-cream-50 drop-shadow-[0_0_8px_rgb(252_199_48/0.8)]">
        <Plane className="size-6 rotate-45 fill-cream-50" />
      </span>

      <span className="absolute -bottom-1 left-0 -translate-x-1/4 text-xs font-bold tracking-wider text-cream-200/70 uppercase">
        Ranchi
      </span>
      <span className="absolute right-0 -bottom-1 inline-flex translate-x-1/4 items-center gap-1 text-xs font-bold tracking-wider text-yellow-300 uppercase">
        <UaeFlag /> Dubai
      </span>
    </div>
  );
}

interface DubaiLaunchCardProps {
  /** Adds the `#dubai` anchor so the announcement bar can link straight here. */
  withAnchor?: boolean;
  className?: string;
}

export function DubaiLaunchCard({ withAnchor = false, className }: DubaiLaunchCardProps) {
  return (
    <motion.article
      id={withAnchor ? dubaiLaunch.anchor : undefined}
      aria-labelledby="dubai-launch-title"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative isolate scroll-mt-28 overflow-hidden rounded-[2rem] p-[2px] shadow-[0_30px_80px_-30px_rgb(242_107_29/0.7)]',
        className,
      )}
    >
      {/* animated gradient border */}
      <div
        aria-hidden="true"
        className="animate-border-spin absolute top-1/2 left-1/2 -z-10 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#f26b1d_60deg,#fcc730_110deg,transparent_170deg,transparent_360deg)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-orange-500/25" />

      <div className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[calc(2rem-2px)] bg-ink-950 bg-dots px-6 py-8 text-cream-50 sm:px-10 sm:py-10 lg:grid-cols-[1.2fr_1fr]">
        {/* warm glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-flame opacity-30 blur-3xl"
        />

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-pill bg-yellow-400 py-1 pr-3.5 pl-2 text-xs font-extrabold tracking-[0.18em] text-ink-950 uppercase">
            <span className="relative flex size-2.5">
              <span className="animate-ping-slow absolute inset-0 rounded-full bg-ink-950" />
              <span className="relative size-2.5 rounded-full bg-ink-950" />
            </span>
            Now open · International
          </p>

          <h2
            id="dubai-launch-title"
            className="mt-5 text-4xl leading-[0.95] sm:text-5xl lg:text-6xl"
          >
            Now serving in <span className="text-shimmer">{dubaiLaunch.city}</span>
            <UaeFlag className="ml-3 align-middle" />
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-cream-200/85 sm:text-lg">
            Our first outlet outside India is open. The same smoky, fire-kissed soya chaap from
            Morabadi — now in {dubaiLaunch.label}.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href={CONTACT.whatsappLink} variant="primary-on-dark" size="lg">
              <MessageCircle className="size-5" aria-hidden="true" />
              Get directions
            </Button>
            <Button to="/franchise" variant="outline-light" size="lg">
              <Sparkles className="size-5" aria-hidden="true" />
              Franchise in the UAE
            </Button>
          </div>
        </div>

        {/* Scaled with a transform so the plane's offset-path still lines up. */}
        <div className="relative pb-4 sm:py-10 sm:[&>div]:scale-125 lg:[&>div]:scale-150">
          <FlightRoute />
        </div>
      </div>
    </motion.article>
  );
}
