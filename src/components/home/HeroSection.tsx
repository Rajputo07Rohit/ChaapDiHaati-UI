import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Leaf, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { CountUp } from '@/components/common/CountUp';
import { StarRating } from '@/components/common/StarRating';
import { featuredDishes } from '@/data/menu';
import { testimonials } from '@/data/testimonials';
import { SITE } from '@/utils/constants';
import { cn } from '@/utils/cn';

/** "Manisha Sinha" → "Manisha S." */
const shortName = (name: string) => {
  const [first, ...rest] = name.split(' ');
  const last = rest.at(-1);
  return last ? `${first} ${last[0]}.` : first;
};

const STATS = [
  { value: SITE.stats.outlets, label: 'Outlets' },
  { value: SITE.stats.states, label: 'States' },
  { value: '100%', label: 'Vegetarian' },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const ROTATE_MS = 4500;

export function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const dish = featuredDishes[active];
  // The review card changes with the dish and alternates sides: right, left, right…
  const review = testimonials[active % testimonials.length];
  const reviewOnLeft = active % 2 === 1;

  // Auto-rotate the featured plate until the visitor interacts with it.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % featuredDishes.length),
      ROTATE_MS,
    );
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-cream-100">
      <div
        aria-hidden="true"
        className="absolute -top-48 -right-48 -z-10 size-[42rem] rounded-full bg-flame opacity-25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-40 -z-10 size-[30rem] rounded-full bg-yellow-300/40 blur-3xl"
      />

      <Container className="grid grid-cols-1 items-center gap-14 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-16 lg:pb-24">
        <div>
          <motion.p {...fadeUp(0)} className="eyebrow">
            100% vegetarian · Delhi-style
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            id="hero-title"
            className="mt-6 text-[2.9rem] leading-[0.95] text-ink-900 xs:text-[3.3rem] sm:text-7xl lg:text-[5.2rem]"
          >
            Smoky, <span className="text-flame">fire-kissed</span> soya chaap.
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg"
          >
            {SITE.tagline}. Over a dozen house marinades, rich gravies, fresh rolls and breads —
            with quality you can trust and a price you can afford.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/menu" size="lg">
              Explore the menu
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
            <Button to="/#order" variant="outline" size="lg">
              <ShoppingBag className="size-5" aria-hidden="true" />
              Order online
            </Button>
          </motion.div>

          <motion.dl {...fadeUp(0.32)} className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="card-warm card-warm-hover rounded-2xl px-3 py-3 text-center sm:px-4"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl leading-none font-extrabold sm:text-4xl">
                  <CountUp value={stat.value} className="text-flame" />
                </dd>
                <dd className="mt-1 text-[0.7rem] font-bold tracking-wider text-ink-600 uppercase">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Interactive plate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[34rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
        >
          <div className="relative aspect-square">
            <div
              aria-hidden="true"
              className="animate-slow-spin absolute inset-0 rounded-full border-[3px] border-dashed border-orange-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[6%] rounded-full bg-flame opacity-90 blur-[2px]"
            />
            <div className="absolute inset-[9%] overflow-hidden rounded-full shadow-lift ring-8 ring-cream-50">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.img
                  key={dish.image}
                  src={dish.image}
                  alt={dish.imageAlt}
                  width={800}
                  height={800}
                  fetchPriority={active === 0 ? 'high' : undefined}
                  className="absolute inset-0 size-full object-cover"
                  initial={{ opacity: 0, scale: 1.15, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: 8 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>

            {/* veg badge */}
            <div className="animate-float absolute top-[3%] -left-1 flex items-center gap-2 rounded-pill bg-white py-2 pr-4 pl-2 shadow-warm-lg ring-1 ring-orange-100 sm:-left-4">
              <span className="grid size-8 place-items-center rounded-full bg-leaf-600 text-white">
                <Leaf className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm leading-tight font-bold text-ink-900">100% Vegetarian</span>
            </div>

            {/* review — rotates with the dish and swaps sides, sliding in from its edge */}
            <AnimatePresence mode="wait">
              <motion.figure
                key={review.id}
                initial={{ opacity: 0, x: reviewOnLeft ? -40 : 40, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className={cn(
                  'absolute bottom-[22%] hidden w-56 rounded-2xl bg-white p-3.5 shadow-warm-lg ring-1 ring-orange-100 sm:block',
                  reviewOnLeft ? '-left-2 lg:-left-6' : '-right-2 lg:-right-6',
                )}
              >
                <StarRating rating={review.rating} />
                <blockquote className="mt-1.5 text-sm leading-snug font-semibold">
                  “{review.highlight}!”
                </blockquote>
                <figcaption className="mt-1 text-xs text-ink-600">
                  {shortName(review.author)} · {review.source}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* dish name — below the plate so it never covers the photo; fixed height stops the layout jumping between names */}
          <div aria-live="polite" className="mt-5 flex h-11 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={dish.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-pill bg-ink-900 px-5 py-2 font-display text-lg font-bold whitespace-nowrap text-cream-50 shadow-lift"
              >
                {dish.title}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* switcher */}
          <div
            role="group"
            aria-label="Choose a signature dish"
            className="mt-4 flex justify-center gap-2.5 sm:gap-3"
          >
            {featuredDishes.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setActive(index);
                  setPaused(true);
                }}
                aria-pressed={index === active}
                aria-label={`Show ${item.title}`}
                className={cn(
                  'group relative size-14 overflow-hidden rounded-full ring-4 transition duration-300 ease-spring hover:-translate-y-1 hover:scale-105 sm:size-16',
                  index === active
                    ? 'scale-110 ring-orange-500'
                    : 'opacity-75 ring-white hover:opacity-100',
                )}
              >
                <img
                  src={item.image}
                  alt=""
                  width={64}
                  height={64}
                  className="size-full object-cover"
                />
              </button>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
