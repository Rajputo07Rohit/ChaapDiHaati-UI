import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircleHeart, X } from 'lucide-react';
import { socialLinks } from '@/data/socialLinks';
import { cn } from '@/utils/cn';

/**
 * "Connect" button (tablet and up): one glowing flame button that fans out
 * WhatsApp, Call and social channels when clicked or tapped.
 */
export function SocialDock() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on Escape or when clicking elsewhere.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed right-6 bottom-6 z-30 hidden flex-col items-end gap-3 md:flex"
    >
      <AnimatePresence>
        {open && (
          <motion.ul
            id="connect-menu"
            className="flex flex-col items-end gap-3"
            initial="closed"
            animate="open"
            exit="closed"
            variants={{
              open: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
              closed: { transition: { staggerChildren: 0.03 } },
            }}
          >
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.li
                  key={link.id}
                  variants={{
                    open: { opacity: 1, y: 0, scale: 1 },
                    closed: { opacity: 0, y: 16, scale: 0.6 },
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-3"
                  >
                    <span className="rounded-pill bg-white px-3.5 py-1.5 text-sm font-bold whitespace-nowrap text-ink-900 shadow-soft ring-1 ring-orange-100 transition group-hover:-translate-x-1">
                      {link.label}
                      <span className="ml-1.5 font-medium text-ink-600">· {link.action}</span>
                    </span>
                    <span
                      className={cn(
                        'grid size-12 place-items-center rounded-full shadow-lift ring-2 ring-white transition duration-300 ease-spring group-hover:scale-115 group-hover:-rotate-12',
                        link.colour,
                      )}
                    >
                      <Icon size={22} />
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="connect-menu"
        aria-label={open ? 'Close contact options' : 'Contact us: WhatsApp, call or social media'}
        className="group relative grid size-16 place-items-center rounded-full bg-flame text-ink-950 shadow-glow transition duration-300 ease-spring hover:scale-105 active:scale-95"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="animate-ping-slow absolute inset-0 rounded-full bg-orange-400/50"
          />
        )}
        <span className={cn('relative transition duration-300 ease-spring', open && 'rotate-90')}>
          {open ? (
            <X className="size-7" aria-hidden="true" />
          ) : (
            <MessageCircleHeart className="size-7" aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  );
}
