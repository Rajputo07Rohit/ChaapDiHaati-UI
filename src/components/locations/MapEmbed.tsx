import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import type { Outlet } from '@/types/location';
import { cn } from '@/utils/cn';

/**
 * Google Map shown inline, with an action bar underneath so no button sits on
 * top of the map. `loading="lazy"` defers the request until it is near the
 * viewport; a pulsing placeholder covers it until it has loaded.
 */
export function MapEmbed({ outlet }: { outlet: Outlet }) {
  const [ready, setReady] = useState(false);

  return (
    <div className="flex flex-col overflow-hidden rounded-card bg-white shadow-warm ring-1 ring-orange-100 lg:h-full">
      {/* map: explicit height on small screens, fills the card on desktop */}
      <div className="relative h-72 w-full bg-ink-800 sm:h-96 lg:h-auto lg:min-h-80 lg:flex-1">
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-0 grid place-items-center bg-dots transition-opacity duration-700',
            ready && 'pointer-events-none opacity-0',
          )}
        >
          <span className="grid size-14 animate-pulse place-items-center rounded-full bg-flame text-ink-950 shadow-glow">
            <MapPin className="size-6" />
          </span>
        </div>

        <iframe
          src={outlet.embedUrl}
          title={`Map of ${outlet.name}`}
          width="100%"
          height="100%"
          onLoad={() => setReady(true)}
          className={cn(
            'absolute inset-0 block h-full w-full border-0 transition-opacity duration-700',
            ready ? 'opacity-100' : 'opacity-0',
          )}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* action bar */}
      <div className="flex items-center justify-between gap-3 border-t border-orange-100 px-4 py-3 sm:px-5">
        <p className="flex min-w-0 items-center gap-2 text-sm font-semibold text-ink-800">
          <MapPin className="size-4 shrink-0 text-orange-500" aria-hidden="true" />
          <span className="truncate">{outlet.name}</span>
        </p>
        <a
          href={outlet.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-ink-900 px-4 py-2 text-sm font-bold text-cream-50 transition duration-300 ease-spring hover:-translate-y-0.5 hover:bg-orange-500 hover:text-ink-950 active:scale-95"
        >
          Open in Maps
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
