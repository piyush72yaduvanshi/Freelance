import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Dumbbell, Flame, ChevronRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business.config';
import { getPhoneUrl } from '../../utils/cta';

interface NavbarProps {
  onOpenTrialModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTrialModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
    { name: 'Membership', path: '/membership' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Transformations', path: '/transformations' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-iron-950/95 backdrop-blur-md border-b border-iron-800/80 shadow-2xl py-3'
          : 'bg-iron-950/80 backdrop-blur-sm border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-iron-800 to-iron-900 border border-gold-500/50 flex items-center justify-center shadow-lg group-hover:border-gold-400 group-hover:shadow-gold-500/20 transition-all">
              <Dumbbell className="w-5 h-5 text-gold-400 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white uppercase group-hover:text-gold-400 transition-colors">
                  IRON DISTRICT
                </span>
                <span className="bg-crimson-600/20 text-crimson-500 border border-crimson-600/40 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest">
                  Jhansi
                </span>
              </div>
              <p className="text-[10px] uppercase font-semibold tracking-widest text-slate-400 -mt-1 hidden sm:block">
                Fitness & Strength Club
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-sm font-medium transition-all duration-200 rounded-lg relative ${
                    isActive
                      ? 'text-gold-400 bg-iron-900/80 shadow-inner'
                      : 'text-slate-300 hover:text-white hover:bg-iron-900/40'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gold-400 rounded-full shadow-glow-gold" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getPhoneUrl()}
              className="p-2.5 rounded-lg bg-iron-900 border border-iron-800 text-slate-300 hover:text-gold-400 hover:border-gold-500/40 transition-all flex items-center gap-2 text-xs font-semibold"
              title="Call Reception"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span className="hidden xl:inline">{BUSINESS_CONFIG.contact.phoneFormatted}</span>
            </a>

            <button
              onClick={onOpenTrialModal}
              className="relative group overflow-hidden rounded-lg bg-gradient-to-r from-gold-500 to-amber-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition-all hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] active:scale-95 flex items-center gap-1.5"
            >
              <Flame className="w-4 h-4 text-black group-hover:scale-110 transition-transform" />
              <span>Book Free Trial</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenTrialModal}
              className="sm:hidden px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider bg-gold-500 text-black rounded-lg"
            >
              Free Pass
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-iron-900 border border-iron-800 text-slate-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[61px] bg-iron-950/98 border-b border-iron-800 backdrop-blur-xl shadow-2xl transition-all duration-300 z-50">
          <div className="px-4 pt-3 pb-6 space-y-1 max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-gold-500/20 to-transparent text-gold-400 border-l-4 border-gold-500'
                      : 'text-slate-300 hover:bg-iron-900 hover:text-white'
                  }`
                }
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </NavLink>
            ))}

            <div className="pt-4 border-t border-iron-850 space-y-2.5">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenTrialModal();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-black font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <Flame className="w-5 h-5 text-black" />
                <span>Claim Free 1-Day Trial Pass</span>
              </button>

              <a
                href={getPhoneUrl()}
                className="w-full py-3 px-4 rounded-xl bg-iron-900 border border-iron-800 text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call {BUSINESS_CONFIG.contact.phoneFormatted}</span>
              </a>
            </div>

            <div className="pt-3 text-center">
              <p className="text-xs text-slate-400">
                Timings: {BUSINESS_CONFIG.hours.weekdays}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {BUSINESS_CONFIG.address.fullFormatted}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
