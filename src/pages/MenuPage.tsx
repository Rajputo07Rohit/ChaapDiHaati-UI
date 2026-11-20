import { useState } from 'react';
import { Phone } from 'lucide-react';
import { useLocation } from 'react-router';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { PageHero } from '@/components/common/PageHero';
import { OrderingSection } from '@/components/home/OrderingSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { CategoryMenuDialog } from '@/components/menu/CategoryMenuDialog';
import { CategoryShowcase } from '@/components/menu/CategoryShowcase';
import { Seo } from '@/components/seo/Seo';
import { categories, categoryById } from '@/data/categories';
import { menuItems } from '@/data/menu';
import type { CategoryId, MenuCategory } from '@/types/menu';
import { CONTACT, telUrl } from '@/utils/constants';

const countFor = (id: string) => menuItems.filter((item) => item.categoryId === id).length;

export default function MenuPage() {
  const { hash } = useLocation();
  const fromHash = () => categoryById[hash.slice(1) as CategoryId] ?? null;
  const [open, setOpen] = useState<MenuCategory | null>(fromHash);
  const [seenHash, setSeenHash] = useState(hash);

  // Arriving from a homepage category card (/menu#tandoor) opens that category's popup
  if (hash !== seenHash) {
    setSeenHash(hash);
    setOpen(fromHash());
  }

  return (
    <>
      <Seo
        title="Menu — Soya Chaap, Tandoor, Rolls & More"
        description={`Explore Desi Chaap Di Hatti's ${menuItems.length}+ vegetarian dishes across eight kitchens: tandoor, main course, rolls, breads, rice & biryani, Chinese, fried and momos.`}
        path="/menu"
      />
      <PageHero
        eyebrow="Our menu"
        title={
          <>
            Eight kitchens. <br className="hidden sm:block" />
            One love: chaap.
          </>
        }
        description={`${menuItems.length}+ vegetarian dishes — from the tandoor to the wok. Order online for the full menu with live prices at your nearest outlet.`}
        image={{ src: '/images/food/chaap-gravy.webp', alt: '' }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#order" variant="dark" size="lg">
            Order now
          </Button>
          <Button href={telUrl()} variant="outline" size="lg">
            <Phone className="size-5" aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </Button>
        </div>
      </PageHero>

      {/* Quick jump */}
      <nav
        aria-label="Menu categories"
        className="sticky top-[4.4rem] z-20 bg-cream-100/90 backdrop-blur-md lg:top-[5.2rem]"
      >
        <Container>
          <ul className="-mx-4 flex snap-x scroll-px-4 [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:justify-center lg:px-0 [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => (
              <li key={category.id} className="shrink-0 snap-start">
                <button
                  type="button"
                  onClick={() => setOpen(category)}
                  aria-haspopup="dialog"
                  className="inline-flex h-10 items-center rounded-pill bg-white px-4 text-sm font-bold text-ink-800 shadow-soft ring-1 ring-orange-100 transition duration-300 ease-spring hover:-translate-y-0.5 hover:bg-flame hover:text-ink-950 hover:ring-transparent"
                >
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Container className="space-y-8 py-12 sm:space-y-10 sm:py-16">
        {categories.map((category, index) => (
          <CategoryShowcase
            key={category.id}
            category={category}
            dishCount={countFor(category.id)}
            index={index}
            onViewMenu={() => setOpen(category)}
          />
        ))}
      </Container>

      <OrderingSection />
      <ReviewsSection />

      <CategoryMenuDialog category={open} onClose={() => setOpen(null)} />
    </>
  );
}
