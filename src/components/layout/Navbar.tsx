import { useCallback, useState } from 'react';
import { Menu, Phone } from 'lucide-react';
import { NavLink } from 'react-router';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { NAV_LINKS, telUrl } from '@/utils/constants';
import { cn } from '@/utils/cn';
import { BrandMark } from './BrandMark';
import { MobileNavigation } from './MobileNavigation';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md supports-[backdrop-filter]:bg-cream-50/75">
      <Container className="flex h-[4.25rem] items-center justify-between gap-3 lg:h-20">
        <BrandMark />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'group relative inline-flex items-center rounded-pill px-4 py-2 font-display text-[1.05rem] font-bold transition duration-300 ease-spring',
                      isActive
                        ? 'bg-orange-100 text-orange-800'
                        : 'text-ink-800 hover:-translate-y-0.5 hover:text-orange-700',
                    )
                  }
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 scale-0 rounded-full bg-orange-500 transition duration-300 ease-spring group-hover:scale-100"
                  />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telUrl()}
            aria-label="Call us"
            className="hidden size-11 place-items-center rounded-full bg-orange-100 text-orange-700 transition duration-300 ease-spring hover:scale-110 hover:bg-orange-500 hover:text-white sm:grid"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <Button to="/#order" size="sm" className="hidden sm:inline-flex">
            Order online
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="grid size-11 place-items-center rounded-full bg-ink-900 text-cream-50 transition duration-300 ease-spring hover:scale-105 hover:bg-orange-500 hover:text-ink-950 lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen && !isDesktop}
            aria-controls="mobile-navigation"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </Container>
      {/* flame underline */}
      <div aria-hidden="true" className="h-[3px] bg-flame" />

      <MobileNavigation open={menuOpen && !isDesktop} onClose={closeMenu} />
    </header>
  );
}
