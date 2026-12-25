import React from 'react';
import { Award, Calendar, BookOpenCheck, TrendingUp } from 'lucide-react';
import { ACADEMY_CONFIG } from '../../config/academy.config';

export const StatsCounter: React.FC = () => {
  const statsList = [
    {
      value: ACADEMY_CONFIG.stats.totalSelections,
      label: "Selections",
      subtext: "In SSC, Banking, Police & Railway",
      icon: Award,
      color: "text-amber-400",
      bgColor: "bg-amber-500/10"
    },
    {
      value: ACADEMY_CONFIG.stats.yearsOfExcellence,
      label: "Years in Jhansi",
      subtext: "Guiding Bundelkhand Aspirants",
      icon: Calendar,
      color: "text-brand-sky",
      bgColor: "bg-blue-500/10"
    },
    {
      value: ACADEMY_CONFIG.stats.activeBatches,
      label: "Active Batches",
      subtext: "Morning, Mid-Day & Evening",
      icon: BookOpenCheck,
      color: "text-indigo-400",
      bgColor: "bg-indigo-500/10"
    },
    {
      value: ACADEMY_CONFIG.stats.successRate,
      label: "Success Rate",
      subtext: "In Foundation & Target Batches",
      icon: TrendingUp,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10"
    },
  ];

  return (
    <section className="relative z-10 -mt-8 sm:-mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className={`flex flex-col items-center text-center ${idx > 0 ? 'pt-4 lg:pt-0' : ''}`}>
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center mb-3`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-slate-900 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 mt-1">
                  {stat.label}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  {stat.subtext}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
