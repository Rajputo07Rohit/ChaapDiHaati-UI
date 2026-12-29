import type { Testimonial } from '@/types/testimonial';

/** Public Google reviews, quoted as excerpted on the original site. */
export const testimonials: Testimonial[] = [
  {
    id: 'rupal-kumari',
    author: 'Rupal Kumari',
    rating: 5,
    quote:
      'I’ve been eating the soya chaap roll from this place almost every alternate day because it’s just that good! The flavours are perfect, the chaap is soft and well-cooked, and the roll is always fresh. Consistent taste, great quantity…',
    source: 'Google',
    avatar: '/images/gallery/reviewer-rupal.webp',
    highlight: 'The flavours are perfect, the chaap is soft and well-cooked',
  },
  {
    id: 'manisha-sinha',
    author: 'Manisha Sinha',
    rating: 5,
    quote:
      'Best chaap I tried in Ranchi, especially the veg mutton gravy, and the garlic naan is super delicious… Best place in Ranchi for vegetarians… keep the taste same please, Chaap Di Hatti walo 🤤',
    source: 'Google',
    highlight: 'Best chaap I tried in Ranchi',
  },
  {
    id: 'deepankar-singh',
    author: 'Deepankar Singh',
    rating: 4,
    quote: 'Good Delhi-style chaap varieties available here.',
    source: 'Google',
    avatar: '/images/gallery/reviewer-deepankar.webp',
    highlight: 'Good Delhi-style chaap varieties available here',
  },
];
