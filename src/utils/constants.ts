/**
 * Business details verified against the previous live site
 * (desichaapdihatti.com, reviewed 26 Oct 2026). Update here — not in JSX.
 */

const env = import.meta.env;

const DEFAULT_WHATSAPP_NUMBER = '916207121035';
const DEFAULT_MAPS_URL =
  'https://www.google.com/maps/place/DESI+CHAAP+DI+HATTI/@23.393202,85.3274568,17z/data=!4m6!3m5!1s0x39f4e18c5ec41cd1:0x4664d4737ac5e832!8m2!3d23.393202!4d85.3274568!16s%2Fg%2F11lmbfwfxb';

const whatsappNumber = (env.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');

export const SITE = {
  name: 'Desi Chaap Di Hatti',
  shortName: 'Chaap Di Hatti',
  tagline: 'Authentic taste of Delhi in Ranchi',
  slogan: 'Jithe Swaad Te Dil Dono Jeet Jaaye!',
  url: (env.VITE_SITE_URL || 'https://desichaapdihatti.com').replace(/\/$/, ''),
  founder: 'Arnava Bakshi',
  stats: { states: '7+', outlets: '40+' },
} as const;

export const CONTACT = {
  phone: '+916207121035',
  phoneDisplay: '+91 62071 21035',
  email: 'info@desichaapdihatti.com',
  whatsappNumber,
  /** Business WhatsApp short link used on the original site. */
  whatsappLink: 'https://wa.me/message/G2O5LAXTOYUTL1',
} as const;

export const SOCIAL = {
  instagramHandle: 'desi_chaap_di_hatti',
  instagramUrl: 'https://www.instagram.com/desi_chaap_di_hatti/',
  /** Official Facebook page. Leave empty to hide Facebook buttons until a verified URL is set. */
  facebookUrl: env.VITE_FACEBOOK_URL || '',
  /** Brand channel if set; otherwise the customer-review video featured on the site. */
  youtubeUrl: env.VITE_YOUTUBE_URL || 'https://www.youtube.com/watch?v=FKt5Zv5wfnA',
} as const;

export const GOOGLE = {
  mapsUrl: env.VITE_GOOGLE_MAPS_URL || DEFAULT_MAPS_URL,
  reviewsUrl:
    'https://www.google.com/maps/place/DESI+CHAAP+DI+HATTI/@23.393202,85.3274568,17z/data=!4m8!3m7!1s0x39f4e18c5ec41cd1:0x4664d4737ac5e832!8m2!3d23.393202!4d85.3274568!9m1!1b1!16s%2Fg%2F11lmbfwfxb',
  writeReviewUrl:
    'https://www.google.com/search?q=desi+chaap+di+hatti+reviews#lrd=0x39f4e18c5ec41cd1:0x4664d4737ac5e832,3',
} as const;

/** Official Google Form used for franchise enquiries before this redesign. */
export const FRANCHISE_GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdAmK0u-BHvyCXVYdoSTPkVNTUMJHjpraj3m7dOcCU5UXiz-Q/viewform';

export const API_BASE_URL = (env.VITE_API_BASE_URL || '').replace(/\/$/, '');

/** True when franchise enquiries go to a backend; otherwise they are sent via WhatsApp. */
export const isApiConfigured = () => Boolean(API_BASE_URL);

export const NAV_LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/locations', label: 'Locations' },
  { to: '/franchise', label: 'Franchise' },
  { to: '/contact', label: 'Contact' },
] as const;

export const LEGAL_LAST_UPDATED = '26 October 2026';

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telUrl(phone: string = CONTACT.phone) {
  return `tel:${phone}`;
}
