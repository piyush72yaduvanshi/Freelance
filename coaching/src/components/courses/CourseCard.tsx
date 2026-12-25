import React from 'react';
import type { Course } from '../../types';
import { Clock, Calendar, Check, ArrowRight, Sparkles, MapPin, Users } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { formatCurrency } from '../../utils/formatters';

interface CourseCardProps {
  course: Course;
  compact?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, compact = false }) => {
  const { openCounsellingModal, openCourseDetailModal } = useModal();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      
      {/* Card Header & Badges */}
      <div className="p-5 sm:p-6 pb-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-blue-50 text-brand-primary border border-blue-200">
            {course.category}
          </span>
          {course.badge && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
              <Sparkles className="w-3 h-3 text-amber-600" />
              {course.badge}
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-extrabold font-display text-slate-900 group-hover:text-brand-primary transition-colors leading-snug">
          {course.title}
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {course.tagline}
        </p>

        {/* Timing & Mode Pills */}
        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 gap-2 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-primary shrink-0" />
            <span className="font-semibold text-slate-900">Duration:</span>
            <span>{course.duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold text-slate-900">Timing:</span>
            <span className="truncate">{course.batchTiming}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="font-semibold text-slate-900">Mode:</span>
            <span>{course.mode}</span>
          </div>
        </div>

        {/* Key Features List */}
        {!compact && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Batch Highlights:
            </p>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {course.features.slice(0, 3).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="leading-snug">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Card Footer: Fee & Action Buttons */}
      <div className="p-5 sm:p-6 pt-3 bg-slate-50 border-t border-slate-100 flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="text-[11px] text-slate-500 block">Course Fee</span>
            <span className="text-base font-extrabold text-slate-900">
              {formatCurrency(course.feeStructure.oneTime)}
            </span>
            <span className="text-[10px] text-slate-500 ml-1">(or {course.feeStructure.installmentPlan?.split(' ')[0]})</span>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              <Users className="w-3 h-3" /> Only {course.seatsRemaining} Seats Left
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => openCourseDetailModal(course)}
            className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 hover:text-slate-900 font-bold text-xs transition-colors text-center"
          >
            Full Syllabus
          </button>

          <button
            onClick={() => openCounsellingModal(course.title)}
            className="py-2.5 px-3 rounded-xl bg-brand-primary hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-brand-primary/20 hover:shadow-brand-primary/30 transition-all text-center flex items-center justify-center gap-1"
          >
            <span>Book Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
