import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { NavLink } from 'react-router';
import { Button } from '@/components/common/Button';
import { SocialButtons } from '@/components/common/SocialButtons';
import { NAV_LINKS } from '@/utils/constants';
import { cn } from '@/utils/cn';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

const LINKS = [{ to: '/', label: 'Home' }, ...NAV_LINKS];

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll, move focus into the panel and close on Escape.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  // Portal to <body>: the sticky header uses backdrop-filter, which would
  // otherwise become the containing block for this fixed overlay and clip
  // it to the header's height.
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 h-dvh lg:hidden">
          <motion.div
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto rounded-l-[2rem] bg-cream-50 text-ink-900 shadow-lift"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
          >
            <div className="flex h-20 items-center justify-between rounded-tl-[2rem] bg-flame px-5">
              <span className="font-display text-2xl font-extrabold text-ink-950">Menu</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="grid size-11 place-items-center rounded-full bg-cream-50 text-ink-900 shadow-soft transition duration-300 ease-spring hover:rotate-90 active:scale-90"
                aria-label="Close menu"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-4 pt-6">
              <ul className="space-y-3">
                {LINKS.map((link, index) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: 40, rotate: 3 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.05,
                      type: 'spring',
                      stiffness: 300,
                      damping: 22,
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-2xl px-5 py-3.5 font-display text-2xl font-bold transition duration-300 ease-spring active:scale-[0.97]',
                          isActive
                            ? 'bg-flame text-ink-950 shadow-warm'
                            : 'bg-white shadow-soft ring-1 ring-orange-100 hover:translate-x-1 hover:ring-orange-300',
                        )
                      }
                    >
                      {link.label}
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto space-y-5 p-5 pt-8">
              <Button to="/#order" onClick={onClose} className="w-full" size="lg">
                Order online
              </Button>
              <div>
                <p className="mb-3 font-display font-bold text-ink-700">Connect with us</p>
                <SocialButtons />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
