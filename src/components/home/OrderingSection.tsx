import { ArrowUpRight, Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/assets/icons/BrandIcons';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { orderingPlatforms } from '@/data/orderingPlatforms';
import { CONTACT, telUrl } from '@/utils/constants';

export function OrderingSection() {
  return (
    <section id="order" aria-labelledby="order-title" className="scroll-mt-24 pb-20 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-flame px-5 py-12 text-ink-950 shadow-warm-lg sm:px-10 sm:py-16 lg:px-14">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-96 rounded-full bg-yellow-200/60 blur-3xl"
          />
          <div className="relative grid grid-cols-1 gap-10">
            <div>
              <SectionHeading
                id="order-title"
                eyebrow="Order online"
                title="Hot chaap, delivered to your door"
                description="Order on your favourite app, or call and WhatsApp us directly."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={telUrl()}
                  className="inline-flex h-12 items-center gap-2 rounded-pill bg-ink-900 px-5 font-display font-bold text-cream-50 shadow-lift transition duration-300 ease-spring hover:-translate-y-0.5 hover:bg-ink-800 active:scale-95"
                >
                  <Phone className="size-4 text-yellow-300" aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-pill bg-white px-5 font-display font-bold text-ink-900 shadow-lift transition duration-300 ease-spring hover:-translate-y-0.5 active:scale-95 [&_svg]:text-[#1a9e4b]"
                >
                  <WhatsAppIcon size={18} />
                  WhatsApp us
                </a>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-5">
              {orderingPlatforms.map((platform, index) => (
                <Reveal as="li" key={platform.id} delay={index * 0.08}>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between gap-6 rounded-3xl bg-ink-900 p-6 text-cream-50 shadow-lift transition duration-500 ease-spring"
                  >
                    <div>
                      <p className="font-display text-4xl">{platform.name}</p>
                      <p className="mt-2 text-sm text-cream-200/70">{platform.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-display font-bold text-yellow-300">
                      Order on {platform.name}
                      <ArrowUpRight
                        className="size-4 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
