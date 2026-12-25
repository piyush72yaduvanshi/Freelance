import React from 'react';
import { Dumbbell, ShieldCheck, Zap, Activity, Award, Flame } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Dumbbell,
      title: 'Olympic-Grade Machinery & Free Weights',
      description: 'Heavy duty power cages, calibrated steel bumper plates, deadlift platforms, and custom dumbbells up to 60kg for uncompromised lifting.',
      accent: 'border-gold-500/30 text-gold-400 bg-gold-500/10',
    },
    {
      icon: ShieldCheck,
      title: 'CSCS & ACE Certified Master Coaches',
      description: 'Zero bro-science. Every workout is rooted in exercise biomechanics, progressive overload periodization, and injury prevention.',
      accent: 'border-blue-500/30 text-blue-400 bg-blue-500/10',
    },
    {
      icon: Zap,
      title: '2,000 sq.ft Indoor Turf & Combat Zone',
      description: 'Sprint turf equipped with weighted prowler sleds, assault air bikes, battle ropes, and kettlebells for athletic endurance.',
      accent: 'border-volt-400/30 text-volt-400 bg-volt-400/10',
    },
    {
      icon: Activity,
      title: 'InBody 570 Bio-Scans & Custom Nutrition',
      description: 'Track visceral fat, segmental muscle mass, and water retention with medical-grade precision alongside practical Indian meal plans.',
      accent: 'border-crimson-500/30 text-crimson-400 bg-crimson-500/10',
    },
    {
      icon: Award,
      title: 'Eucalyptus Steam & Luxury Recovery',
      description: 'Relax sore muscles in our hydro steam sauna, percussive massage gun lounge, and biometric-access private showers.',
      accent: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
    },
    {
      icon: Flame,
      title: 'Zero-Ego, Disciplined Athletic Culture',
      description: 'A community where serious beginners and elite lifters push each other to break mental barriers with mutual respect.',
      accent: 'border-red-500/30 text-red-400 bg-red-500/10',
    },
  ];

  return (
    <section className="py-24 bg-iron-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="The Iron District Standard"
          title="Why Jhansi's Serious Lifters"
          highlightedWord="Choose Us"
          subtitle="We didn't just build another gym. We engineered a premier athletic facility designed to unlock your absolute highest physical potential."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-card glass-card-hover p-7 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${pillar.accent}`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-display text-xl font-bold uppercase text-white tracking-wide group-hover:text-gold-400 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-gold-400 transition-colors">
                  <span>Standard 0{idx + 1}</span>
                  <span className="w-6 h-px bg-current" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
