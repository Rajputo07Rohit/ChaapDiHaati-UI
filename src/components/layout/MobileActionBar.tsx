import { Phone, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router';
import { WhatsAppIcon } from '@/assets/icons/BrandIcons';
import { CONTACT, telUrl } from '@/utils/constants';

const item =
  'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 font-display text-[0.8rem] font-bold transition active:scale-95';

/** Thumb-reachable quick actions, shown below the md breakpoint. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-30 bg-cream-50/95 pb-safe text-ink-900 shadow-[0_-10px_30px_-12px_rgb(42_22_11/0.35)] backdrop-blur-md md:hidden"
    >
      <div className="flex h-16 items-center gap-2 px-2">
        <a href={telUrl()} className={`${item} rounded-2xl hover:bg-orange-50`}>
          <Phone className="size-5" aria-hidden="true" />
          Call
        </a>
        <Link
          to="/#order"
          className={`${item} h-12 flex-[1.3] -translate-y-3 rounded-pill bg-flame text-ink-950 shadow-warm-lg ring-4 ring-cream-50`}
        >
          <ShoppingBag className="size-5" aria-hidden="true" />
          Order now
        </Link>
        <a
          href={CONTACT.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} rounded-2xl hover:bg-orange-50`}
        >
          <WhatsAppIcon size={20} className="animate-attention text-[#1a9e4b]" />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
