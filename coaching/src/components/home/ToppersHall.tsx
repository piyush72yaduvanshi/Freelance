import React from 'react';
import { Link } from 'react-router-dom';
import { TOPPERS_DATA } from '../../data/results';
import { ResultCard } from '../results/ResultCard';
import { SectionHeading } from '../common/SectionHeading';
import { ArrowRight, Trophy } from 'lucide-react';

export const ToppersHall: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 mesh-gradient opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Hall of Fame & Top Ranks"
          title="Real Students. Real Selections. Right from Jhansi."
          subtitle="From Income Tax Inspectors to Sub-Inspectors and Bank Probationary Officers — our classroom students make Bundelkhand proud every single exam cycle."
          dark={true}
        />

        {/* Top 3 Featured Toppers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TOPPERS_DATA.slice(0, 6).map((topper) => (
            <ResultCard key={topper.id} topper={topper} />
          ))}
        </div>

        {/* Action Bar linking to full Results page */}
        <div className="mt-12 text-center">
          <Link
            to="/results"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all group"
          >
            <Trophy className="w-4 h-4 fill-slate-950" />
            <span>Explore All 4,850+ Selections & Exam-Wise Results</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};
