import React, { useState } from 'react';
import { X } from 'lucide-react';

export const DemoBadge: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-slate-900 text-white text-xs py-1.5 px-4 sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center bg-teal-500 text-slate-950 font-bold px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">
            Portfolio Demo
          </span>
          <span className="text-slate-300 font-medium hidden sm:inline">
            Fictional showcase website for Careline Dental & Implant Center, Jhansi.
          </span>
          <span className="text-slate-300 font-medium sm:hidden">
            Demo Dental Clinic • Jhansi
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-400 text-[11px]">
          <span>Designed for Local Business Portfolio</span>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss banner"
            className="hover:text-white p-0.5 rounded transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
