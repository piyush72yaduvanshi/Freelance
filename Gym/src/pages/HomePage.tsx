import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Hero } from '../components/home/Hero';
import { QuickProgramsSection } from '../components/home/QuickProgramsSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { TransformationsPreview } from '../components/home/TransformationsPreview';
import { MotivationCTA } from '../components/home/MotivationCTA';

export const HomePage: React.FC = () => {
  const { onOpenTrialModal } = useOutletContext<{ onOpenTrialModal: (programName?: string) => void }>();

  return (
    <div>
      {/* 1. Hero Section with Headline, Tagline, Dual CTA & Powerful Stats */}
      <Hero onOpenTrialModal={() => onOpenTrialModal()} />

      {/* 2. Core Disciplines Grid */}
      <QuickProgramsSection onOpenTrialModal={onOpenTrialModal} />

      {/* 3. The Iron District Athletic Standards */}
      <WhyChooseUs />

      {/* 4. Real Jhansi Transformations Teaser */}
      <TransformationsPreview />

      {/* 5. Bottom Motivational CTA Banner */}
      <MotivationCTA onOpenTrialModal={() => onOpenTrialModal()} />
    </div>
  );
};
