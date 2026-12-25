import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { FloatingCTAs } from '../components/common/FloatingCTAs';
import { CounsellingModal } from '../components/common/CounsellingModal';
import { CourseDetailModal } from '../components/courses/CourseDetailModal';
import { ToastContainer } from '../components/common/ToastContainer';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-brand-primary selection:text-white">
      <Navbar />
      <main className="flex-1 pb-16 sm:pb-0">
        <Outlet />
      </main>
      <Footer />
      <FloatingCTAs />
      <CounsellingModal />
      <CourseDetailModal />
      <ToastContainer />
    </div>
  );
};
