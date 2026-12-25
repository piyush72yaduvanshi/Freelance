import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { 
  Zap, 
  BookOpen, 
  Library, 
  HelpCircle, 
  Monitor, 
  FileText, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';

export const WhyChooseUs: React.FC = () => {
  const { openCounsellingModal } = useModal();

  const pillars = [
    {
      icon: Zap,
      title: "Daily 1-Hour Timed Speed Test",
      description: "Concepts mean nothing without speed. Every single day, students solve a timed 50-question sectional speed test with immediate negative-marking analysis.",
      color: "text-amber-500",
      bg: "bg-amber-500/10"
    },
    {
      icon: Library,
      title: "200-Seat AC Study Library",
      description: "Dedicated pin-drop silence library in Elite Chauraha campus with ergonomic seating, individual power ports, and high-speed Wi-Fi open 7:00 AM to 8:30 PM.",
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      icon: HelpCircle,
      title: "Daily 1-on-1 Doubt Desk",
      description: "Never carry doubts home. Full-time subject mentors sit at the doubt counter daily so you can get individual line-by-line solutions before leaving campus.",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10"
    },
    {
      icon: Monitor,
      title: "Computer Based Test (CBT) Lab",
      description: "Experience exact TCS and IBPS screen layout with timer countdown, palette navigation, and instant percentiles before your actual examination.",
      color: "text-indigo-500",
      bg: "bg-indigo-500/10"
    },
    {
      icon: FileText,
      title: "100% Bilingual Class Notes & PYQs",
      description: "Complete printed module booklets with verified step-by-step solutions, 120 Grammar Rules, and 5,000+ TCS Pattern question banks in Hindi & English.",
      color: "text-rose-500",
      bg: "bg-rose-500/10"
    },
    {
      icon: BookOpen,
      title: "Small Batches (Max 40-45 Students)",
      description: "Strictly limited classroom strength ensures our teachers know every student by name, monitor attendance, and personally track performance metrics.",
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="The Vidyarthi Edge Difference"
          title="Why 4,850+ Bundelkhand Aspirants Chose Our Classroom Framework"
          subtitle="We don't just teach theory; we build high-speed exam-clearing machines through discipline, timed drills, and relentless doubt solving."
        />

        {/* 6-Grid Feature Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200/80 hover:border-brand-primary/40 hover:bg-blue-50/20 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl ${pillar.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${pillar.color}`} />
                </div>
                <h3 className="text-lg font-extrabold font-display text-slate-900 group-hover:text-brand-primary transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner callout */}
        <div className="mt-12 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-extrabold font-display text-white">
                Want to Experience Our Teaching Methodology in Person?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Join 2 days of free demo classes with our current ongoing batch in Elite Chauraha, Jhansi.
              </p>
            </div>
          </div>
          <button
            onClick={() => openCounsellingModal("2-Day Free Demo Classroom Experience")}
            className="shrink-0 px-6 py-3 rounded-xl bg-brand-primary hover:bg-blue-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
          >
            <span>Book Free Demo Seat</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
