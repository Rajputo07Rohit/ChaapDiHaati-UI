import { Flame } from 'lucide-react';

const DISHES = [
  'Malai Chaap',
  'Afghani Chaap',
  'Veg Mutton Gravy',
  'Chaap Roll',
  'Garlic Naan',
  'Soya Chaap Biryani',
  'Peri Peri Chaap',
  'Paneer Tikka',
  'Tandoori Momos',
  'Dal Makhani',
];

/** Endless ticker of signature dishes. Pauses on hover; static for reduced motion. */
export function DishMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {DISHES.map((dish) => (
        <li
          key={dish}
          className="flex items-center gap-8 font-display text-2xl font-extrabold whitespace-nowrap sm:text-3xl"
        >
          {dish}
          <Flame className="size-6 fill-yellow-300 text-yellow-300" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    // overflow-x-clip stops the tilted band's corners from causing sideways scroll
    <div className="overflow-x-clip py-4">
      <div className="relative -my-4 -rotate-1 overflow-hidden bg-flame py-4 text-ink-950 shadow-warm-lg">
        <p className="sr-only">Signature dishes: {DISHES.join(', ')}</p>
        <div
          aria-hidden="true"
          className="animate-marquee flex w-max hover:[animation-play-state:paused]"
        >
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
