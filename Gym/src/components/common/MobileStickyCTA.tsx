import React from 'react';
import { Phone, MessageSquare, Flame } from 'lucide-react';
import { getPhoneUrl, getWhatsAppUrl } from '../../utils/cta';

interface MobileStickyCTAProps {
  onOpenTrialModal: () => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ onOpenTrialModal }) => {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-iron-950/95 backdrop-blur-lg border-t border-iron-800 p-2.5 shadow-[0_-10px_25px_rgba(0,0,0,0.8)]">
      <div className="max-w-md mx-auto grid grid-cols-12 gap-2 items-center">
        {/* Call Icon Button */}
        <a
          href={getPhoneUrl()}
          className="col-span-2 flex flex-col items-center justify-center p-2 rounded-xl bg-iron-900 border border-iron-800 text-slate-300 hover:text-gold-400 active:scale-95 transition-all text-[10px] font-semibold"
          aria-label="Call Reception"
        >
          <Phone className="w-4 h-4 text-gold-400 mb-0.5" />
          <span>Call</span>
        </a>

        {/* WhatsApp Icon Button */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-2 flex flex-col items-center justify-center p-2 rounded-xl bg-iron-900 border border-iron-800 text-slate-300 hover:text-green-400 active:scale-95 transition-all text-[10px] font-semibold"
          aria-label="WhatsApp Us"
        >
          <MessageSquare className="w-4 h-4 text-green-400 mb-0.5" />
          <span>Chat</span>
        </a>

        {/* Primary Trial Booking Button */}
        <button
          onClick={onOpenTrialModal}
          className="col-span-8 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-xs shadow-[0_0_20px_rgba(245,158,11,0.35)] active:scale-98 transition-all"
        >
          <Flame className="w-4 h-4 text-black animate-pulse" />
          <span>Book Free Trial Pass</span>
        </button>
      </div>
    </div>
  );
};
