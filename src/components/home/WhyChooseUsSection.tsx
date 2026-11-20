import type { LucideIcon } from 'lucide-react';
import { Flame, HandHeart, IndianRupee, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';

const PILLARS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Flame,
    title: 'Authentic Delhi flavours',
    body: 'Signature recipes inspired by Delhi’s street-food heritage, fired fresh in the tandoor.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality first',
    body: 'Hygienic preparation and fresh ingredients in every dish — no shortcuts.',
  },
  {
    icon: IndianRupee,
    title: 'Fair, honest prices',
    body: 'Great quantity and consistent taste at a price you can afford, every visit.',
  },
  {
    icon: HandHeart,
    title: 'Built on your trust',
    body: 'From Morabadi to 40+ outlets in 7+ states — grown entirely on customer love.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section aria-labelledby="why-title" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="why-title"
          eyebrow="Why Desi Chaap Di Hatti"
          title="Four promises on every plate"
          align="center"
        />
        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, body }, index) => (
            <Reveal as="li" key={title} delay={index * 0.07}>
              <div className="card-warm card-warm-hover group h-full p-6">
                <span className="grid size-14 place-items-center rounded-2xl bg-flame text-ink-950 shadow-warm transition duration-500 ease-spring group-hover:scale-110 group-hover:rotate-12">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
