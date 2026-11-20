import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SITE } from '@/utils/constants';

export function FranchiseSection() {
  return (
    <section aria-labelledby="franchise-cta-title" className="py-20 sm:py-24">
      <Container>
        <div className="relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2.25rem] bg-yellow-400 px-6 py-12 text-ink-900 shadow-[0_30px_60px_-25px_rgb(201_138_12/0.8)] sm:px-12 sm:py-14 lg:grid-cols-[1.35fr_0.65fr] lg:px-16 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-flame opacity-40 blur-3xl"
          />

          <div className="max-w-2xl">
            <p className="eyebrow bg-white/70">Franchise with us</p>
            <h2
              id="franchise-cta-title"
              className="mt-4 text-[2.6rem] leading-[1] sm:text-6xl lg:text-7xl"
            >
              Bring the taste of Delhi to your city.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-800 sm:text-lg">
              Join a growing family of {SITE.stats.outlets} franchise outlets across{' '}
              {SITE.stats.states} states — backed by a brand people remember, trust and proudly
              choose.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/franchise" variant="dark" size="lg">
                Enquire for a franchise
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button to="/our-story" variant="ghost" size="lg">
                Meet the founder
              </Button>
            </div>
          </div>

          {/* Logo: fully visible, upright and centred in its own column */}
          <div className="flex justify-center">
            <div className="relative w-56 sm:w-64 lg:w-full lg:max-w-[20rem]">
              <div
                aria-hidden="true"
                className="absolute inset-[12%] rounded-full bg-white/50 blur-2xl"
              />
              <img
                src="/images/branding/logo.webp"
                alt="Desi Chaap Di Hatti logo"
                width={640}
                height={688}
                loading="lazy"
                className="animate-float relative h-auto w-full object-contain drop-shadow-[0_18px_30px_rgb(134_50_10/0.35)]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
