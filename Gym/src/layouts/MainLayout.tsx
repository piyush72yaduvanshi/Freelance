import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { DemoBadge } from '../components/common/DemoBadge';
import { MobileStickyCTA } from '../components/common/MobileStickyCTA';
import { TrialModal } from '../components/common/TrialModal';
import { useScrollToTop } from '../hooks/useScrollToTop';

export const MainLayout: React.FC = () => {
  useScrollToTop();
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string>('Weight Training & Heavy Iron');

  const handleOpenTrial = (programName?: string) => {
    if (programName) {
      setSelectedProgram(programName);
    }
    setIsTrialModalOpen(true);
  };

  const handleCloseTrial = () => {
    setIsTrialModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-iron-950 text-slate-100 selection:bg-gold-500 selection:text-black">

      <DemoBadge />

      <Navbar onOpenTrialModal={() => handleOpenTrial()} />

      <main className="flex-grow">
        <Outlet context={{ onOpenTrialModal: handleOpenTrial }} />
      </main>

      <Footer onOpenTrialModal={() => handleOpenTrial()} />

      <MobileStickyCTA onOpenTrialModal={() => handleOpenTrial()} />

      <TrialModal
        isOpen={isTrialModalOpen}
        onClose={handleCloseTrial}
        defaultProgram={selectedProgram}
      />
    </div>
  );
};
