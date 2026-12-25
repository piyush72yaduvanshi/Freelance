import React from 'react';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { ACADEMY_CONFIG } from '../../config/academy.config';
import { getWhatsAppLink } from '../../utils/cta';
import { useModal } from '../../context/ModalContext';

export const FloatingCTAs: React.FC = () => {
  const { openCounsellingModal } = useModal();

  return (
    <>
      {/* Mobile Sticky Bottom Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-2xl p-2 sm:hidden flex items-center gap-2">
        <a
          href={`tel:${ACADEMY_CONFIG.contact.phoneCall}`}
          className="flex-1 py-2.5 px-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform shadow-sm"
          aria-label="Call Jhansi Helpdesk"
        >
          <Phone className="w-4 h-4 text-emerald-400" />
          <span>Call Now</span>
        </a>

        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-2 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform shadow-sm"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 text-white" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => openCounsellingModal()}
          className="flex-1 py-2.5 px-2 rounded-xl bg-brand-primary text-white text-xs font-bold flex items-center justify-center gap-1 active:scale-95 transition-transform shadow-md shadow-brand-primary/20"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Demo Class</span>
        </button>
      </div>

      {/* Desktop Floating WhatsApp Pill Button */}
      <div className="hidden sm:block fixed bottom-6 right-6 z-40">
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white pl-4 pr-5 py-3 rounded-full shadow-2xl shadow-emerald-700/30 hover:shadow-emerald-600/50 transition-all duration-200 transform hover:-translate-y-1"
          aria-label="Chat with Admission Counselor on WhatsApp"
        >
          <div className="relative">
            <MessageCircle className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-emerald-600 animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-emerald-600" />
          </div>
          <div className="text-left leading-tight">
            <p className="text-[10px] uppercase font-bold text-emerald-100 tracking-wider">Need Guidance?</p>
            <p className="text-xs font-extrabold text-white">Chat on WhatsApp</p>
          </div>
        </a>
      </div>
    </>
  );
};
