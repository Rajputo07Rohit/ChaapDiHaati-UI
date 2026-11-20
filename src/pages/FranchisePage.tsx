import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  Flame,
  MessagesSquare,
  Phone,
  PhoneCall,
  Quote,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { CountUp } from '@/components/common/CountUp';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SocialButtons } from '@/components/common/SocialButtons';
import { FranchiseEnquiryForm } from '@/components/forms/FranchiseEnquiryForm';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { StatesList } from '@/components/locations/StatesList';
import { Seo } from '@/components/seo/Seo';
import { categories } from '@/data/categories';
import { menuItems } from '@/data/menu';
import { CONTACT, SITE, telUrl } from '@/utils/constants';

const STATS = [
  { value: SITE.stats.outlets, label: 'Franchise outlets' },
  { value: SITE.stats.states, label: 'States' },
  { value: `${menuItems.length}`, label: 'Dishes on the menu' },
  { value: '100%', label: 'Vegetarian' },
];

const REASONS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: TrendingUp,
    title: 'A proven, growing brand',
    body: `${SITE.stats.outlets} franchise outlets across ${SITE.stats.states} states — and expanding.`,
  },
  {
    icon: Flame,
    title: 'A focused, loved menu',
    body: 'Soya chaap at the centre, with tandoor, gravies, rolls, breads, Chinese and momos around it.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality and consistency',
    body: 'Signature recipes and a commitment to the same taste customers expect at every outlet.',
  },
  {
    icon: Users,
    title: 'Expert partners',
    body: 'Supported by dedicated legal, digital and financial partners behind the brand.',
  },
];

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ClipboardList,
    title: 'Share your details',
    body: 'Fill in the short enquiry form below.',
  },
  {
    icon: PhoneCall,
    title: 'We get in touch',
    body: 'Our franchise team contacts you to understand your plans.',
  },
  {
    icon: MessagesSquare,
    title: 'Discuss next steps',
    body: 'Talk through your location, investment and the way forward.',
  },
];

const countFor = (id: string) => menuItems.filter((item) => item.categoryId === id).length;

