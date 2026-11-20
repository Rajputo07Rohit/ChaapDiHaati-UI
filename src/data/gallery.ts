export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** The restaurant's own food photography. */
export const galleryImages: GalleryImage[] = [
  { src: '/images/food/tandoori-chaap.webp', alt: 'Tandoori soya chaap', width: 1000, height: 807 },
  {
    src: '/images/food/momos.webp',
    alt: 'Steamed momos with red chutney',
    width: 900,
    height: 1350,
  },
  { src: '/images/food/chaap-gravy.webp', alt: 'Soya chaap gravy', width: 993, height: 923 },
  {
    src: '/images/gallery/chaap-tikka-naan.webp',
    alt: 'Chaap tikka masala with naan',
    width: 1000,
    height: 853,
  },
  { src: '/images/food/chaap-roll.webp', alt: 'Soya chaap roll', width: 898, height: 866 },
  { src: '/images/food/biryani.webp', alt: 'Soya chaap biryani', width: 873, height: 862 },
  { src: '/images/food/breads.webp', alt: 'Assorted Indian breads', width: 895, height: 876 },
  { src: '/images/food/chinese.webp', alt: 'Indo-Chinese chilli dishes', width: 903, height: 896 },
  { src: '/images/food/fried.webp', alt: 'Crispy fried snacks', width: 899, height: 885 },
];
