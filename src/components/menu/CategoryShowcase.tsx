import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import type { MenuCategory } from '@/types/menu';
import { cn } from '@/utils/cn';

interface CategoryShowcaseProps {
  category: MenuCategory;
  dishCount: number;
  index: number;
  onViewMenu: () => void;
}

/** Large alternating image + text block for one menu category. */
export function CategoryShowcase({
  category,
  dishCount,
  index,
  onViewMenu,
}: CategoryShowcaseProps) {
  const flipped = index % 2 === 1;
  return (
    <Reveal>
      <article
        id={category.id}
        aria-labelledby={`${category.id}-title`}
        className="card-warm group grid scroll-mt-40 grid-cols-1 items-center gap-6 overflow-hidden p-3 sm:p-4 md:grid-cols-2 md:gap-10"
      >
        <button
          type="button"
          onClick={onViewMenu}
          aria-label={`View all ${dishCount} ${category.name} dishes`}
          className={cn(
            'relative block cursor-zoom-in overflow-hidden rounded-[1.4rem]',
            flipped && 'md:order-2',
          )}
        >
          <img
            src={category.image}
            alt={category.imageAlt}
            width={560}
            height={560}
            loading={index < 2 ? 'eager' : 'lazy'}
            className="aspect-[4/3] w-full object-cover transition duration-700 ease-out-soft group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 rounded-pill bg-flame px-3.5 py-1 text-sm font-extrabold text-ink-950 shadow-warm">
            {dishCount} dishes
          </span>
        </button>
        <div className="px-3 pb-5 md:px-0 md:pb-0">
          <p className="text-flame font-display text-5xl font-extrabold">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h2 id={`${category.id}-title`} className="mt-2 text-3xl sm:text-4xl">
            {category.name}
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-ink-700 sm:text-lg">
            {category.tagline}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button onClick={onViewMenu} aria-haspopup="dialog">
              <UtensilsCrossed className="size-5" aria-hidden="true" />
              View all {dishCount} dishes
            </Button>
            <Button href="#order" variant="outline">
              Order now
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
