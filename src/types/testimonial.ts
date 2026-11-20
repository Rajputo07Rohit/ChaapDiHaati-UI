export interface Testimonial {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  source: 'Google';
  avatar?: string;
}
