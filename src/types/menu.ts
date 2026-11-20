export type CategoryId =
  'tandoor' | 'main-course' | 'rolls' | 'breads' | 'rice-biryani' | 'chinese' | 'fried' | 'momos';

/** The main ingredient of a dish — used by the menu filters. */
export type BaseIngredient = 'soya-chaap' | 'paneer' | 'mushroom' | 'veg';

export interface MenuCategory {
  id: CategoryId;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
}

export interface MenuSection {
  id: string;
  categoryId: CategoryId;
  title: string;
  items: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: CategoryId;
  sectionId: string;
  base: BaseIngredient;
  /** Dishes customers single out in public Google reviews. */
  isGuestFavourite?: boolean;
}

export interface FeaturedDish {
  categoryId: CategoryId;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}
