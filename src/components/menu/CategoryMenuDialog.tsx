import { useEffect, useRef } from 'react';
import { ArrowRight, Leaf, Star, X } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { menuSections } from '@/data/menu';
import type { MenuCategory } from '@/types/menu';

interface CategoryMenuDialogProps {
  category: MenuCategory | null;
  onClose: () => void;
}

/**
 * Popup listing every dish in one category, grouped by section. Uses the native
 * <dialog> element, so focus trapping, Escape-to-close and the backdrop are free.
 */
export function CategoryMenuDialog({ category, onClose }: CategoryMenuDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (category && !dialog.open) dialog.showModal();
    if (!category && dialog.open) dialog.close();
  }, [category]);

  // Lock page scroll while open
  useEffect(() => {
    if (!category) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [category]);

  const sections = category ? menuSections.filter((s) => s.categoryId === category.id) : [];
  const total = sections.reduce((sum, s) => sum + s.items.length, 0);

  return (
    <dialog
      ref={ref}
      aria-labelledby="category-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        // Click on the backdrop (the dialog element itself) closes it
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[min(88dvh,46rem)] w-[min(100%-2rem,44rem)] overflow-hidden rounded-card bg-cream-50 p-0 text-ink-900 shadow-lift backdrop:bg-ink-950/60 backdrop:backdrop-blur-sm open:animate-[dialog-in_0.35s_var(--ease-spring)]"
    >
      {category && (
        <div className="flex max-h-[inherit] flex-col">
          <header className="relative shrink-0 overflow-hidden bg-flame px-6 pt-6 pb-5 text-ink-950 sm:px-8">
            <img
              src={category.image}
              alt=""
              className="absolute -top-6 -right-6 size-36 rounded-full object-cover opacity-90 shadow-warm-lg ring-4 ring-white/40 sm:size-44"
            />
            <div className="relative pr-28 sm:pr-36">
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase opacity-80">
                {total} dishes
              </p>
              <h2 id="category-dialog-title" className="mt-1 text-3xl sm:text-4xl">
                {category.name}
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed font-medium text-ink-900/80">
                {category.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-ink-950 text-cream-50 shadow-soft transition duration-300 ease-spring hover:scale-110 hover:rotate-90"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
            {sections.map((section) => (
              <section key={section.id} aria-labelledby={`${section.id}-heading`}>
                <h3
                  id={`${section.id}-heading`}
                  className="flex items-center gap-3 text-lg text-ink-900"
                >
                  {section.title}
                  <span className="h-px flex-1 bg-gradient-to-r from-orange-200 to-transparent" />
                  <span className="text-xs font-bold text-ink-400">{section.items.length}</span>
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 text-[0.95rem] font-semibold text-ink-800 ring-1 ring-orange-100 transition duration-300 hover:-translate-y-0.5 hover:shadow-warm hover:ring-orange-200"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-4 shrink-0 place-items-center rounded-[4px] border-2 border-leaf-600"
                      >
                        <span className="size-1.5 rounded-full bg-leaf-600" />
                      </span>
                      <span className="flex-1">{item.name}</span>
                      {item.isGuestFavourite && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-pill bg-yellow-100 px-2 py-0.5 text-[0.7rem] font-extrabold text-yellow-600">
                          <Star className="size-3 fill-current" aria-hidden="true" />
                          Fan fave
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <footer className="flex shrink-0 flex-col items-center justify-between gap-3 border-t border-orange-100 bg-white px-6 py-4 sm:flex-row sm:px-8">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600">
              <Leaf className="size-4 text-leaf-600" aria-hidden="true" />
              100% vegetarian · prices on ordering apps
            </p>
            <Button href="#order" size="sm" onClick={onClose}>
              Order now
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
