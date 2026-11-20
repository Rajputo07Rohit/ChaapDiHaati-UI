import type { ReactNode } from 'react';
import { Container } from './Container';
import { PageHero } from './PageHero';
import { LEGAL_LAST_UPDATED } from '@/utils/constants';

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={intro} />
      <Container className="py-16 sm:py-20">
        <p className="mb-8 inline-block rounded-pill bg-yellow-200 px-3.5 py-1 text-sm font-bold text-ink-800">
          Last updated: {LEGAL_LAST_UPDATED}
        </p>
        <div className="card-warm prose-legal max-w-3xl p-6 sm:p-10">{children}</div>
      </Container>
    </>
  );
}
