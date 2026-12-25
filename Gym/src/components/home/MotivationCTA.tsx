import React from 'react';
import { Flame, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

interface MotivationCTAProps {
  onOpenTrialModal: () => void;
}

export const MotivationCTA: React.FC<MotivationCTAProps> = ({ onOpenTrialModal }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-iron-950 to-iron-900 border-t border-iron-800 relative overflow-hidden">
      {/* Background Graphic elements */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-crimson-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-[11px] font-extrabold uppercase tracking-widest text-gold-400">
          <Flame className="w-3.5 h-3.5" />
          <span>Zero Excuses • Pure Transformation</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-tight leading-none">
          Ready to Build Your <br />
          <span className="bg-gradient-to-r from-gold-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            Strongest Self?
          </span>
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Book your 100% Free 1-Day Trial Workout Session. Experience the floor, consult with our master coaches, and see why Jhansi trains at Iron District.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenTrialModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-sm sm:text-base shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2.5"
          >
            <Flame className="w-5 h-5 text-black" />
            <span>Claim 1-Day Free Trial Pass</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            No hidden charges or credit card needed
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-crimson-500" />
            Civil Lines, Elite Crossing, Jhansi
          </span>
        </div>
      </div>
    </section>
  );
};
