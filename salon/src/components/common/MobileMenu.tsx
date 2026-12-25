import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Phone, MessageSquare, MapPin, Clock, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/businessConfig';
import { useBookingModal } from '../../context/BookingContext';
import { getPhoneLink, getWhatsAppLink } from '../../utils/ctaUtils';
import { Button } from './Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { name: string; path: string }[];
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, links }) => {
  const { openBooking } = useBookingModal();
  const location = useLocation();

  useEffect(() => {
    onClose();
  }, [location.pathname]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-noir-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-noir-900 border-l border-gold-500/30 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto z-10">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-noir-800">
            <div className="flex items-center gap-2">
              <span className="text-gold-400 text-lg">✦</span>
              <span className="font-display text-lg font-bold tracking-[0.2em] text-ivory-50">
                NOIRÉ
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-ivory-400 hover:text-gold-300 rounded-full hover:bg-noir-800"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links */}
          <nav className="py-6 space-y-1">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-2.5 text-sm uppercase tracking-wider font-medium rounded-sm transition-colors ${
                    isActive
                      ? 'text-gold-300 bg-gold-500/10 border-l-2 border-gold-400 pl-4'
                      : 'text-ivory-300 hover:text-gold-300 hover:bg-noir-850'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Contact & Quick Book */}
        <div className="pt-6 border-t border-noir-800 space-y-4">
          <Button
            variant="gold"
            fullWidth
            onClick={() => {
              onClose();
              openBooking();
            }}
            icon={<Sparkles className="w-4 h-4" />}
          >
            Book Appointment
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={getPhoneLink()}
              className="flex items-center justify-center gap-2 py-2.5 bg-noir-850 hover:bg-noir-800 text-ivory-200 border border-noir-750 text-xs font-semibold uppercase tracking-wider rounded-sm"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              Call
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider rounded-sm"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              WhatsApp
            </a>
          </div>

          <div className="space-y-1.5 text-[11px] text-ivory-400 pt-2">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-gold-400 flex-shrink-0" />
              Civil Lines, Jhansi (Near Elite Crossing)
            </p>
            <p className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-gold-400 flex-shrink-0" />
              {BUSINESS_CONFIG.hours.weekdays}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
