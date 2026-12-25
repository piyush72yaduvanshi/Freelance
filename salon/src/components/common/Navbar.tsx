import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, Sparkles, Clock, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/businessConfig';
import { useBookingModal } from '../../context/BookingContext';
import { getPhoneLink, getWhatsAppLink } from '../../utils/ctaUtils';
import { Button } from './Button';
import { MobileMenu } from './MobileMenu';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openBooking } = useBookingModal();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Bridal Suite', path: '/bridal' },
    { name: 'Transformations', path: '/gallery' },
    { name: 'Masters', path: '/team' },
    { name: 'Philosophy', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Utility Bar */}
      <div className="hidden lg:block bg-noir-900 border-b border-noir-800 text-[11px] text-ivory-300 py-1.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-ivory-400">
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              Civil Lines (Near Elite Crossing), Jhansi
            </span>
            <span className="flex items-center gap-1.5 text-ivory-400">
              <Clock className="w-3.5 h-3.5 text-gold-400" />
              {BUSINESS_CONFIG.hours.weekdays} • Open 7 Days
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={getPhoneLink()}
              className="flex items-center gap-1.5 hover:text-gold-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>Direct Concierge: <strong>{BUSINESS_CONFIG.phoneDisplay}</strong></span>
            </a>
            <span className="text-noir-700">|</span>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-noir-950/95 backdrop-blur-md shadow-2xl border-b border-gold-500/20 py-3.5'
            : 'bg-noir-950/80 backdrop-blur-sm border-b border-noir-850 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex flex-col group">
            <div className="flex items-center gap-2">
              <span className="text-gold-400 text-lg sm:text-xl transform group-hover:rotate-45 transition-transform duration-500">✦</span>
              <span className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-[0.22em] text-ivory-50 uppercase group-hover:text-gold-300 transition-colors">
                NOIRÉ
              </span>
              <span className="font-serif italic font-light text-sm sm:text-base text-gold-400 tracking-normal ml-1">
                Studio
              </span>
            </div>
            <span className="text-[9px] tracking-[0.35em] text-ivory-400 uppercase font-medium pl-6">
              Jhansi • Atelier
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs font-medium uppercase tracking-[0.15em] transition-all duration-200 relative py-1.5 ${
                    isActive
                      ? 'text-gold-300 font-semibold'
                      : 'text-ivory-300 hover:text-gold-300'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getPhoneLink()}
              className="p-2.5 rounded-full border border-noir-750 text-ivory-300 hover:text-gold-300 hover:border-gold-500/40 transition-colors"
              aria-label="Call salon"
              title="Call Noiré Studio"
            >
              <Phone className="w-4 h-4" />
            </a>

            <Button
              variant="gold"
              size="sm"
              onClick={() => openBooking()}
              icon={<Sparkles className="w-3.5 h-3.5" />}
            >
              Book Ritual
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={() => openBooking()}
              className="sm:hidden px-3 py-1.5 bg-gold-500 text-noir-950 text-[11px] font-bold uppercase tracking-wider rounded-sm"
            >
              Book
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 rounded-md text-ivory-200 hover:text-gold-300 hover:bg-noir-850 focus:outline-none"
              aria-label="Open mobile navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        links={navLinks}
      />
    </>
  );
};
