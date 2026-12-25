import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Activity } from 'lucide-react';
import { PROGRAMS_DATA } from '../../data/programs.data';
import { SectionHeading } from '../common/SectionHeading';

interface QuickProgramsSectionProps {
  onOpenTrialModal: (programName?: string) => void;
}

export const QuickProgramsSection: React.FC<QuickProgramsSectionProps> = ({ onOpenTrialModal }) => {
  return (
    <section className="py-20 bg-iron-900/60 border-y border-iron-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="Targeted Disciplines"
            title="Elite Training"
            highlightedWord="Programs"
            subtitle="Engineered for raw strength, metabolic conditioning, and aesthetic hypertrophy. Pick your battlefield."
            align="left"
          />

          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors shrink-0 group"
          >
            <span>Explore All 6 Disciplines</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 6 Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS_DATA.map((program) => (
            <div
              key={program.id}
              className="group relative rounded-2xl overflow-hidden bg-iron-950 border border-iron-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* Image Container with overlay */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-iron-950/50 to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 left-3 bg-iron-950/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-widest text-gold-400">
                  {program.tag}
                </div>

                <div className="absolute top-3 right-3 bg-iron-900/90 border border-iron-750 px-2 py-0.5 rounded text-[10px] font-bold text-slate-300 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-crimson-500" />
                  <span>{program.intensity}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-gold-400 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-xs text-gold-400 font-semibold uppercase tracking-wider">
                    {program.tagline}
                  </p>
                  <p className="text-sm text-slate-400 line-clamp-3">
                    {program.description}
                  </p>
                </div>

                {/* Highlights */}
                <div className="pt-3 border-t border-iron-850 flex items-center justify-between text-xs text-slate-400">
                  <span>Coach: <strong className="text-white font-medium">{program.trainerName}</strong></span>
                  <span className="text-slate-500">{program.duration}</span>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => onOpenTrialModal(program.title)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-1.5 shadow-md hover:brightness-110 active:scale-95 transition-all"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Free Trial Session</span>
                  </button>

                  <Link
                    to={`/programs#${program.slug}`}
                    className="p-2.5 rounded-xl bg-iron-900 border border-iron-800 text-slate-300 hover:text-white hover:border-iron-700 transition-colors"
                    title="View Details"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
