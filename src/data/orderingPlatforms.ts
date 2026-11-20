import type { OrderingPlatform } from '@/types/location';

export const orderingPlatforms: OrderingPlatform[] = [
  {
    id: 'zomato',
    name: 'Zomato',
    description: 'Hot, fresh soya chaap delivered fast.',
    url: 'https://www.zomato.com/ranchi/desi-chaap-di-hatti-2-morabadi/order',
  },
  {
    id: 'swiggy',
    name: 'Swiggy',
    description: 'Convenient home delivery across Ranchi.',
    url: 'https://www.swiggy.com/city/ranchi/desi-chaap-di-hatti-tetartoli-lalpur-rest876428',
  },
  {
    id: 'toing',
    name: 'Toing',
    description: 'Same food, same taste — order on Toing.',
    url: 'https://www.toingit.com/menu/876428',
  },
];
