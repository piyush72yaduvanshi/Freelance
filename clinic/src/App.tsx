import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppointmentModalProvider } from './context/AppointmentModalContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { AboutPage } from './pages/AboutPage';
import { PatientGuidePage } from './pages/PatientGuidePage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppointmentModalProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/patient-guide" element={<PatientGuidePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AppointmentModalProvider>
    </BrowserRouter>
  );
};

export default App;
