import { BestsellersSection } from '@/components/home/BestsellersSection';
import { BrandStorySection } from '@/components/home/BrandStorySection';
import { CategorySection } from '@/components/home/CategorySection';
import { DishMarquee } from '@/components/home/DishMarquee';
import { FranchiseSection } from '@/components/home/FranchiseSection';
import { GallerySection } from '@/components/home/GallerySection';
import { HeroSection } from '@/components/home/HeroSection';
import { LocationsSection } from '@/components/home/LocationsSection';
import { OrderingSection } from '@/components/home/OrderingSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { Seo } from '@/components/seo/Seo';
import { StructuredData } from '@/components/seo/StructuredData';

export default function HomePage() {
  return (
    <>
      <Seo
        title="Desi Chaap Di Hatti | Authentic Delhi-Style Soya Chaap in Ranchi"
        description="Authentic Delhi-style soya chaap in Morabadi, Ranchi — tandoori chaap, rich gravies, rolls, breads, biryani and momos. 100% vegetarian. Order on Zomato, Swiggy or Toing."
        path="/"
      />
      <StructuredData />
      <HeroSection />
      <DishMarquee />
      <CategorySection />
      <BestsellersSection />
      <BrandStorySection />
      <WhyChooseUsSection />
      <OrderingSection />
      <GallerySection />
      <ReviewsSection />
      <LocationsSection />
      <FranchiseSection />
    </>
  );
}
