import React, { useEffect } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { StatsCounter } from '../components/home/StatsCounter';
import { FeaturedCourses } from '../components/home/FeaturedCourses';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { ToppersHall } from '../components/home/ToppersHall';
import { FacultyHighlight } from '../components/home/FacultyHighlight';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { FAQSection } from '../components/home/FAQSection';
import { AdmissionCTA } from '../components/home/AdmissionCTA';

export const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = "Vidyarthi Edge Academy | Premier Coaching for SSC, Banking, UP Police, Railway & Defence in Jhansi";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <HeroSection />
      <StatsCounter />
      <FeaturedCourses />
      <WhyChooseUs />
      <ToppersHall />
      <FacultyHighlight />
      <TestimonialsSection />
      <FAQSection />
      <AdmissionCTA />
    </div>
  );
};
