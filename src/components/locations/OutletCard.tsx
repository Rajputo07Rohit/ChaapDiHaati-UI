import { MapPin, Navigation, Phone } from 'lucide-react';
import { Button } from '@/components/common/Button';
import type { Outlet } from '@/types/location';
import { CONTACT, telUrl } from '@/utils/constants';
import { cn } from '@/utils/cn';

interface OutletCardProps {
  outlet: Outlet;
  tone?: 'light' | 'dark';
  className?: string;
}

export function OutletCard({ outlet, tone = 'light', className }: OutletCardProps) {
  const dark = tone === 'dark';
  return (
    <article
      className={cn(
        'rounded-card p-6 sm:p-8',
        dark ? 'bg-ink-800 text-cream-50 shadow-lift ring-1 ring-white/10' : 'card-warm',
        className,
      )}
    >
      <p className={cn('eyebrow', dark && 'eyebrow-light')}>{outlet.label}</p>
      <h3 className="mt-3 text-2xl sm:text-3xl">{outlet.name}</h3>
      <address
        className={cn('mt-4 flex gap-3 not-italic', dark ? 'text-cream-200/80' : 'text-ink-600')}
      >
        <MapPin className="mt-1 size-5 shrink-0 text-orange-500" aria-hidden="true" />
        <span>
          {outlet.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="block">
            {outlet.city}, {outlet.region} {outlet.postalCode}
          </span>
        </span>
      </address>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={outlet.mapUrl} size="sm">
          <Navigation className="size-4" aria-hidden="true" />
          Get directions
        </Button>
        <Button href={telUrl(outlet.phone)} size="sm" variant={dark ? 'outline-light' : 'outline'}>
          <Phone className="size-4" aria-hidden="true" />
          {CONTACT.phoneDisplay}
        </Button>
      </div>
    </article>
  );
}
