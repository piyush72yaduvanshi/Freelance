import React, { useEffect } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { TrustBar } from '../components/home/TrustBar';
import { FeaturedServices } from '../components/home/FeaturedServices';
import { BridalBanner } from '../components/home/BridalBanner';
import { BeforeAfterSlider } from '../components/home/BeforeAfterSlider';
import { PackagesPreview } from '../components/home/PackagesPreview';
import { StylistSpotlight } from '../components/home/StylistSpotlight';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { LocationHoursSection } from '../components/home/LocationHoursSection';

export const HomePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "NOIRÉ STUDIO | Luxury Unisex Salon Jhansi | Your Style. Refined.";
  }, []);

  return (
    <div className="relative">

      <HeroSection />

      <TrustBar />

      <FeaturedServices />

      <BeforeAfterSlider />

      <BridalBanner />

      <PackagesPreview />

      <StylistSpotlight />

      <TestimonialsSection />

      <LocationHoursSection />
    </div>
  );
};
