import type { CategoryId, MenuCategory } from '@/types/menu';

export const categories: MenuCategory[] = [
  {
    id: 'tandoor',
    name: 'Tandoor',
    tagline: 'Fire-kissed and marinated, seared for a smoky crust and juicy centre.',
    image: '/images/categories/tandoor.webp',
    imageAlt: 'Smoky tandoori soya chaap on a stoneware plate',
  },
  {
    id: 'main-course',
    name: 'Main Course',
    tagline: 'Rich, velvety gravies with spices slow-cooked to perfection.',
    image: '/images/categories/main-course.webp',
    imageAlt: 'Soya chaap in a rich North Indian gravy',
  },
  {
    id: 'rolls',
    name: 'Rolls',
    tagline: 'Classic flavours wrapped in warm flatbread and layered with chutneys.',
    image: '/images/categories/rolls.webp',
    imageAlt: 'Delhi-style soya chaap roll',
  },
  {
    id: 'breads',
    name: 'Breads',
    tagline: 'Soft, pillowy and delightfully crisp — made for every drop of gravy.',
    image: '/images/categories/breads.webp',
    imageAlt: 'Fresh tandoori naan, rumali roti and laccha paratha',
  },
  {
    id: 'rice-biryani',
    name: 'Rice & Biryani',
    tagline: 'Fragrant long-grain basmati layered with chaap and whole spices.',
    image: '/images/categories/rice-biryani.webp',
    imageAlt: 'Soya chaap biryani',
  },
  {
    id: 'chinese',
    name: 'Chinese',
    tagline: 'Indo-Chinese favourites — noodles, chillies and Manchurian.',
    image: '/images/categories/chinese.webp',
    imageAlt: 'Indo-Chinese chilli paneer and noodles',
  },
  {
    id: 'fried',
    name: 'Fried',
    tagline: 'Crunchy, golden snacks for sharing (or not).',
    image: '/images/categories/fried.webp',
    imageAlt: 'Crispy fried snacks and fries',
  },
  {
    id: 'momos',
    name: "Momo's",
    tagline: 'Tandoori, steamed, fried and kurkure momos.',
    image: '/images/categories/momos.webp',
    imageAlt: 'Steamed momos with spicy red chutney',
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  CategoryId,
  MenuCategory
>;
