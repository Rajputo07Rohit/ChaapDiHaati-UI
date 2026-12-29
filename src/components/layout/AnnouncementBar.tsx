import { ArrowRight, Flame, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '@/components/common/Container';
import { UaeFlag } from '@/components/locations/UaeFlag';
import { dubaiLaunch } from '@/data/locations';
import { CONTACT, SITE, telUrl } from '@/utils/constants';

export function AnnouncementBar() {
  return (
    <div className="bg-ink-900 text-cream-100">
      <Container className="flex h-9 items-center justify-between gap-4 text-xs font-semibold sm:text-[0.8rem]">
        <a
          href={telUrl()}
          className="hidden items-center gap-1.5 hover:text-yellow-300 sm:inline-flex"
        >
          <Phone className="size-3.5" aria-hidden="true" />
          {CONTACT.phoneDisplay}
        </a>
        <Link
          to={`/locations#${dubaiLaunch.anchor}`}
          className="group inline-flex min-w-0 items-center gap-2"
        >
          <span className="relative inline-flex shrink-0 items-center rounded-pill bg-flame px-2 py-0.5 text-[0.65rem] font-extrabold tracking-widest text-ink-950 uppercase">
            <span
              aria-hidden="true"
              className="animate-ping-slow absolute inset-0 rounded-pill bg-orange-400"
            />
            <span className="relative">New</span>
          </span>
          <span className="truncate">
            Now open in <span className="text-shimmer font-extrabold">{dubaiLaunch.city}</span>
            <UaeFlag className="mx-1.5 align-[-0.05em]" />
            <span className="hidden text-cream-200/70 md:inline">
              <Flame className="mr-1 inline size-3.5 text-orange-400" aria-hidden="true" />
              {SITE.stats.outlets} outlets, {SITE.stats.states} states
            </span>
          </span>
        </Link>
        <Link
          to="/franchise"
          className="group inline-flex shrink-0 items-center gap-1 text-yellow-300 hover:text-yellow-200"
        >
          Own a franchise
          <ArrowRight
            className="size-3.5 transition group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Container>
    </div>
  );
}
