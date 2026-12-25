import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  MessageCircle,
  Award
} from 'lucide-react';
import { getWhatsAppLink } from '../../utils/cta';
import { useModal } from '../../context/ModalContext';

export const Footer: React.FC = () => {
  const { openCounsellingModal } = useModal();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top CTA Banner inside Footer */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-blue-800/50 rounded-2xl p-6 sm:p-10 mb-14 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-brand-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400/20 text-amber-300 border border-amber-400/30 uppercase tracking-wider mb-2">
                ⚡ Admissions Open for 2025-26 Batches
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white mt-1">
                Start Your Government Exam Preparation Today
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                Attend 2 days of free demo classes at our Elite Chauraha or Sadar Bazar campus in Jhansi. Experience top faculty and disciplined study library.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                onClick={() => openCounsellingModal()}
                className="px-6 py-3.5 rounded-xl bg-brand-primary hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-brand-primary/30 transition-all transform hover:-translate-y-0.5"
              >
                Book 2-Day Free Demo
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* 4 Column Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">
          
          {/* Col 1: Brand Info */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black font-display text-white tracking-tight">
                VIDYARTHI <span className="text-brand-sky">EDGE</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
              Premier institute in Jhansi for SSC CGL, Banking (PO/Clerk), Railway (NTPC/ALP), UP Police SI/Constable, and Defence exams. Dedicated to disciplined mentoring and consistent top selections since 2012.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>4,850+ Selections from Bundelkhand Region</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-brand-primary pl-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <Link to="/courses" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  All Exam Batches & Schedules
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  Hall of Fame & Selections (AIR 42)
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  Expert Faculty Profiles
                </Link>
              </li>
              <li>
                <Link to="/study-material" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  Free Study Material & Mock Tests
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  About Our 200-Seat AC Library
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  Campus Locations & Admission Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Courses */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-amber-500 pl-2.5">
              Target Exam Batches
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  • SSC CGL (Tier I + II) Target Batch
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  • UP Police Sub-Inspector (SI) & Constable
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  • Banking PO & Clerk (SBI / IBPS Master)
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  • Railway RRB NTPC / ALP / Technician
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  • Defence (NDA / CDS / AFCAT Officers)
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  • 1-Year Super Foundation Batch
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Campus Locations in Jhansi */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-emerald-500 pl-2.5">
              Jhansi Campuses
            </h4>
            <div className="space-y-4 text-xs text-slate-400">
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  Elite Crossing Main Campus
                </p>
                <p className="mt-1 text-slate-400">Plot 14-B, Near Elite Chauraha, Civil Lines, Jhansi (UP)</p>
                <p className="mt-1 text-slate-500 text-[11px] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> 7:00 AM - 8:30 PM (Daily)
                </p>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-sky" />
                  Sadar Bazar Branch
                </p>
                <p className="mt-1 text-slate-400">2nd Floor, Grand Plaza, Sadar Bazar Main Road, Jhansi</p>
                <p className="mt-1 text-slate-500 text-[11px] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> 8:00 AM - 7:30 PM (Mon-Sat)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <p>© {new Date().getFullYear()} Vidyarthi Edge Academy, Jhansi. All Rights Reserved.</p>
          </div>
          <div className="text-center md:text-right text-[11px] text-slate-400">
            <span className="inline-block bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-amber-300 font-semibold mr-2">
              Portfolio Demo Website
            </span>
            Designed for local business demonstration purposes in Jhansi, UP.
          </div>
        </div>

      </div>
    </footer>
  );
};
