import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from '@/assets/icons/BrandIcons';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { PageHero } from '@/components/common/PageHero';
import { MapEmbed } from '@/components/locations/MapEmbed';
import { OutletCard } from '@/components/locations/OutletCard';
import { SocialButtons } from '@/components/common/SocialButtons';
import { Seo } from '@/components/seo/Seo';
import { flagshipOutlet } from '@/data/locations';
import { CONTACT, SOCIAL, telUrl } from '@/utils/constants';

interface Channel {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  cta: string;
  external?: boolean;
}

const CHANNELS: Channel[] = [
  {
    icon: <Phone className="size-6" aria-hidden="true" />,
    label: 'Phone',
    value: CONTACT.phoneDisplay,
    href: telUrl(),
    cta: 'Call now',
  },
  {
    icon: <WhatsAppIcon size={24} />,
    label: 'WhatsApp',
    value: CONTACT.phoneDisplay,
    href: CONTACT.whatsappLink,
    cta: 'Message on WhatsApp',
    external: true,
  },
  {
    icon: <Mail className="size-6" aria-hidden="true" />,
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    cta: 'Send an email',
  },
  {
    icon: <InstagramIcon size={24} />,
    label: 'Instagram',
    value: `@${SOCIAL.instagramHandle}`,
    href: SOCIAL.instagramUrl,
    cta: 'Open Instagram',
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Call +91 62071 21035, WhatsApp us, email info@desichaapdihatti.com or visit us near the Football Stadium, Morabadi, Ranchi."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="We’d love to hear from you"
        description="Questions, feedback or franchise enquiries — reach us however suits you."
      />

      <section aria-label="Contact options" className="py-20 sm:py-24">
        <Container>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="card-warm card-warm-hover group flex h-full flex-col p-6"
                >
                  <span className="grid size-14 place-items-center rounded-2xl bg-flame text-ink-950 shadow-warm transition duration-500 ease-spring group-hover:scale-110 group-hover:rotate-6">
                    {channel.icon}
                  </span>
                  <span className="mt-5 text-xs font-bold tracking-[0.2em] text-ink-600 uppercase">
                    {channel.label}
                  </span>
                  <span className="mt-1 text-lg font-bold break-all text-ink-900">
                    {channel.value}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-bold text-orange-700">
                    {channel.cta}
                    <ArrowUpRight
                      className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-card bg-ink-900 p-6 text-cream-50 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-2xl">Follow the sizzle</h2>
              <p className="mt-1 text-cream-200/75">
                New outlets, specials and behind-the-scenes from our kitchen.
              </p>
            </div>
            <SocialButtons variant="full" />
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-card bg-yellow-400 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-2xl">Interested in a franchise?</h2>
              <p className="mt-1 text-ink-800">
                Send a quick enquiry and our team will contact you soon.
              </p>
            </div>
            <Button to="/franchise#enquiry" variant="dark">
              Franchise enquiry
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="visit-title" className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <h2 id="visit-title" className="text-3xl sm:text-4xl">
            Visit us
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <OutletCard outlet={flagshipOutlet} />
            <MapEmbed outlet={flagshipOutlet} />
          </div>
        </Container>
      </section>
    </>
  );
}
