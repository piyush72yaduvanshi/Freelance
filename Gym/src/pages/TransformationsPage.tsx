import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Quote, Flame, Star, Trophy } from 'lucide-react';
import { TRANSFORMATIONS_DATA } from '../data/transformations.data';
import { TESTIMONIALS_DATA } from '../data/testimonials.data';
import { SectionHeading } from '../components/common/SectionHeading';

export const TransformationsPage: React.FC = () => {
  const { onOpenTrialModal } = useOutletContext<{ onOpenTrialModal: (programName?: string) => void }>();

  return (
    <div className="py-12 lg:py-16 space-y-24">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Real Member Journeys"
          title="Unstoppable"
          highlightedWord="Transformations"
          subtitle="No photoshop, no extreme starvation, no unsustainable gimmicks. Just honest science, progressive overload, and relentless consistency from Jhansi locals."
        />
      </div>

      {/* Transformations Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {TRANSFORMATIONS_DATA.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={item.id}
              className="rounded-3xl bg-iron-900/60 border border-iron-800 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Imagery */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-2xl overflow-hidden border border-iron-750 shadow-2xl group">
                    <img
                      src={item.afterImage}
                      alt={`${item.name} Transformation Result`}
                      className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 bg-iron-950/90 border border-gold-500/40 px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-widest text-gold-400">
                      {item.duration}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 bg-iron-950/90 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center">
                      <span className="text-xs font-extrabold text-green-400 uppercase tracking-wider block">
                        Result: {item.bodyFatLost}
                      </span>
                      <span className="text-[11px] text-slate-300">
                        {item.startWeight} down to {item.endWeight}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Case Details */}
                <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                        Case Study 0{index + 1}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-xs text-slate-400">{item.occupation}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white tracking-wide mt-1">
                      {item.name} <span className="text-lg font-medium text-slate-400 font-sans">({item.age} yrs)</span>
                    </h3>
                  </div>

                  {/* Metrics Bar */}
                  <div className="grid grid-cols-3 gap-3 bg-iron-950/80 p-4 rounded-xl border border-iron-800 text-center">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Starting → Ending</span>
                      <span className="text-sm sm:text-base font-black text-white">{item.startWeight} → {item.endWeight}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Fat Lost</span>
                      <span className="text-sm sm:text-base font-black text-green-400">{item.bodyFatLost}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Muscle / Mobility</span>
                      <span className="text-sm sm:text-base font-black text-gold-400">{item.muscleGained || 'Restored'}</span>
                    </div>
                  </div>

                  {/* Story */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">The Journey & Challenge:</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.story}
                    </p>
                  </div>

                  {/* Quote */}
                  <div className="relative bg-iron-950/60 p-4 rounded-xl border-l-4 border-gold-500">
                    <Quote className="w-5 h-5 text-gold-500/40 absolute top-2 right-2" />
                    <p className="text-xs sm:text-sm text-slate-200 italic">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Coach & Program */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 border-t border-iron-850">
                    <div>
                      <span>Program: </span>
                      <strong className="text-white font-medium">{item.programTaken}</strong>
                    </div>
                    <div>
                      <span>Coach: </span>
                      <strong className="text-gold-400 font-medium">{item.trainerName}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Testimonials Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeading
          badge="Verified Members"
          title="What Jhansi Is"
          highlightedWord="Saying"
          subtitle="Real reviews from local doctors, engineers, students, and athletes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((test) => (
            <div
              key={test.id}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-iron-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gold-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-green-400 bg-green-950/80 px-2 py-0.5 rounded border border-green-800 font-semibold">
                    {test.highlightMetric}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-iron-850 flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border border-gold-500/40"
                />
                <div>
                  <h4 className="font-display text-base font-bold text-white uppercase">
                    {test.name}
                  </h4>
                  <p className="text-xs text-slate-400">{test.role}</p>
                  <p className="text-[10px] text-slate-500">{test.verifiedMemberSince}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Start Transformation CTA */}
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-gold-500/30 text-center space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center mx-auto text-gold-400">
            <Trophy className="w-6 h-6" />
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
            You Are 12 Weeks Away From A New You
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Stop waiting for next Monday. Book your free workout session and let our head coaches analyze your posture, body composition, and goals today.
          </p>
          <button
            onClick={() => onOpenTrialModal()}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-sm shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:brightness-110 active:scale-95 transition-all inline-flex items-center gap-2"
          >
            <Flame className="w-4 h-4 text-black" />
            <span>Claim Your Free Trial Pass</span>
          </button>
        </div>
      </div>
    </div>
  );
};
