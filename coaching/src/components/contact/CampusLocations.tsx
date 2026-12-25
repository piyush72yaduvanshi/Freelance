import React from 'react';
import { ACADEMY_CONFIG } from '../../config/academy.config';
import { MapPin, Phone, Clock, Navigation, Compass } from 'lucide-react';
import { getWhatsAppLink } from '../../utils/cta';

export const CampusLocations: React.FC = () => {
  return (
    <div className="space-y-6">
      {ACADEMY_CONFIG.branches.map((branch, idx) => (
        <div 
          key={branch.id}
          className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-7 hover:border-brand-primary/40 transition-all duration-300 relative overflow-hidden"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-blue-50 text-brand-primary border border-blue-200">
              {idx === 0 ? 'Main Flagship Campus' : 'City Branch'}
            </span>
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-600" /> {branch.timing}
            </span>
          </div>

          <h4 className="text-lg font-extrabold font-display text-slate-900">
            {branch.name}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            {branch.tagline}
          </p>

          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>
                {branch.address}, {branch.landmark}, {branch.city} - {branch.pincode}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-primary shrink-0" />
              <span className="font-semibold text-slate-900">Desk: {branch.phone}</span>
            </div>
          </div>

          {/* Facilities Badges */}
          <div className="mt-4 pt-3 border-t border-slate-100">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Campus Facilities:</p>
            <div className="flex flex-wrap gap-1.5">
              {branch.facilities.map((fac, fidx) => (
                <span key={fidx} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                  ✓ {fac}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <a
              href={`https://maps.google.com/?q=${branch.mapEmbedQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-blue-600" />
              <span>Get Directions</span>
            </a>

            <a
              href={getWhatsAppLink(`Hello Vidyarthi Edge, I want to visit the ${branch.name} for admission counselling.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <Compass className="w-3.5 h-3.5 text-white" />
              <span>Schedule Visit</span>
            </a>
          </div>

        </div>
      ))}
    </div>
  );
};