export default function FranchisePage() {
  return (
    <>
      <Seo
        title="Franchise Opportunities — Own a Desi Chaap Di Hatti Outlet"
        description="Bring Desi Chaap Di Hatti to your city. Join 40+ franchise outlets across 7+ states. Send a franchise enquiry and our team will contact you."
        path="/franchise"
      />
      <PageHero
        eyebrow="Franchise opportunity"
        title="Own a Desi Chaap Di Hatti outlet"
        description="Partner with a fast-growing soya chaap brand that people remember, trust and proudly choose."
        image={{ src: '/images/food/chaap-roll.webp', alt: '' }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#enquiry" variant="dark" size="lg">
            Get franchise details
            <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
          <Button href={telUrl()} variant="outline" size="lg">
            <Phone className="size-5" aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </Button>
        </div>
      </PageHero>

      {/* Stats ribbon */}
      <Container className="relative z-10 -mt-10">
        <dl className="grid grid-cols-2 gap-3 rounded-[2rem] bg-white p-3 shadow-warm-lg ring-1 ring-orange-100 sm:p-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-cream-50 px-4 py-5 text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-4xl font-extrabold sm:text-5xl">
                <CountUp value={stat.value} className="text-flame" />
              </dd>
              <dd className="mt-1 text-xs font-bold tracking-wider text-ink-600 uppercase">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      <section aria-labelledby="why-franchise-title" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="why-franchise-title"
            eyebrow="Why partner with us"
            title={
              <>
                Built to grow — <span className="text-flame">together</span>
              </>
            }
            align="center"
          />
          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map(({ icon: Icon, title, body }, index) => (
              <Reveal as="li" key={title} delay={index * 0.07}>
                <div className="card-warm card-warm-hover group h-full p-6">
                  <span className="grid size-14 place-items-center rounded-2xl bg-flame text-ink-950 shadow-warm transition duration-500 ease-spring group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Menu showcase */}
      <section
        aria-labelledby="menu-power-title"
        className="bg-ink-900 bg-dots py-20 text-cream-50 sm:py-24"
      >
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              id="menu-power-title"
              tone="light"
              eyebrow="A menu that sells"
              title={`${menuItems.length} dishes, eight kitchens, one hero`}
              description="Soya chaap is the star — supported by a full North Indian, Indo-Chinese and snacks line-up that brings customers back for lunch, dinner and late-night cravings."
            />
            <Button to="/menu" variant="primary-on-dark" className="mt-8">
              Explore the full menu
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.map((category, index) => (
              <Reveal as="li" key={category.id} delay={(index % 4) * 0.05}>
                <Link
                  to={`/menu#${category.id}`}
                  className="group relative block overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 ease-spring hover:-translate-y-1 hover:ring-yellow-400"
                >
                  <img
                    src={category.image}
                    alt=""
                    width={280}
                    height={280}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-3">
                    <span className="block font-display text-base leading-tight font-extrabold">
                      {category.name}
                    </span>
                    <span className="text-xs font-bold text-yellow-300">
                      {countFor(category.id)} dishes
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Founder vision */}
      <section aria-label="Founder’s vision" className="py-20 sm:py-24">
        <Container size="prose" className="text-center">
          <Quote className="mx-auto size-12 text-orange-500" aria-hidden="true" />
          <blockquote className="mt-6 font-display text-3xl leading-tight font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Our vision is not simply to build more outlets, but to build a brand that people
            remember, trust, and <span className="text-flame">proudly choose.</span>
          </blockquote>
          <p className="mt-6 font-bold text-ink-700">
            {SITE.founder} · <span className="font-medium text-ink-600">Founder</span>
          </p>
          <div className="mt-12">
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-ink-600 uppercase">
              Already live in
            </p>
            <div className="flex justify-center">
              <StatesList />
            </div>
          </div>
        </Container>
      </section>

      {/* Social proof: customer reviews and video reels */}
      <ReviewsSection />

      {/* Process */}
      <section aria-labelledby="process-title" className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="process-title"
            eyebrow="How it works"
            title="Three simple steps to start"
            align="center"
          />
          <ol className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-8 right-[16%] left-[16%] hidden h-1 rounded-full bg-flame md:block"
            />
            {STEPS.map(({ icon: Icon, title, body }, index) => (
              <Reveal as="li" key={title} delay={index * 0.1} className="relative text-center">
                <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-flame text-ink-950 shadow-warm-lg ring-8 ring-cream-50">
                  <Icon className="size-7" aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-ink-900 text-xs font-bold text-cream-50">
                    {index + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-600">{body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Enquiry */}
      <section
        id="enquiry"
        aria-labelledby="enquiry-title"
        className="relative scroll-mt-24 overflow-hidden bg-ink-900 bg-dots py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute -top-40 -left-40 size-[30rem] rounded-full bg-flame opacity-30 blur-3xl"
        />
        <Container className="relative grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="text-cream-50">
            <SectionHeading
              id="enquiry-title"
              tone="light"
              eyebrow="Franchise enquiry"
              title={
                <>
                  Start the <span className="text-flame">conversation</span>
                </>
              }
              description="Tell us a little about yourself and where you’d like to open. It takes under a minute."
            />
            <ul className="mt-10 space-y-4">
              <li>
                <a
                  href={telUrl()}
                  className="group flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/10 hover:ring-yellow-400/60"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-flame text-ink-950 transition duration-300 ease-spring group-hover:scale-110">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold tracking-wider text-cream-200/60 uppercase">
                      Call the franchise team
                    </span>
                    <span className="block font-display text-xl font-bold">
                      {CONTACT.phoneDisplay}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
            <p className="mt-8 mb-3 text-xs font-bold tracking-[0.2em] text-cream-200/60 uppercase">
              Or reach us on
            </p>
            <SocialButtons />
          </div>
          <div className="rounded-[2rem] bg-white p-5 shadow-glow xs:p-6 sm:p-10">
            <FranchiseEnquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
