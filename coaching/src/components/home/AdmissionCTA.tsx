import React from 'react';
import { useModal } from '../../context/ModalContext';
import { Sparkles, ArrowRight, Flame, PhoneCall, CheckCircle2 } from 'lucide-react';
import { ACADEMY_CONFIG } from '../../config/academy.config';
import { getWhatsAppLink } from '../../utils/cta';

export const AdmissionCTA: React.FC = () => {
  const { openCounsellingModal } = useModal();

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/80 border border-blue-700/40 rounded-3xl p-8 sm:p-12 md:p-16 backdrop-blur-xl shadow-2xl">
          <div className="max-w-3xl mx-auto text-center">
            
            {/* Urgency Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider mb-6">
              <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>Limited 40 Students Per Batch Only</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
              Don’t Leave Your Selection to Luck. <br />
              <span className="bg-gradient-to-r from-blue-300 via-indigo-200 to-amber-300 bg-clip-text text-transparent">
                Join Vidyarthi Edge Jhansi.
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Seats for upcoming SSC CGL 2025 and UP Police SI target batches are filling fast. Book your 2-Day Free Trial Pass today and inspect our classes before enrollment.
            </p>

            {/* Checkpoints */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-300 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 2 Days Free Demo Classes
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 200-Seat AC Library Pass
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zero Interest Installment Plan
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => openCounsellingModal("Upcoming Fresh Target Batch")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 fill-slate-950" />
                <span>Book 2-Day Free Demo Class</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={getWhatsAppLink("Hello Vidyarthi Edge Academy, I want to inquire about upcoming batch schedule for Jhansi campus.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <p className="mt-6 text-[11px] text-slate-400">
              📍 Elite Chauraha Main Flagship Campus & Sadar Bazar Branch, Jhansi | Helpdesk: {ACADEMY_CONFIG.contact.phoneDisplay}
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};
