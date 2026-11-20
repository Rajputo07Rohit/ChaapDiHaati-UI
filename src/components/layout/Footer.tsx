import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SocialButtons } from '@/components/common/SocialButtons';
import { flagshipOutlet } from '@/data/locations';
import { orderingPlatforms } from '@/data/orderingPlatforms';
import { CONTACT, NAV_LINKS, SITE, telUrl } from '@/utils/constants';
import { BrandMark } from './BrandMark';

const heading = 'mb-4 font-display text-lg tracking-wide text-yellow-400';
const link =
  'inline-flex items-center gap-1 text-cream-200/80 transition duration-200 hover:translate-x-1 hover:text-yellow-300';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-ink-900 bg-ink-900 pb-20 text-cream-100 md:pb-0">
      {/* Call-to-action strip */}
      <div className="border-b border-white/10 bg-ink-950 text-cream-50">
        <Container className="flex flex-col items-start justify-between gap-5 py-8 sm:flex-row sm:items-center">
          <p className="font-display text-2xl leading-tight sm:text-3xl">
            Hungry yet? <span className="text-flame">Chaap is calling.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Button to="/#order" variant="primary-on-dark">
              Order online
            </Button>
            <Button to="/menu" variant="outline-light">
              See the menu
            </Button>
          </div>
        </Container>
      </div>

      <div className="bg-dots">
        <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          <div>
            <BrandMark tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-200/75">
              Authentic Delhi-style soya chaap, fired fresh in the tandoor. Born in Ranchi, now
              across {SITE.stats.states} states.
            </p>
            <p className="mt-4 font-display text-lg text-orange-400">“{SITE.slogan}”</p>
            <SocialButtons className="mt-6" />
          </div>

          <div>
            <h2 className={heading}>Explore</h2>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Order online</h2>
            <ul className="space-y-3 text-sm">
              {orderingPlatforms.map((platform) => (
                <li key={platform.id}>
                  <a href={platform.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {platform.name}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Visit & contact</h2>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={flagshipOutlet.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${link} items-start gap-3`}
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-orange-400" aria-hidden="true" />
                  <span>
                    {flagshipOutlet.addressLines.join(', ')}, {flagshipOutlet.city}{' '}
                    {flagshipOutlet.postalCode}
                  </span>
                </a>
              </li>
              <li>
                <a href={telUrl()} className={`${link} gap-3`}>
                  <Phone className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`${link} gap-3 break-all`}>
                  <Mail className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </Container>

        <div className="border-t-2 border-white/10">
          <Container className="flex flex-col gap-3 py-6 text-xs text-cream-200/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {SITE.name}™. All rights reserved.
            </p>
            <ul className="flex gap-6">
              <li>
                <Link to="/privacy-policy" className="hover:text-yellow-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-yellow-300">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </Container>
        </div>
      </div>
    </footer>
  );
}
