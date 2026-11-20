import { ArrowRight, Quote } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SITE } from '@/utils/constants';

export function BrandStorySection() {
  return (
    <section
      aria-labelledby="story-title"
      className="overflow-hidden bg-ink-900 bg-dots py-20 text-cream-50 sm:py-28"
    >
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-dashed border-orange-400/60"
          />
          <img
            src="/images/gallery/chaap-tikka-naan.webp"
            alt="Chaap tikka in makhani gravy with naan and mint chutney"
            width={1000}
            height={853}
            loading="lazy"
            className="relative aspect-[6/5] w-full rounded-[2rem] object-cover shadow-lift transition duration-700 ease-spring hover:-rotate-2"
          />
          <p className="absolute -bottom-5 left-5 rounded-pill bg-flame px-5 py-2.5 font-display text-sm font-extrabold text-ink-950 shadow-warm-lg sm:text-base">
            {SITE.slogan}
          </p>
        </Reveal>

        <div>
          <SectionHeading
            id="story-title"
            tone="light"
            eyebrow="Our story"
            title="From a single tandoor to a local emotion"
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-cream-200/80 sm:text-lg">
            <p>
              Desi Chaap Di Hatti was born from a love of authentic North Indian chaap — the kind
              you find in the bustling lanes of Delhi — and a mission to bring that smoky, sizzling
              magic to Ranchi.
            </p>
            <p>
              It started as one food stall, one man and one tandoor. Our founder marinated the
              chaap, took the orders and served every plate by hand. That dedication to quality and
              honesty is still our foundation.
            </p>
          </div>
          <blockquote className="mt-8 flex gap-4 border-l-4 border-orange-500 pl-5">
            <Quote className="size-6 shrink-0 text-orange-500" aria-hidden="true" />
            <p className="font-display text-2xl leading-snug font-bold text-cream-50">
              We don’t just serve chaap — we serve memories, moments and pure desi goodness.
            </p>
          </blockquote>
          <Button to="/our-story" variant="outline-light" className="mt-10">
            Read our story
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
