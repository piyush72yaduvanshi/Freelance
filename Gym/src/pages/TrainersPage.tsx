import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Award, ShieldCheck, MessageSquare, Flame, CheckCircle2, Trophy, Star } from 'lucide-react';
import { TRAINERS_DATA } from '../data/trainers.data';
import { SectionHeading } from '../components/common/SectionHeading';
import { getTrainerWhatsAppUrl } from '../utils/cta';

export const TrainersPage: React.FC = () => {
  const { onOpenTrialModal } = useOutletContext<{ onOpenTrialModal: (programName?: string) => void }>();

  return (
    <div className="py-12 lg:py-16 space-y-16">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Elite Coaching Panel"
          title="Meet The"
          highlightedWord="Masters of Iron"
          subtitle="Our coaches aren't casual trainers. They are internationally certified biomechanics practitioners, national athletes, and dedicated mentors committed to your evolution."
        />
      </div>

      {/* Trainers Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {TRAINERS_DATA.map((trainer, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={trainer.id}
              className="rounded-3xl bg-iron-900/60 border border-iron-800 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Trainer Portrait */}
                <div className={`lg:col-span-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-2xl overflow-hidden border border-iron-750 shadow-2xl group">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-full h-80 sm:h-96 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-transparent to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 bg-iron-950/85 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gold-400 block">Experience</span>
                        <span className="text-xs font-bold text-white">{trainer.experience}</span>
                      </div>
                      <div className="flex items-center text-gold-400 gap-0.5">
                        <Star className="w-3.5 h-3.5 fill-gold-400" />
                        <Star className="w-3.5 h-3.5 fill-gold-400" />
                        <Star className="w-3.5 h-3.5 fill-gold-400" />
                        <Star className="w-3.5 h-3.5 fill-gold-400" />
                        <Star className="w-3.5 h-3.5 fill-gold-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trainer Info */}
                <div className={`lg:col-span-8 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                        {trainer.role}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white tracking-wide">
                      {trainer.name}
                    </h3>
                  </div>

                  {/* Bio */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {trainer.bio}
                  </p>

                  {/* Certifications Badges */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                      Accreditations & Credentials:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.map((cert, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-3 py-1 rounded-lg bg-iron-950 border border-gold-500/30 text-xs font-semibold text-gold-300 flex items-center gap-1.5"
                        >
                          <Award className="w-3 h-3 text-gold-400" />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Specializations */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Core Specializations:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {trainer.specialization.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-md bg-iron-800 text-slate-200 text-xs font-medium"
                        >
                          • {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-crimson-500" />
                      Key Career Highlights:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {trainer.achievements.map((achieve, aIdx) => (
                        <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0 mt-0.5" />
                          <span>{achieve}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={getTrainerWhatsAppUrl(trainer.name, trainer.specialization[0])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-5 rounded-xl bg-green-500 hover:bg-green-400 text-black font-extrabold uppercase tracking-wider text-xs flex items-center gap-2 shadow-md transition-all"
                    >
                      <MessageSquare className="w-4 h-4 text-black" />
                      <span>Consult With Coach {trainer.name.split(' ')[0]}</span>
                    </a>

                    <button
                      onClick={() => onOpenTrialModal(trainer.specialization[0])}
                      className="py-3 px-5 rounded-xl bg-iron-800 hover:bg-gold-500 hover:text-black text-white border border-iron-700 font-bold uppercase tracking-wider text-xs flex items-center gap-2 transition-all"
                    >
                      <Flame className="w-4 h-4 text-gold-400" />
                      <span>Book Trial Workout</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
