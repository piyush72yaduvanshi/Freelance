import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  GraduationCap, 
  Phone, 
  Menu, 
  X, 
  Sparkles, 
  BookOpen, 
  Award, 
  Users, 
  Download, 
  Info, 
  ChevronRight,
  Flame
} from 'lucide-react';
import { ACADEMY_CONFIG } from '../../config/academy.config';
import { useModal } from '../../context/ModalContext';
import { DemoBadge } from './DemoBadge';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { openCounsellingModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses', badge: 'Batches' },
    { name: 'Results', path: '/results', badge: 'AIR 42' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Study Material', path: '/study-material', badge: 'Free' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm transition-all duration-200">
      {/* Top Demo Indicator */}
      <DemoBadge />

      {/* Urgency Notification Banner */}
      {ACADEMY_CONFIG.urgencyBanner.enabled && (
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white text-xs py-2 px-3 border-b border-blue-800/40">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="hidden sm:inline-flex items-center gap-1 bg-amber-500 text-slate-950 font-extrabold px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">
                <Flame className="w-3 h-3 fill-slate-950" /> {ACADEMY_CONFIG.urgencyBanner.badge}
              </span>
              <p className="text-[11px] sm:text-xs font-medium text-slate-200 truncate">
                {ACADEMY_CONFIG.urgencyBanner.text}
              </p>
            </div>
            <button
              onClick={() => openCounsellingModal("SSC CGL / UP SI Special Demo Batch")}
              className="shrink-0 text-[11px] sm:text-xs font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2 flex items-center gap-1 transition-colors"
            >
              {ACADEMY_CONFIG.urgencyBanner.actionLabel} <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <div className={`transition-all duration-200 ${scrolled ? 'py-2.5 bg-white/95 backdrop-blur-md shadow-md' : 'py-3.5 bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-blue-900 to-brand-primary flex items-center justify-center text-white shadow-md shadow-brand-primary/20 group-hover:scale-105 transition-transform duration-200">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-black font-display tracking-tight text-slate-900">
                  VIDYARTHI <span className="text-brand-primary">EDGE</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-brand-primary border border-blue-200">
                  JHANSI
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium tracking-wide">
                Prepare Better. Perform Better.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-brand-primary bg-blue-50/80 font-bold' 
                      : 'text-slate-700 hover:text-brand-primary hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                  {link.badge && (
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
                      link.badge === 'AIR 42' 
                        ? 'bg-amber-100 text-amber-800' 
                        : link.badge === 'Free' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-blue-100 text-brand-primary'
                    }`}>
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${ACADEMY_CONFIG.contact.phoneCall}`}
              className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-brand-primary px-3 py-2 rounded-lg border border-slate-200 hover:border-brand-primary/40 transition-colors"
              title="Call Jhansi Campus Desk"
            >
              <Phone className="w-3.5 h-3.5 text-brand-primary" />
              <span className="hidden xl:inline">{ACADEMY_CONFIG.contact.phoneDisplay}</span>
              <span className="xl:hidden">Call Desk</span>
            </a>

            <button
              onClick={() => openCounsellingModal()}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-brand-primary text-white hover:bg-blue-700 shadow-md shadow-brand-primary/20 hover:shadow-lg hover:shadow-brand-primary/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Book Free Demo</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-2 pb-6 animate-fadeIn">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-brand-primary font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {link.name === 'Home' && <GraduationCap className="w-4 h-4 text-slate-400" />}
                    {link.name === 'Courses' && <BookOpen className="w-4 h-4 text-slate-400" />}
                    {link.name === 'Results' && <Award className="w-4 h-4 text-slate-400" />}
                    {link.name === 'Faculty' && <Users className="w-4 h-4 text-slate-400" />}
                    {link.name === 'Study Material' && <Download className="w-4 h-4 text-slate-400" />}
                    {link.name === 'About' && <Info className="w-4 h-4 text-slate-400" />}
                    {link.name === 'Contact' && <Phone className="w-4 h-4 text-slate-400" />}
                    {link.name}
                  </span>
                  {link.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-brand-primary">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openCounsellingModal();
              }}
              className="w-full py-3 rounded-lg text-sm font-bold bg-brand-primary text-white text-center shadow-md flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Book Free Demo Class
            </button>
            <a
              href={`tel:${ACADEMY_CONFIG.contact.phoneCall}`}
              className="w-full py-2.5 rounded-lg text-sm font-bold text-slate-700 border border-slate-200 text-center flex items-center justify-center gap-2 hover:bg-slate-50"
            >
              <Phone className="w-4 h-4 text-brand-primary" />
              Call Jhansi Helpdesk ({ACADEMY_CONFIG.contact.phoneDisplay})
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
