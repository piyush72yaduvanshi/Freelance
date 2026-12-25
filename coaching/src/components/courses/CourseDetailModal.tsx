import React from 'react';
import { useModal } from '../../context/ModalContext';
import { X, CheckCircle2, Award, BookOpen, Sparkles } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export const CourseDetailModal: React.FC = () => {
  const { selectedCourseDetail, closeCourseDetailModal, openCounsellingModal } = useModal();

  if (!selectedCourseDetail) return null;

  const course = selectedCourseDetail;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 relative shrink-0">
          <button
            onClick={closeCourseDetailModal}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close Course Detail"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider bg-brand-primary/20 text-brand-sky px-2.5 py-0.5 rounded border border-brand-primary/30">
              {course.category}
            </span>
            <span className="text-[11px] text-amber-400 font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Starts {course.batchStartDate}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white pr-8">
            {course.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            {course.tagline}
          </p>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 block text-[11px]">Duration</span>
              <strong className="text-slate-900">{course.duration}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Classroom Venue</span>
              <strong className="text-slate-900">Elite Chauraha, Jhansi</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Total Seats</span>
              <strong className="text-amber-700">Max {course.seatCapacity} (Only {course.seatsRemaining} Left)</strong>
            </div>
          </div>

          {/* Syllabus Breakdown */}
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 font-display uppercase tracking-wider mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-primary" />
              Syllabus & Subject Modules
            </h4>
            <div className="space-y-3">
              {course.syllabusOverview.map((item, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl p-3.5 bg-white">
                  <h5 className="text-xs font-bold text-brand-primary mb-1.5 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-100 text-brand-primary flex items-center justify-center text-[10px] font-black">
                      {idx + 1}
                    </span>
                    {item.module}
                  </h5>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {item.topics.map((topic, tidx) => (
                      <span key={tidx} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 font-display uppercase tracking-wider mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              Everything Included in the Batch
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fee & Scholarship Notes */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs text-blue-900 font-bold">Total Course Investment</p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-black text-slate-900">{formatCurrency(course.feeStructure.oneTime)}</span>
                {course.feeStructure.installmentPlan && (
                  <span className="text-xs text-slate-600">or {course.feeStructure.installmentPlan}</span>
                )}
              </div>
              <p className="text-[11px] text-blue-800 mt-1">
                ✓ Includes Printed Books, 200-Seat Library Pass & Online Test Series
              </p>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-end gap-3 shrink-0">
          <button
            onClick={closeCourseDetailModal}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              closeCourseDetailModal();
              openCounsellingModal(course.title);
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-brand-primary hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-brand-primary/20 transition-all flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            Book Free Demo for this Course
          </button>
        </div>

      </div>
    </div>
  );
};
