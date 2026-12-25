import React, { useState } from 'react';
import { Calculator, Activity, ArrowRight } from 'lucide-react';

interface BMICalculatorProps {
  onBookTrial: (programName?: string) => void;
}

export const BMICalculator: React.FC<BMICalculatorProps> = ({ onBookTrial }) => {
  const [heightCm, setHeightCm] = useState<string>('172');
  const [weightKg, setWeightKg] = useState<string>('74');

  const h = parseFloat(heightCm) / 100;
  const w = parseFloat(weightKg);
  const bmi = h > 0 && w > 0 ? Number((w / (h * h)).toFixed(1)) : null;

  const getCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-sky-400', bg: 'bg-sky-500/15 border-sky-500/40', advice: 'Focus on progressive strength training and a nutrient-dense lean caloric surplus.', program: 'Lean Muscle Hypertrophy' };
    if (val < 25) return { label: 'Healthy Weight', color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/40', advice: 'Great foundation! Build athletic performance, conditioning, and lean muscle density.', program: 'Strength & Conditioning' };
    if (val < 30) return { label: 'Overweight', color: 'text-amber-400', bg: 'bg-amber-500/15 border-amber-500/40', advice: 'Pair metabolic HIIT sessions with resistance training and structured protein intake.', program: 'Fat Loss Transformation' };
    return { label: 'Obese', color: 'text-rose-400', bg: 'bg-rose-500/15 border-rose-500/40', advice: 'Start with joint-friendly conditioning, daily movement targets, and coach-led nutrition.', program: 'Guided Fat Loss Bootcamp' };
  };

  const info = bmi ? getCategory(bmi) : null;

  return (
    <div className="rounded-3xl bg-iron-900/70 border border-iron-800 p-6 sm:p-10 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" /> Interactive Tool
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Check Your BMI & Recommended Plan</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Enter your height and weight for an instant body mass index estimate and a coach-recommended starting track at Iron District Fitness.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Height (cm)</label>
              <input
                type="number"
                min={100}
                max={240}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-iron-950 border border-iron-750 text-white font-semibold focus:outline-none focus:border-gold-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Weight (kg)</label>
              <input
                type="number"
                min={25}
                max={250}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-iron-950 border border-iron-750 text-white font-semibold focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-iron-950 border border-iron-800 p-6 sm:p-8 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-slate-400 font-bold">
              <Activity className="w-4 h-4 text-gold-400" /> Your Estimated BMI
            </div>
            <div className="text-5xl sm:text-6xl font-black text-white tabular-nums">{bmi ?? '—'}</div>
            {info && (
              <>
                <span className={`inline-block px-4 py-1.5 rounded-full border text-xs font-extrabold uppercase tracking-wider ${info.bg} ${info.color}`}>
                  {info.label}
                </span>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">{info.advice}</p>
                <div className="pt-2">
                  <button
                    onClick={() => onBookTrial(info.program)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                  >
                    Book Free {info.program} Trial <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
