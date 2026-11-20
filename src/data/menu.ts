import type { BaseIngredient, CategoryId, FeaturedDish, MenuItem, MenuSection } from '@/types/menu';

/**
 * The complete menu, transcribed from desichaapdihatti.com (26 Oct 2026).
 * Prices are intentionally omitted: they were not published on the site and
 * vary by outlet and delivery platform.
 */

interface SectionSource {
  title: string;
  /** Base ingredient for every item in the section unless detected per item. */
  base?: BaseIngredient;
  items: string[];
}

const source: Record<CategoryId, SectionSource[]> = {
  tandoor: [
    {
      title: 'Soya Tandoori',
      base: 'soya-chaap',
      items: [
        'Malai Chaap',
        'Punjabi Chaap',
        'Achari Chaap',
        'Afghani Chaap',
        'Chatpata Chaap',
        'Garlic Chaap',
        'Lemon Chaap',
        'Mint Pudina Chaap',
        'Black Pepper Chaap',
        'Hari Mirch Chaap',
        'Tikhi Titli Chaap',
        'Makhmali Chaap',
        'Peri Peri Chaap',
        'Veg Chicken Tikka Chaap',
        'Veg Lemon Chicken Tikka Chaap',
        'Veg Tandoori Leg Piece',
        'Masala Stuffed Leg Piece',
        'Desi Chaap Di Hatti Platter',
      ],
    },
    {
      title: 'Paneer Tikka',
      base: 'paneer',
      items: [
        'Paneer Tikka (Dry)',
        'Malai Paneer Tikka',
        'Hariyali Paneer Tikka',
        'Garlic Paneer Tikka',
        'Afghani Paneer Tikka',
        'Achari Paneer Tikka',
        'Lemon Paneer Tikka',
        'Peri Peri Paneer Tikka',
      ],
    },
    {
      title: 'Mushroom Tandoori',
      base: 'mushroom',
      items: [
        'Mushroom Tikka',
        'Malai Mushroom Tikka',
        'Hariyali Mushroom Tikka',
        'Garlic Mushroom Tikka',
        'Afghani Mushroom Tikka',
        'Achari Mushroom Tikka',
        'Peri Peri Mushroom Tikka',
      ],
    },
  ],
  'main-course': [
    {
      title: 'Soya Chaap Gravy',
      base: 'soya-chaap',
      items: [
        'Veg Butter Chicken',
        'Afghani Gravy',
        'Veg Mutton Gravy',
        'Veg Rara Meat',
        'Veg Rogan Josh',
        'Veg Tawa Chaap',
        'Veg Keema Kaleji',
        'Veg Handi Chicken',
        'Veg Punjabi Chaap',
        'Veg Black Mutton',
      ],
    },
    {
      title: 'Paneer Gravy',
      base: 'paneer',
      items: [
        'Shahi Paneer',
        'Rara Paneer',
        'Kadhai Paneer',
        'Paneer Bhurji',
        'Paneer Lababdar',
        'Paneer Do Pyaza',
        'Handi Paneer',
        'Paneer Butter Masala',
        'Paneer Tikka Masala',
        'Paneer Angara',
        'Matar Paneer',
      ],
    },
    {
      title: 'Mushroom Gravy',
      base: 'mushroom',
      items: ['Mushroom Do Pyaza', 'Mushroom Masala', 'Kadhai Mushroom'],
    },
    {
      title: 'Indian Gravy',
      base: 'veg',
      items: ['Mix Veg', 'Kaju Curry', 'Kaju Masala', 'Veg Korma'],
    },
    {
      title: 'Dals',
      base: 'veg',
      items: ['Dal Makhani', 'Dal Fry', 'Jeera Dal', 'Yellow Dal Tadka'],
    },
  ],
  rolls: [
    {
      title: 'Soya Chaap Rolls',
      base: 'soya-chaap',
      items: [
        'Malai Chaap Roll',
        'Punjabi Chaap Roll',
        'Achari Chaap Roll',
        'Afghani Chaap Roll',
        'Chatpata Chaap Roll',
        'Garlic Chaap Roll',
        'Lemon Chaap Roll',
        'Mint Pudina Chaap Roll',
        'Black Pepper Chaap Roll',
        'Hari Mirch Chaap Roll',
        'Tikhi Titli Chaap Roll',
        'Makhmali Chaap Roll',
        'Peri Peri Chaap Roll',
        'Veg Chicken Tikka Chaap Roll',
        'Veg Lemon Chicken Tikka Chaap Roll',
      ],
    },
    {
      title: 'Paneer Tikka Rolls',
      base: 'paneer',
      items: [
        'Paneer Tikka Roll',
        'Malai Paneer Tikka Roll',
        'Hariyali Paneer Tikka Roll',
        'Garlic Paneer Tikka Roll',
        'Afghani Paneer Tikka Roll',
        'Achari Paneer Tikka Roll',
        'Lemon Paneer Tikka Roll',
        'Peri Peri Paneer Tikka Roll',
      ],
    },
  ],
  breads: [
    {
      title: 'Roti',
      items: [
        'Rumali Roti',
        'Butter Rumali Roti',
        'Tandoori Roti',
        'Tandoori Butter Roti',
        'Missi Roti',
        'Green Chilli Roti',
      ],
    },
    {
      title: 'Paratha',
      items: ['Laccha Paratha', 'Onion Paratha', 'Paneer Paratha', 'Gobhi Paratha', 'Aloo Paratha'],
    },
    {
      title: 'Naan',
      items: [
        'Plain Naan',
        'Butter Naan',
        'Garlic Naan',
        'Aloo Naan',
        'Paneer Naan',
        'Folding Naan',
        'Chilli Naan',
        'Pudina Naan',
        'Cheese Naan',
        'Laccha Naan',
      ],
    },
    {
      title: 'Kulcha',
      items: ['Plain Kulcha', 'Butter Kulcha', 'Onion Kulcha', 'Masala Kulcha', 'Paneer Kulcha'],
    },
  ],
  'rice-biryani': [
    {
      title: 'Rice',
      items: [
        'Plain Rice',
        'Jeera Rice',
        'Masala Rice',
        'Matar Rice',
        'Veg Fried Rice',
        'Paneer Fried Rice',
      ],
    },
    {
      title: 'Biryani',
      items: ['Soya Chaap Biryani', 'Paneer Biryani', 'Veg Mix Biryani'],
    },
  ],
  chinese: [
    {
      title: 'Noodles',
      items: [
        'Veg Chowmein',
        'Soya Chaap Chowmein',
        'Paneer Chowmein',
        'Mushroom Chowmein',
        'Schezwan Noodles',
        'Chilli Garlic Noodles',
        'Hakka Noodles',
      ],
    },
    {
      title: 'Chillies & Manchurian',
      items: [
        'Paneer Chilli',
        'Mushroom Chilli',
        'Chilli Gobhi',
        'Chilli Potato',
        'Honey Chilli Potato',
        'Soya Chilli',
        'Cheese Chilli',
        'Chaap Chilli',
        'Baby Corn Chilli',
        'Paneer 65',
        'Veg Manchurian',
        'Paneer Manchurian',
      ],
    },
    {
      title: 'Spring Rolls',
      items: ['Veg Spring Roll', 'Noodles Spring Roll'],
    },
  ],
  fried: [
    {
      title: 'Fried Snacks',
      items: [
        'KFC Chaap',
        'KFC Wings',
        'Baby Doll',
        'Roller Coaster',
        'Paneer Fingers',
        'Stuffed Mushroom',
        'French Fries',
        'Peri Peri French Fries',
      ],
    },
  ],
  momos: [
    {
      title: 'Tandoori Momos',
      items: [
        'Veg Tandoori Momo',
        'Veg Malai Momo',
        'Veg Afghani Momo',
        'Veg Achari Momo',
        'Veg Peri Peri Momo',
        'Paneer Tandoori Momo',
        'Paneer Malai Momo',
        'Paneer Afghani Momo',
        'Paneer Achari Momo',
        'Paneer Peri Peri Momo',
      ],
    },
    {
      title: 'Steam Momos',
      items: ['Veg Steam Momos', 'Paneer Steam Momos'],
    },
    {
      title: 'Fried Momos',
      items: [
        'Veg Fried Momo',
        'Veg Fried Peri Peri Momo',
        'Veg Kurkure Momo',
        'Veg Kurkure Peri Peri Momo',
        'Paneer Fried Momo',
        'Paneer Fried Peri Peri Momo',
        'Paneer Kurkure Momo',
        'Paneer Kurkure Peri Peri Momo',
      ],
    },
  ],
};

