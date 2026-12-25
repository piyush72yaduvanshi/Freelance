import React, { useState, useMemo } from 'react';
import {
  Award,
  GraduationCap,
  Clock,
  Star,
  Calendar,
  Sparkles,
  ShieldCheck,
  BookOpen,
  IndianRupee
} from 'lucide-react';
import { DOCTORS } from '../data/doctors';
import { useAppointmentModal } from '../context/AppointmentModalContext';

export const DoctorsPage: React.FC = () => {
  const { openBookingModal } = useAppointmentModal();
  const [selectedDept, setSelectedDept] = useState<string>('All');

  const departments = useMemo(() => {
    const unique = Array.from(new Set(DOCTORS.map((d) => d.department).filter(Boolean) as string[]));
    return ['All', ...unique];
  }, []);

  const filteredDoctors = useMemo(() => {
    if (selectedDept === 'All') return DOCTORS;
    return DOCTORS.filter((d) => d.department === selectedDept);
  }, [selectedDept]);

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-sky-50 pt-10 sm:pt-16 pb-12 sm:pb-16 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 border border-brand-200 text-brand-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            {DOCTORS.length} Registered MDS Dental Specialists
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Meet Our Dental Surgeons
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Experienced, compassionate, and dedicated to delivering world-class dental care in Jhansi. Every treatment decision is backed by years of clinical expertise.
          </p>

          {/* Department Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedDept === dept
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-700'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {filteredDoctors.map((doc, idx) => (
          <article
            key={doc.id}
            id={doc.id}
            className="scroll-mt-32 bg-white border border-slate-200/80 rounded-3xl shadow-soft overflow-hidden"
          >
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-0 ${idx % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
              {/* Photo */}
              <div className="lg:col-span-4 relative bg-slate-100 overflow-hidden aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 to-transparent p-6 lg:hidden">
                  <h2 className="text-2xl font-extrabold text-white">{doc.name}</h2>
                  <p className="text-teal-300 text-sm font-bold">{doc.designation}</p>
                </div>
              </div>

              {/* Profile Details */}
              <div className={`lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-6 ${idx % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                {/* Name & Designation (desktop) */}
                <div className="hidden lg:block space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-3xl font-extrabold text-slate-900">{doc.name}</h2>
                    <span className="px-2.5 py-0.5 bg-brand-50 border border-brand-200 text-brand-700 text-[10px] font-bold uppercase rounded-full">
                      {doc.experienceYears}+ Years
                    </span>
                    {doc.availability && (
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full border ${
                        doc.availability === 'Available Today'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-amber-50 border-amber-200 text-amber-700'
                      }`}>
                        {doc.availability}
                      </span>
                    )}
                    {doc.consultationFee && (
                      <span className="inline-flex items-center gap-0.5 px-2.5 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-bold rounded-full">
                        <IndianRupee className="w-3 h-3" />
                        {doc.consultationFee} Consultation
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-brand-700">{doc.designation}</p>
                  <p className="text-xs text-slate-500 font-mono">Registration: {doc.regNumber}</p>
                </div>

                {/* Bio */}
                <p className="text-sm text-slate-600 leading-relaxed">{doc.bio}</p>

                {/* Qualifications & Education */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-brand-600" />
                      Qualifications
                    </h4>
                    <ul className="space-y-1.5">
                      {doc.qualifications.map((q, i) => (
                        <li key={i} className="text-xs sm:text-sm text-slate-700 font-semibold flex items-start gap-2">
                          <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-brand-500 shrink-0" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-brand-600" />
                      Education
                    </h4>
                    <ul className="space-y-1.5">
                      {doc.education.map((ed, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-sky-500 shrink-0" />
                          {ed}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Specialties */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-brand-600" />
                    Areas of Expertise
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {doc.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-brand-50 border border-brand-200 text-brand-800 text-xs font-semibold rounded-lg"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Awards */}
                {doc.awards && doc.awards.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-500" />
                      Recognition & Awards
                    </h4>
                    <ul className="space-y-1.5">
                      {doc.awards.map((aw, i) => (
                        <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                          <Star className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0 fill-current" />
                          <span>{aw}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Consultation Schedule */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-brand-600" />
                    Consultation Hours
                  </h4>
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl overflow-hidden">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 font-bold uppercase tracking-wider">
                          <th className="px-4 py-2.5 text-left">Days</th>
                          <th className="px-4 py-2.5 text-left">Morning OPD</th>
                          <th className="px-4 py-2.5 text-left">Evening OPD</th>
                        </tr>
                      </thead>
                      <tbody>
                        {doc.consultationHours.map((ch, i) => (
                          <tr key={i} className="border-t border-slate-200/60">
                            <td className="px-4 py-2.5 font-semibold text-slate-800">{ch.days}</td>
                            <td className="px-4 py-2.5 text-slate-700">{ch.morning}</td>
                            <td className="px-4 py-2.5 text-slate-700">{ch.evening}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Book CTA */}
                <div className="pt-3 border-t border-slate-100">
                  <button
                    onClick={() => openBookingModal({ doctorId: doc.id })}
                    className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Consultation with {doc.name.split(' ')[0]} {doc.name.split(' ').pop()}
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
