import React from 'react';
import type { TopperResult } from '../../types';
import { CheckCircle2, MapPin, Quote } from 'lucide-react';

interface ResultCardProps {
  topper: TopperResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ topper }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between group">
      
      {/* Top Banner with Exam and Rank */}
      <div className="p-5 sm:p-6 pb-4">
        
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={topper.photoUrl}
              alt={`${topper.name} - ${topper.post}`}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-brand-primary/20 shadow-md group-hover:scale-105 transition-transform"
            />
            <span className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 text-white p-0.5 rounded-full ring-2 ring-white">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-brand-primary border border-blue-200">
                {topper.exam}
              </span>
              <span className="text-[10px] font-bold text-slate-500">
                • {topper.year}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-900 mt-1 leading-snug">
              {topper.name}
            </h3>

            <p className="text-xs font-bold text-amber-700 mt-0.5 truncate">
              {topper.post}
            </p>

            <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span>{topper.homeTown}</span>
            </div>
          </div>
        </div>

        {/* Score and Rank Highlight Box */}
        <div className="mt-4 bg-slate-50 border border-slate-100 rounded-xl p-3 grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Rank / Status</span>
            <strong className="text-brand-primary font-bold text-xs sm:text-sm">{topper.rank || 'Selected'}</strong>
          </div>
          {topper.score && (
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">Official Score</span>
              <strong className="text-emerald-700 font-bold text-xs sm:text-sm">{topper.score}</strong>
            </div>
          )}
        </div>

        {/* Testimonial Snippet */}
        <div className="mt-4 pt-3 border-t border-slate-100 relative">
          <Quote className="w-4 h-4 text-blue-200 absolute -top-2 left-0 fill-blue-100" />
          <p className="text-xs text-slate-600 italic pl-3 leading-relaxed">
            "{topper.testimonial}"
          </p>
        </div>

      </div>

      {/* Card Footer with Verification Indicator */}
      <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1 text-emerald-700 font-semibold">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Classroom Student
        </span>
        {topper.rollNoPreview && (
          <span className="font-mono text-slate-400">Roll: {topper.rollNoPreview}</span>
        )}
      </div>

    </div>
  );
};
