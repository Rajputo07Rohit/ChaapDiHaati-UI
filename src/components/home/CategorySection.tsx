import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { categories } from '@/data/categories';
import { menuItems } from '@/data/menu';

const countByCategory = menuItems.reduce<Record<string, number>>((acc, item) => {
  acc[item.categoryId] = (acc[item.categoryId] ?? 0) + 1;
  return acc;
}, {});

export function CategorySection() {
  return (
    <section aria-labelledby="categories-title" className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="categories-title"
            eyebrow="The menu"
            title="Something for every craving"
            description={`${menuItems.length} vegetarian dishes across eight kitchens — from the tandoor to the wok.`}
          />
          <Link
            to="/menu"
            className="inline-flex shrink-0 items-center gap-1 font-display text-lg font-bold text-orange-700 underline-offset-4 hover:underline"
          >
            View full menu
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal as="li" key={category.id} delay={(index % 4) * 0.06}>
              <Link
                to={`/menu#${category.id}`}
                className="group relative block overflow-hidden rounded-card bg-ink-900 shadow-warm transition duration-500 ease-spring hover:shadow-warm-lg"
              >
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  width={560}
                  height={560}
                  loading="lazy"
                  className="aspect-square w-full object-cover opacity-90 transition duration-700 ease-out-soft group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-5">
                  <div>
                    <h3 className="text-lg leading-tight text-cream-50 sm:text-2xl">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-yellow-300 sm:text-sm">
                      {countByCategory[category.id]} dishes
                    </p>
                  </div>
                  <span className="hidden size-10 shrink-0 place-items-center rounded-full bg-white/15 text-cream-50 backdrop-blur transition duration-300 ease-spring group-hover:rotate-45 group-hover:bg-yellow-400 group-hover:text-ink-950 sm:grid">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
