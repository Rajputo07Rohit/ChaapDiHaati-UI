import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { PageHero } from '@/components/common/PageHero';
import { SectionHeading } from '@/components/common/SectionHeading';
import { OrderingSection } from '@/components/home/OrderingSection';
import { DubaiLaunchCard } from '@/components/locations/DubaiLaunchCard';
import { MapEmbed } from '@/components/locations/MapEmbed';
import { OutletCard } from '@/components/locations/OutletCard';
import { StatesList } from '@/components/locations/StatesList';
import { Seo } from '@/components/seo/Seo';
import { flagshipOutlet, liveStates } from '@/data/locations';
import { SITE } from '@/utils/constants';

export default function LocationsPage() {
  return (
    <>
      <Seo
        title="Locations — Morabadi, Ranchi, Across India & Dubai"
        description="Visit Desi Chaap Di Hatti's main branch near the Football Stadium, Morabadi, Ranchi. Franchise outlets are live across Jharkhand, Bihar, Chhattisgarh, UP, Delhi-NCR, Maharashtra and West Bengal — and now open in Dubai, UAE."
        path="/locations"
      />
      <PageHero
        eyebrow="Locations"
        title="Find your nearest hatti"
        description={`Start where it all began in Morabadi, Ranchi — or visit one of our ${SITE.stats.outlets} franchise outlets across ${liveStates.length} states.`}
        image={{ src: '/images/food/tandoori-chaap.webp', alt: '' }}
      />

      <section aria-labelledby="flagship-title" className="py-20 sm:py-24">
        <Container>
          <h2 id="flagship-title" className="sr-only">
            Main branch
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <OutletCard outlet={flagshipOutlet} />
            <MapEmbed outlet={flagshipOutlet} />
          </div>
          <DubaiLaunchCard withAnchor className="mt-10" />
        </Container>
      </section>

      <section aria-labelledby="states-title" className="bg-cream-50 py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            id="states-title"
            eyebrow="We are live in"
            title={`${liveStates.length} states and counting`}
            description="Franchise outlets are open across these states. For the outlet closest to you, call us or check your delivery app — and if there isn’t one yet, you could open it."
          />
          <div className="space-y-8">
            <StatesList />
            <Button to="/franchise" variant="dark">
              Open an outlet in your city
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      <div className="pt-20 sm:pt-24">
        <OrderingSection />
      </div>
    </>
  );
}
