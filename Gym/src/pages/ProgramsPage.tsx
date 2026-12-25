import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Flame, Activity, Clock, UserCheck, Target, CheckCircle2 } from 'lucide-react';
import { PROGRAMS_DATA } from '../data/programs.data';
import { SectionHeading } from '../components/common/SectionHeading';
import { BMICalculator } from '../components/programs/BMICalculator';
import { ClassSchedule } from '../components/programs/ClassSchedule';

export const ProgramsPage: React.FC = () => {
  const { onOpenTrialModal } = useOutletContext<{ onOpenTrialModal: (programName?: string) => void }>();

  return (
    <div className="py-12 lg:py-16 space-y-16">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Training Disciplines"
          title="Engineered For"
          highlightedWord="Maximum Performance"
          subtitle="Whether your mission is raw power, single-digit body fat, explosive agility, or aesthetic hypertrophy — our programs are periodized to deliver undeniable physical results."
        />
      </div>

      {/* Programs List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {PROGRAMS_DATA.map((program, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={program.id}
              id={program.slug}
              className="scroll-mt-24 rounded-3xl bg-iron-900/60 border border-iron-800 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden relative"
            >
              {/* Background ambient glow */}
              <div
                className={`absolute top-0 ${
                  isEven ? 'right-0' : 'left-0'
                } w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none`}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Image Column */}
                <div
                  className={`lg:col-span-5 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative rounded-2xl overflow-hidden border border-iron-750 shadow-2xl group">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 bg-iron-950/90 border border-gold-500/40 px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-widest text-gold-400">
                      {program.tag}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 bg-iron-950/80 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <UserCheck className="w-4 h-4 text-gold-400" />
                        <span>Coach: <strong className="text-white">{program.trainerName}</strong></span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{program.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-7 space-y-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                        Discipline 0{index + 1}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300">
                        <Activity className="w-3.5 h-3.5 text-crimson-500" />
                        Intensity: <strong className="text-white">{program.intensity}</strong>
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white tracking-wide">
                      {program.title}
                    </h3>
                    <p className="text-sm font-semibold text-gold-400">
                      {program.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {program.fullDescription}
                  </p>

                  {/* Bulleted Benefits */}
                  <div className="space-y-2 pt-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-gold-400" />
                      Key Program Benefits
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {program.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Target Muscles */}
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Target Focus:
                    </span>
                    {program.targetMuscles.map((muscle, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-2.5 py-1 rounded-md bg-iron-950 border border-iron-800 text-[11px] font-semibold text-slate-300"
                      >
                        {muscle}
                      </span>
                    ))}
                  </div>

                  {/* Schedule */}
                  <div className="bg-iron-950/80 p-3 rounded-xl border border-iron-800/80 text-xs text-slate-300 flex items-start gap-2">
                    <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-semibold">Batch Timings:</strong>
                      <span>{program.scheduleSummary}</span>
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="pt-2">
                    <button
                      onClick={() => onOpenTrialModal(program.title)}
                      className="py-3 px-6 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-xs sm:text-sm shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
                    >
                      <Flame className="w-4 h-4 text-black" />
                      <span>Book Free Trial For This Program</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Class Schedule */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <ClassSchedule />
      </div>

      {/* Interactive BMI Calculator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <BMICalculator onBookTrial={onOpenTrialModal} />
      </div>
    </div>
  );
};