/** Dishes customers name explicitly in the Google reviews shown on the site. */
const GUEST_FAVOURITES = new Set(['Veg Mutton Gravy', 'Garlic Naan']);

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function detectBase(name: string): BaseIngredient {
  const n = name.toLowerCase();
  if (n.includes('paneer')) return 'paneer';
  if (n.includes('mushroom')) return 'mushroom';
  if (n.includes('chaap') || n.includes('soya')) return 'soya-chaap';
  return 'veg';
}

export const menuSections: MenuSection[] = (Object.keys(source) as CategoryId[]).flatMap(
  (categoryId) =>
    source[categoryId].map((section) => {
      const sectionId = `${categoryId}--${slugify(section.title)}`;
      return {
        id: sectionId,
        categoryId,
        title: section.title,
        items: section.items.map<MenuItem>((name) => ({
          id: `${sectionId}--${slugify(name)}`,
          name,
          categoryId,
          sectionId,
          base: section.base ?? detectBase(name),
          isGuestFavourite: GUEST_FAVOURITES.has(name) || undefined,
        })),
      };
    }),
);

export const menuItems: MenuItem[] = menuSections.flatMap((section) => section.items);

/** Homepage signatures — each photo is the restaurant's own image for that dish type. */
export const featuredDishes: FeaturedDish[] = [
  {
    categoryId: 'tandoor',
    title: 'Tandoori Soya Chaap',
    description:
      'Our signature: soya chaap in more than a dozen house marinades — Malai, Afghani, Achari, Peri Peri — charred in the tandoor.',
    image: '/images/food/tandoori-chaap.webp',
    imageAlt: 'Charred tandoori soya chaap with onions and coriander',
  },
  {
    categoryId: 'main-course',
    title: 'Veg Mutton Gravy',
    description:
      'Soya chaap slow-cooked in a deep, spiced gravy — a guest favourite with garlic naan.',
    image: '/images/food/chaap-gravy.webp',
    imageAlt: 'Soya chaap in rich gravy',
  },
  {
    categoryId: 'rolls',
    title: 'Soya Chaap Roll',
    description:
      'Soft, well-cooked chaap rolled fresh with chutneys — the dish our regulars come back for.',
    image: '/images/food/chaap-roll.webp',
    imageAlt: 'Soya chaap roll wrapped in flatbread',
  },
  {
    categoryId: 'rice-biryani',
    title: 'Soya Chaap Biryani',
    description: 'Long-grain basmati layered with chaap, whole spices and saffron.',
    image: '/images/food/biryani.webp',
    imageAlt: 'Soya chaap biryani',
  },
];
