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

      <Hero onOpenTrialModal={() => onOpenTrialModal()} />

      <QuickProgramsSection onOpenTrialModal={onOpenTrialModal} />

      <WhyChooseUs />

      <TransformationsPreview />

      <MotivationCTA onOpenTrialModal={() => onOpenTrialModal()} />
    </div>
  );
};
