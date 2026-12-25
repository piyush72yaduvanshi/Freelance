import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { BookingProvider } from './context/BookingContext';
import { DemoBanner } from './components/common/DemoBanner';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { WhatsAppFloating } from './components/common/WhatsAppFloating';
import { BookingModal } from './components/booking/BookingModal';
import { ToastContainer } from './components/common/Toast';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PricingPage } from './pages/PricingPage';
import { BridalPage } from './pages/BridalPage';
import { GalleryPage } from './pages/GalleryPage';
import { TeamPage } from './pages/TeamPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <ToastProvider>
      <BookingProvider>
        <div className="flex flex-col min-h-screen bg-noir-950 text-ivory-100 font-sans selection:bg-gold-500 selection:text-noir-950">
          {/* Top Demo Portfolio Indicator */}
          <DemoBanner />

          {/* Sticky Luxury Navbar */}
          <Navbar />

          {/* Page Routing */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/bridal" element={<BridalPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Editorial Footer */}
          <Footer />

          {/* Global Floating Actions & Quick Conversion Bar */}
          <WhatsAppFloating />

          {/* Universal Interactive VIP Booking Modal */}
          <BookingModal />

          {/* Toast Notification Stream */}
          <ToastContainer />
        </div>
      </BookingProvider>
    </ToastProvider>
  );
};

export default App;
