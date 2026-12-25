import React from 'react';

export const DemoBadge: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 text-[11px] sm:text-xs py-1 px-3 border-b border-slate-800 flex items-center justify-between">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider">
            Demo Portfolio
          </span>
          <span className="hidden sm:inline text-slate-400">Jhansi Business Demo #2</span>
          <span className="text-slate-400 hidden md:inline">• Customizable for Coaching & Institutes</span>
        </div>
        <div className="flex items-center gap-3 text-slate-400 text-[11px]">
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Admissions Active 2025-26
          </span>
          <span className="hidden lg:inline text-slate-500">|</span>
          <span className="hidden lg:inline text-slate-400">Elite Chauraha & Sadar Bazar, Jhansi</span>
        </div>
      </div>
    </div>
  );
};
