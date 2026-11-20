import { flagshipOutlet } from '@/data/locations';
import { CONTACT, SITE, SOCIAL } from '@/utils/constants';
import { absoluteUrl } from '@/utils/seo';

/** schema.org Restaurant data for the flagship outlet (rendered once, on the home page). */
export function StructuredData() {
  const outlet = flagshipOutlet;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl('/images/branding/icon-512.png'),
    image: absoluteUrl('/images/branding/og-image.jpg'),
    telephone: CONTACT.phone,
    email: CONTACT.email,
    servesCuisine: ['North Indian', 'Soya Chaap', 'Indo-Chinese'],
    priceRange: '₹₹',
    hasMenu: absoluteUrl('/menu'),
    founder: { '@type': 'Person', name: SITE.founder },
    address: {
      '@type': 'PostalAddress',
      streetAddress: outlet.addressLines.join(', '),
      addressLocality: outlet.city,
      addressRegion: outlet.regionCode,
      postalCode: outlet.postalCode,
      addressCountry: outlet.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: outlet.coordinates.lat,
      longitude: outlet.coordinates.lng,
    },
    hasMap: outlet.mapUrl,
    sameAs: [SOCIAL.instagramUrl],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output of static data; escape "<" to keep it inert inside <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
