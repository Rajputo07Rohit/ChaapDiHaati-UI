export interface Outlet {
  id: string;
  name: string;
  label: string;
  addressLines: string[];
  locality: string;
  city: string;
  region: string;
  regionCode: string;
  postalCode: string;
  country: string;
  phone: string;
  mapUrl: string;
  embedUrl: string;
  coordinates: { lat: number; lng: number };
}

export interface OrderingPlatform {
  id: 'zomato' | 'swiggy' | 'toing';
  name: string;
  description: string;
  url: string;
}
