import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  MapPin, 
  Flame, 
  Zap,
  Star
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';

export const HeroSection: React.FC = () => {
  const { openCounsellingModal } = useModal();

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-10 sm:pt-14 pb-16 lg:pb-24">
      {/* Background Glows & Architectural Grids */}
      <div className="absolute inset-0 mesh-gradient opacity-90 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Floating Highlight Pill */}
        <div className="flex items-center justify-center lg:justify-start mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-lg text-xs font-semibold backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-amber-400 font-bold">#1 Coaching in Jhansi</span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-200">SSC • Banking • UP Police • Defence</span>
          </div>
        </div>

        {/* Hero Grid: Main Pitch & Interactive Live Ranker Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Subtitle & CTAs (7 Cols) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-[1.15]">
              Your Preparation <br className="hidden sm:inline" />
              Deserves a <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">Better Strategy.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Stop wandering between random videos and unstructured study. Join Jhansi’s most disciplined coaching institute with daily 1-hour speed tests, ex-ranker faculty, and a dedicated 200-seat AC study library.
            </p>

            {/* Core Trust Checkpoints */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 font-medium">
              <div className="flex items-center justify-center lg:justify-start gap-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Daily TCS Pattern Mocks</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>200-Seat AC Library</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Ex-Officer Faculty</span>
              </div>
            </div>

            {/* High-Converting Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/courses"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-primary hover:bg-blue-600 text-white font-bold text-sm shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                onClick={() => openCounsellingModal()}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 hover:text-amber-200 border border-amber-500/40 font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Book Free Counselling</span>
              </button>
            </div>

            {/* Local Jhansi Location Cue */}
            <div className="mt-6 flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Offline Classrooms at <strong>Elite Chauraha</strong> & <strong>Sadar Bazar</strong>, Jhansi</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Card with Recent AIR Ranker & Quick Live Batch Box (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="bg-gradient-to-b from-slate-900/90 to-slate-950/90 rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              
              {/* Highlight Badge */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Hall of Fame 2024</span>
                </div>
                <span className="text-[11px] font-extrabold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
                  Verified Selections
                </span>
              </div>

              {/* Topper Spotlight */}
              <div className="flex items-center gap-4 bg-slate-900 p-3.5 rounded-xl border border-slate-800 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                  alt="Aman Sharma - SSC CGL AIR 42"
                  className="w-14 h-14 rounded-xl object-cover border-2 border-amber-400/80 shadow-md"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-extrabold text-white text-sm">Aman Sharma</h4>
                    <span className="text-[10px] font-bold bg-amber-400 text-slate-950 px-1.5 rounded">AIR 42</span>
                  </div>
                  <p className="text-xs text-brand-sky font-semibold mt-0.5">Income Tax Inspector (SSC CGL 2024)</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Score: 338/390 • Civil Lines, Jhansi</p>
                </div>
              </div>

              {/* Live Batch Card */}
              <div className="bg-blue-950/40 rounded-xl p-3.5 border border-blue-800/40 mb-4">
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="text-amber-300 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-amber-300" /> Target Batch Next Week
                  </span>
                  <span className="text-emerald-400 text-[11px]">Only 7 Seats Left</span>
                </div>
                <p className="text-xs font-extrabold text-white">SSC CGL 2025 Tier I + Tier II Master Batch</p>
                <p className="text-[11px] text-slate-300 mt-1">Morning 07:30 AM to 11:30 AM • Elite Campus</p>
              </div>

              {/* Quick Batch CTA */}
              <button
                onClick={() => openCounsellingModal("SSC CGL 2025 Tier I + II Target Batch")}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 fill-slate-950" />
                Reserve Free 2-Day Trial Seat
              </button>

              {/* Student Trust Quote */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.9 / 5 Rated</span>
                </div>
                <span>Over 1,200 Active Daily Students in Jhansi</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
