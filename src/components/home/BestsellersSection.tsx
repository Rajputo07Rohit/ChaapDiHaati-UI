import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { categoryById } from '@/data/categories';
import { featuredDishes } from '@/data/menu';

export function BestsellersSection() {
  return (
    <section aria-labelledby="signatures-title" className="bg-cream-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="signatures-title"
          eyebrow="House signatures"
          title={
            <>
              The plates Ranchi keeps <span className="text-flame">coming back</span> for
            </>
          }
          align="center"
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish, index) => (
            <Reveal as="li" key={dish.title} delay={index * 0.08}>
              <article className="card-warm card-warm-hover group relative flex h-full flex-col overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.imageAlt}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="aspect-[4/3.4] w-full object-cover transition duration-700 ease-out-soft group-hover:scale-110"
                  />
                  <span className="absolute top-3 left-3 rounded-pill bg-flame px-3 py-1 text-[0.7rem] font-extrabold tracking-wider text-ink-950 uppercase shadow-warm">
                    {categoryById[dish.categoryId].name}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl">{dish.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                    {dish.description}
                  </p>
                  <Link
                    to={`/menu#${dish.categoryId}`}
                    className="mt-5 inline-flex items-center gap-1.5 font-display font-bold text-orange-700 after:absolute after:inset-0 after:content-['']"
                  >
                    See {categoryById[dish.categoryId].name.toLowerCase()}
                    <ArrowRight
                      className="size-4 transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
