import React from 'react';
import type { FacultyMember } from '../../types';
import { GraduationCap, CheckCircle2, Sparkles } from 'lucide-react';
import { useModal } from '../../context/ModalContext';

interface FacultyCardProps {
  faculty: FacultyMember;
}

export const FacultyCard: React.FC<FacultyCardProps> = ({ faculty }) => {
  const { openCounsellingModal } = useModal();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between group">
      
      {/* Top Banner & Photo */}
      <div className="p-6 pb-4">
        <div className="flex items-start gap-4">
          <img
            src={faculty.photoUrl}
            alt={faculty.name}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-brand-primary/20 shadow-md group-hover:scale-105 transition-transform shrink-0"
          />
          <div className="flex-1 min-w-0">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-brand-primary border border-blue-200 mb-1">
              {faculty.experience}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-900 leading-snug">
              {faculty.name}
            </h3>
            <p className="text-xs font-bold text-amber-700 mt-0.5">
              {faculty.subject}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
              <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{faculty.qualification}</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
          {faculty.bio}
        </p>

        {/* Specialization tags */}
        <div className="mt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Focus Areas:</p>
          <div className="flex flex-wrap gap-1.5">
            {faculty.specialization.map((spec, idx) => (
              <span key={idx} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Key Achievements */}
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
          {faculty.achievements.map((ach, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="leading-snug">{ach}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Card CTA */}
      <div className="p-4 bg-slate-50 border-t border-slate-100">
        <button
          onClick={() => openCounsellingModal(`Class Demo with ${faculty.name} (${faculty.subject})`)}
          className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-brand-primary hover:text-white text-slate-800 border border-slate-200 hover:border-brand-primary font-bold text-xs transition-all shadow-sm flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Attend {faculty.name.split(' ')[0]}'s Demo Class</span>
        </button>
      </div>

    </div>
  );
};
