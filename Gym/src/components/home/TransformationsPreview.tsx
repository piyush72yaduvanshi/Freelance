import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import { TRANSFORMATIONS_DATA } from '../../data/transformations.data';
import { SectionHeading } from '../common/SectionHeading';

export const TransformationsPreview: React.FC = () => {
  const previewList = TRANSFORMATIONS_DATA.slice(0, 2);

  return (
    <section className="py-24 bg-iron-900/80 border-t border-iron-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionHeading
            badge="Real Jhansi Results"
            title="Proof In The"
            highlightedWord="Iron"
            subtitle="Real local professionals, doctors, and students who transformed their physique and mental discipline with us."
            align="left"
          />

          <Link
            to="/transformations"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors shrink-0 group"
          >
            <span>View All Transformations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 2 Featured Transformation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {previewList.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl overflow-hidden border border-iron-750 p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-2xl"
            >
              {/* Top Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {item.name}
                    </h3>
                    <span className="text-xs text-slate-400 font-semibold">({item.age} yrs)</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{item.occupation}</p>
                </div>

                <div className="bg-iron-950 px-3 py-1.5 rounded-lg border border-gold-500/30 text-right">
                  <span className="text-[10px] text-slate-500 uppercase block font-semibold">Timeframe</span>
                  <span className="text-xs font-bold text-gold-400">{item.duration}</span>
                </div>
              </div>

              {/* Stat Highlights Bar */}
              <div className="grid grid-cols-3 gap-2 bg-iron-950/80 p-3.5 rounded-xl border border-iron-800 text-center">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Body Fat</span>
                  <span className="text-sm font-black text-green-400">{item.bodyFatLost}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Weight Change</span>
                  <span className="text-sm font-black text-white">{item.startWeight} → {item.endWeight}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Lean Gain</span>
                  <span className="text-sm font-black text-gold-400">{item.muscleGained || 'Mobility ++'}</span>
                </div>
              </div>

              {/* Quote */}
              <div className="relative bg-iron-950/40 p-4 rounded-xl border-l-4 border-gold-500">
                <Quote className="w-5 h-5 text-gold-500/40 absolute top-2 right-2" />
                <p className="text-xs sm:text-sm text-slate-300 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Footer details */}
              <div className="pt-2 border-t border-iron-850 flex items-center justify-between text-xs text-slate-400">
                <span>Program: <strong className="text-white font-medium">{item.programTaken}</strong></span>
                <span>Coach: <strong className="text-gold-400 font-medium">{item.trainerName}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
