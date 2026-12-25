import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Shield, Users, Award, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business.config';

interface HeroProps {
  onOpenTrialModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrialModal }) => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-iron-950 pt-8 pb-16">
      {/* Background Image with Dark Vignette & Color Grading */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
          alt="Iron District Fitness Gym Floor"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter brightness-90 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-iron-950/85 to-iron-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-iron-950 via-iron-950/70 to-transparent" />
      </div>

      {/* Atmospheric Glow Highlights */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-crimson-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl space-y-6">
          {/* Sub-badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-iron-900/90 border border-gold-500/40 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-gold-400 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
            <span>{BUSINESS_CONFIG.tagline}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">Civil Lines, Jhansi</span>
          </div>

          {/* Main Power Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase text-white tracking-tight leading-[0.95]">
            Stronger <br />
            <span className="bg-gradient-to-r from-gold-400 via-amber-300 to-amber-500 bg-clip-text text-transparent drop-shadow-lg">
              Starts Here.
            </span>
          </h1>

          {/* Value Proposition Description */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
            {BUSINESS_CONFIG.shortDescription} Stop settling for ordinary fitness centers. Experience calibrated Olympic iron, certified master coaches, and proven transformation systems.
          </p>

          {/* Key Value Bullets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Olympic Barbell Racks & 60kg Dumbbells</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
              <span>InBody 570 Scans & Custom Diet Plans</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
              <span>2,000 sq.ft Indoor Functional Turf</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Hydro Steam & Separate Biometric Lockers</span>
            </div>
          </div>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button
              onClick={onOpenTrialModal}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-sm sm:text-base shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2.5 group"
            >
              <Flame className="w-5 h-5 text-black group-hover:scale-110 transition-transform" />
              <span>Start Your Journey</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </button>

            <Link
              to="/membership"
              className="px-8 py-4 rounded-xl bg-iron-900/90 border border-iron-750 hover:border-gold-500/40 text-white font-bold uppercase tracking-wider text-sm sm:text-base hover:bg-iron-850 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <span>View Memberships</span>
            </Link>
          </div>
        </div>

        {/* Powerful Statistics Bar */}
        <div className="mt-14 pt-8 border-t border-iron-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="glass-card p-4 sm:p-5 rounded-2xl border-white/5 space-y-1">
            <div className="flex items-center gap-2 text-gold-400">
              <Users className="w-5 h-5" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Members</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-black text-white">
              {BUSINESS_CONFIG.stats.activeMembers}
            </div>
            <p className="text-xs text-slate-400">Active lifters & athletes in Jhansi</p>
          </div>

          <div className="glass-card p-4 sm:p-5 rounded-2xl border-white/5 space-y-1">
            <div className="flex items-center gap-2 text-gold-400">
              <Shield className="w-5 h-5" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Trainers</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-black text-white">
              {BUSINESS_CONFIG.stats.certifiedCoaches}
            </div>
            <p className="text-xs text-slate-400">CSCS, ACE, ISSA & K11 certified</p>
          </div>

          <div className="glass-card p-4 sm:p-5 rounded-2xl border-white/5 space-y-1">
            <div className="flex items-center gap-2 text-gold-400">
              <Calendar className="w-5 h-5" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Experience</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-black text-white">
              {BUSINESS_CONFIG.stats.yearsOfExcellence}
            </div>
            <p className="text-xs text-slate-400">Years building discipline in UP</p>
          </div>

          <div className="glass-card p-4 sm:p-5 rounded-2xl border-white/5 space-y-1">
            <div className="flex items-center gap-2 text-crimson-500">
              <Award className="w-5 h-5" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Transformations</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-black text-white">
              {BUSINESS_CONFIG.stats.successfulTransformations}
            </div>
            <p className="text-xs text-slate-400">Documented real client results</p>
          </div>
        </div>
      </div>
    </section>
  );
};
