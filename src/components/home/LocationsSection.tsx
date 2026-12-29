import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { DubaiLaunchCard } from '@/components/locations/DubaiLaunchCard';
import { OutletCard } from '@/components/locations/OutletCard';
import { StatesList } from '@/components/locations/StatesList';
import { flagshipOutlet } from '@/data/locations';

export function LocationsSection() {
  return (
    <section
      aria-labelledby="locations-title"
      className="bg-ink-900 bg-dots py-20 text-cream-50 sm:py-24"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            id="locations-title"
            tone="light"
            eyebrow="Find us"
            title="Visit the hatti where it all began"
            description="Our flagship sits right by the football stadium in Morabadi. Franchise outlets now serve guests across India — and now in Dubai too."
          />
          <div className="mt-8">
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-cream-200/60 uppercase">
              We are live in
            </p>
            <StatesList tone="dark" />
          </div>
          <Link
            to="/locations"
            className="mt-8 inline-flex items-center gap-1.5 font-bold text-yellow-300 underline-offset-4 hover:underline"
          >
            All location details
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <OutletCard outlet={flagshipOutlet} tone="dark" />
        <DubaiLaunchCard className="lg:col-span-2" />
      </Container>
    </section>
  );
}
