import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DemoBadge } from '../components/common/DemoBadge';
import { EmergencyBanner } from '../components/common/EmergencyBanner';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { WhatsAppFloat } from '../components/common/WhatsAppFloat';
import { AppointmentModal } from '../components/booking/AppointmentModal';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();

  // Automatically scroll to top on page navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFD] text-slate-800">
      <DemoBadge />
      <EmergencyBanner />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <AppointmentModal />
    </div>
  );
};
