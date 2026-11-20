import { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { Outlet } from '@/types/location';

/** Click-to-load Google Map, so no Google requests are made until the visitor asks for it. */
export function MapEmbed({ outlet }: { outlet: Outlet }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink-800 shadow-warm sm:aspect-video lg:aspect-auto lg:h-full lg:min-h-96">
      {loaded ? (
        <iframe
          src={outlet.embedUrl}
          title={`Map of ${outlet.name}`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-dots p-6 text-center text-cream-50"
        >
          <span className="grid size-16 place-items-center rounded-full bg-flame text-ink-950 shadow-glow transition duration-300 ease-spring group-hover:scale-115">
            <MapPin className="size-7" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-semibold">Show interactive map</span>
          <span className="max-w-xs text-xs text-cream-200/70">
            Loads Google Maps, which may set its own cookies.
          </span>
        </button>
      )}
    </div>
  );
}
