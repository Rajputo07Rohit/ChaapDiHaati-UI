import type { Outlet } from '@/types/location';
import { CONTACT, GOOGLE } from '@/utils/constants';

const MORABADI = { lat: 23.393202, lng: 85.3274568 };

/** Outlets with a verified address. Only the flagship is listed on the original site. */
export const outlets: Outlet[] = [
  {
    id: 'morabadi-ranchi',
    name: 'Morabadi, Ranchi',
    label: 'Main Branch',
    addressLines: ['Near Football Stadium', 'Beside Dhanbad Motors NXT, Morabadi'],
    locality: 'Morabadi',
    city: 'Ranchi',
    region: 'Jharkhand',
    regionCode: 'JH',
    postalCode: '834008',
    country: 'IN',
    phone: CONTACT.phone,
    mapUrl: GOOGLE.mapsUrl,
    embedUrl: `https://www.google.com/maps?q=${MORABADI.lat},${MORABADI.lng}&z=16&output=embed`,
    coordinates: MORABADI,
  },
];

export const flagshipOutlet = outlets[0];

/**
 * First international outlet. No verified street address yet, so guests are
 * pointed to WhatsApp for directions — add the address here once confirmed.
 */
export const dubaiLaunch = {
  city: 'Dubai',
  country: 'UAE',
  label: 'Dubai, UAE',
  anchor: 'dubai',
} as const;

/** States where franchise outlets are live, as published by the brand. */
export const liveStates = [
  'Jharkhand',
  'Bihar',
  'Chhattisgarh',
  'Uttar Pradesh',
  'Delhi-NCR',
  'Maharashtra',
  'West Bengal',
] as const;

/** Options for the franchise enquiry form. */
export const indianStatesAndUts = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const;
