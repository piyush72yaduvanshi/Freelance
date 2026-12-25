import React from 'react';
import { MessageSquare, Phone, Calendar, Sparkles } from 'lucide-react';
import { getWhatsAppLink, getPhoneLink } from '../../utils/ctaUtils';
import { useBookingModal } from '../../context/BookingContext';

export const WhatsAppFloating: React.FC = () => {
  const { openBooking } = useBookingModal();

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <aside aria-label="Quick contact" className="hidden sm:block fixed bottom-6 right-6 z-40">
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white shadow-2xl shadow-emerald-950/60 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-emerald-300/30"
          aria-label="Chat with Noiré Concierge on WhatsApp"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-gold-400 border-2 border-noir-950 animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-gold-400 border-2 border-noir-950" />
          <MessageSquare className="w-6 h-6" />

          {/* Hover Tooltip */}
          <span className="absolute right-16 px-3.5 py-1.5 rounded bg-noir-900 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl">
            Chat with Salon Concierge
          </span>
        </a>
      </aside>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <nav aria-label="Mobile quick actions" className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-noir-950/95 backdrop-blur-lg border-t border-gold-500/30 px-3 py-2 shadow-2xl">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={getPhoneLink()}
            className="flex flex-col items-center justify-center py-2 px-1 rounded bg-noir-850 border border-noir-750 text-ivory-200 active:bg-noir-800 transition-colors"
          >
            <Phone className="w-4 h-4 text-gold-400 mb-0.5" />
            <span className="text-[10px] font-semibold uppercase tracking-wider">Call Now</span>
          </a>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-2 px-1 rounded bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 active:bg-emerald-900/50 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400 mb-0.5" />
            <span className="text-[10px] font-semibold uppercase tracking-wider">WhatsApp</span>
          </a>

          <button
            onClick={() => openBooking()}
            className="flex flex-col items-center justify-center py-2 px-1 rounded bg-gradient-to-r from-gold-400 to-gold-500 text-noir-950 font-bold active:opacity-90 transition-opacity shadow-md"
          >
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <Sparkles className="w-2.5 h-2.5" />
            </div>
            <span className="text-[10px] uppercase tracking-wider">Book Now</span>
          </button>
        </div>
      </nav>
    </>
  );
};
