import React from 'react';
import {
  CheckCircle,
  Clock,
  Sparkles,
  Calendar,
  ShieldCheck
} from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { useAppointmentModal } from '../context/AppointmentModalContext';

export const TreatmentsPage: React.FC = () => {
  const { openBookingModal } = useAppointmentModal();

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-sky-50 pt-10 sm:pt-16 pb-12 sm:pb-16 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 border border-brand-200 text-brand-800">
            <Sparkles className="w-3.5 h-3.5" />
            8 Specialized Dental Departments
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Advanced Dental Treatments in Jhansi
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            From digital 3D guided implants to invisible clear aligners, every procedure uses modern painless techniques with transparent pricing.
          </p>
          <div className="flex items-center justify-center gap-3 pt-3">
            <button
              onClick={() => openBookingModal()}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand-600/25 flex items-center gap-2 transition-all"
            >
              <Calendar className="w-4 h-4" />
              Book Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Full Treatment Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {TREATMENTS.map((treatment, idx) => (
          <article
            key={treatment.id}
            id={treatment.id}
            className="scroll-mt-32 bg-white border border-slate-200/80 rounded-3xl shadow-soft overflow-hidden"
          >
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-0 ${idx % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
              {/* Image */}
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto bg-slate-100 overflow-hidden">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {treatment.popular && (
                  <span className="absolute top-4 left-4 bg-brand-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                    Most Requested
                  </span>
                )}
              </div>

              {/* Content */}
              <div className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-5 ${idx % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {treatment.title}
                    </h2>
                    {treatment.startingPrice && (
                      <span className="px-3 py-1 bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold rounded-full">
                        From {treatment.startingPrice}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-brand-700 italic">
                    {treatment.tagline}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {treatment.fullDescription}
                </p>

                {/* Benefits */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Key Benefits
                  </h4>
                  <ul className="space-y-1.5">
                    {treatment.benefits.map((ben, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Procedure Steps */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Treatment Process
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {treatment.procedureSteps.map((step, i) => (
                      <div key={i} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl text-xs text-slate-700">
                        <span className="w-5 h-5 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Duration & Recovery */}
                <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5 bg-sky-50 border border-sky-200 px-3 py-1.5 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    <span className="font-semibold text-sky-800">{treatment.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="font-semibold text-emerald-800">{treatment.recoveryTime}</span>
                  </div>
                </div>

                {/* Book CTA */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-4">
                  <button
                    onClick={() => openBookingModal({ treatmentId: treatment.id })}
                    className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book This Treatment
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
