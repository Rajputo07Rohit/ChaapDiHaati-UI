import { ArrowRight, Flame, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '@/components/common/Container';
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
        <p className="inline-flex min-w-0 items-center gap-1.5">
          <Flame className="size-3.5 shrink-0 text-orange-400" aria-hidden="true" />
          <span className="truncate">
            <span className="font-bold text-yellow-300">{SITE.stats.outlets} outlets</span> across{' '}
            {SITE.stats.states} states<span className="hidden sm:inline"> and growing</span>
          </span>
        </p>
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
