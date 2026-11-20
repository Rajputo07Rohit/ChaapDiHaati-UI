import { Container } from '@/components/common/Container';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FranchiseSection } from '@/components/home/FranchiseSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { Seo } from '@/components/seo/Seo';
import { founderLetter, partners, storyMilestones } from '@/data/story';
import { SITE } from '@/utils/constants';

export default function OurStoryPage() {
  return (
    <>
      <Seo
        title="Our Story — From a Small Tandoor to Your Heart"
        description="How Desi Chaap Di Hatti grew from one man and one tandoor in Morabadi, Ranchi to 40+ outlets across 7+ states. Read a letter from founder Arnava Bakshi."
        path="/our-story"
      />
      <PageHero
        eyebrow="Our story"
        title="From a small tandoor to your heart"
        description="Desi Chaap Di Hatti was born from a love of authentic North Indian chaap — the kind you find in the bustling lanes of Delhi — and a mission to bring that smoky, sizzling magic to Ranchi."
        image={{ src: '/images/gallery/chaap-tikka-naan.webp', alt: '' }}
      />

      <section aria-labelledby="journey-title" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="journey-title"
            eyebrow="The journey"
            title="A journey of passion and determination"
            description="What started as a single food stall has grown into a local emotion — built on quality, honesty and your trust."
          />
          <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {storyMilestones.map((milestone, index) => (
              <Reveal as="li" key={milestone.title} delay={index * 0.08}>
                <div className="card-warm card-warm-hover h-full p-7">
                  <span className="text-flame font-display text-5xl font-extrabold">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-2xl">{milestone.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{milestone.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section
        aria-labelledby="founder-title"
        className="bg-ink-900 bg-dots py-20 text-cream-50 sm:py-28"
      >
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <figure>
              <img
                src="/images/branding/founder-arnava-bakshi.webp"
                alt={`${SITE.founder}, founder of Desi Chaap Di Hatti`}
                width={900}
                height={1080}
                loading="lazy"
                className="aspect-[5/6] w-full rounded-[2rem] object-cover shadow-lift"
              />
              <figcaption className="mt-4 text-sm text-cream-200/70">
                <span className="block font-display text-xl text-cream-50">{SITE.founder}</span>
                Founder, Desi Chaap Di Hatti
              </figcaption>
            </figure>
          </Reveal>
          <article>
            <p className="eyebrow text-yellow-300">From the founder’s desk</p>
            <h2 id="founder-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              Quality, taste, affordability and trust.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-cream-200/85 sm:text-lg">
              {founderLetter.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 font-display text-2xl text-yellow-300">— {SITE.founder}</p>
          </article>
        </Container>
      </section>

      <WhyChooseUsSection />

      <section aria-labelledby="partners-title" className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="partners-title"
            eyebrow="Our team"
            title="The partners behind the brand"
            align="center"
          />
          <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
            {partners.map((partner) => (
              <li
                key={partner.name}
                className="card-warm card-warm-hover flex flex-col items-center p-7 text-center"
              >
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={112}
                  height={112}
                  loading="lazy"
                  className="size-28 rounded-full object-contain ring-4 ring-orange-100"
                />
                <p className="mt-5 font-bold tracking-wide">{partner.name}</p>
                <p className="mt-1 text-sm text-ink-600">{partner.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FranchiseSection />
    </>
  );
}
