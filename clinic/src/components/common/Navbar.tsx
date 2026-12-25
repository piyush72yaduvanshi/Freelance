import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Calendar, Menu, X } from 'lucide-react';
import { CLINIC_CONFIG } from '../../config/clinicData';
import { getPhoneUrl } from '../../utils';
import { useAppointmentModal } from '../../context/AppointmentModalContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { openBookingModal } = useAppointmentModal();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: '/treatments' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'About Clinic', path: '/about' },
    { name: 'Patient Guide', path: '/patient-guide' },
    { name: 'Contact & Location', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <Link
            to="/"
            className="flex items-center gap-3.5 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-600 to-sky-700 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <svg className="w-7 h-7" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 8C16.5 8 12.5 13.5 12.5 20C12.5 25.5 14.5 30 16.5 35.5C17.8 39.5 19.5 41 21.8 41C23.5 41 24 39.2 24.5 36.5C25 39.2 25.5 41 27.2 41C29.5 41 31.2 39.5 32.5 35.5C34.5 30 36.5 25.5 36.5 20C36.5 13.5 32.5 8 24 8Z"
                  fill="white"
                />
                <circle cx="34" cy="12" r="3.5" fill="#38BDF8" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight leading-none">
                  CARELINE
                </span>
                <span className="text-brand-600 font-bold text-xs uppercase tracking-wider bg-brand-50 border border-brand-200 px-1.5 py-0.5 rounded">
                  Dental
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-wide mt-0.5">
                {CLINIC_CONFIG.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'text-brand-700 bg-brand-50/80 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getPhoneUrl()}
              className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-brand-700 bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors"
              title="Direct Clinic Line"
            >
              <Phone className="w-3.5 h-3.5 text-brand-600" />
              <span>{CLINIC_CONFIG.phoneDisplay}</span>
            </a>

            <button
              onClick={() => openBookingModal()}
              className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-brand-600/25 hover:shadow-lg hover:shadow-brand-600/35 active:scale-98 transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={() => openBookingModal()}
              className="px-3 py-2 bg-brand-600 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-brand-600 hover:bg-slate-100 rounded-lg focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-xl">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-brand-50 text-brand-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-brand-600'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <a
              href={getPhoneUrl()}
              className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 rounded-xl"
            >
              <Phone className="w-4 h-4 text-brand-600" />
              <span>Call Clinic: {CLINIC_CONFIG.phoneDisplay}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openBookingModal();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 bg-brand-600 text-white text-sm font-bold rounded-xl shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
