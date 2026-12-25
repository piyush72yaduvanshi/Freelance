import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Users,
  Award,
  CheckCircle,
  ArrowRight,
  Calendar,
  Sparkles,
  ShieldCheck,
  Eye,
  Zap,
  Target
} from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinicData';

import { useAppointmentModal } from '../context/AppointmentModalContext';
import { SectionHeader } from '../components/ui/SectionHeader';

const VALUES = [
  {
    icon: Heart,
    title: "Patient-First Philosophy",
    description: "Every clinical decision we make prioritizes the patient's comfort, health, and long-term wellbeing above all else."
  },
  {
    icon: Eye,
    title: "Transparent Communication",
    description: "We show you your scans, explain every option clearly, and present exact costs upfront. No surprise fees, ever."
  },
  {
    icon: ShieldCheck,
    title: "Uncompromising Sterilization",
    description: "We follow European Class-B autoclave protocol with individually sealed pouches, UV chambers, and chemical indicators for every patient."
  },
  {
    icon: Target,
    title: "Precision-Guided Dentistry",
    description: "From 3D CBCT implant planning to microscopic endodontics, we use technology to achieve clinical outcomes that were impossible a decade ago."
  },
  {
    icon: Zap,
    title: "Painless Treatment Promise",
    description: "Computerized local anesthesia, topical numbing gels, ultra-quiet rotary instruments, and laser soft-tissue surgery eliminate dental fear."
  },
  {
    icon: Users,
    title: "Community Roots in Jhansi",
    description: "Founded to bring urban-quality dental care to the Bundelkhand region without requiring patients to travel to Delhi or Lucknow."
  }
];

const MILESTONES = [
  { year: "2009", event: "Dr. Arvind Sharma establishes first solo dental practice near Civil Lines, Jhansi." },
  { year: "2013", event: "Upgraded to fully digital dental OPG X-ray and rotary endodontic system." },
  { year: "2016", event: "Relocated to Elite Medical Plaza with 3 dental operatories and Class-B sterilization suite." },
  { year: "2019", event: "Introduced 3D CBCT guided implant surgery — the first in the Jhansi region." },
  { year: "2022", event: "Dr. Ritu Verma and Dr. Siddharth Mishra join as visiting consultants. Clear aligner program launched." },
  { year: "2024", event: "Crossed 12,500+ patients treated. Named among top-rated dental clinics in Bundelkhand." }
];

export const AboutPage: React.FC = () => {
  const { openBookingModal } = useAppointmentModal();

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-sky-50 pt-10 sm:pt-16 pb-12 sm:pb-16 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 border border-brand-200 text-brand-800">
            <Sparkles className="w-3.5 h-3.5" />
            About Our Clinic
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Modern Dentistry. Gentle Care.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Careline Dental & Implant Center was founded with a simple vision: to deliver painless, honest, and modern dental treatment to every family in Jhansi and Bundelkhand.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <SectionHeader
              badge="Our Story"
              title="Built on Trust, Driven by Innovation"
              center={false}
            />
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                When Dr. Arvind Sharma returned to Jhansi in 2009 after completing his Fellowship in Oral Implantology (USA), he noticed a gap: residents suffering from dental problems were forced to travel long distances to Delhi, Lucknow, or Kanpur for specialized treatments like dental implants, microscopic root canals, and clear aligners.
              </p>
              <p>
                Careline Dental was born out of his determination to change that. Starting with a single dental chair and a commitment to sterile, transparent, painless care, the clinic has grown into a multi-speciality dental center trusted by over 12,500 patients across Jhansi, Lalitpur, Datia, and Orchha.
              </p>
              <p>
                Today, with 3D CBCT imaging, computer-guided implant surgery, single-sitting rotary root canals, and modern clear aligners, we offer the same standard of care you'd expect in a metropolitan hospital — right here in Civil Lines, Jhansi.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-card border-4 border-white aspect-[4/3] bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80"
                alt="Inside Careline Dental Clinic Jhansi - modern operatory"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Overlay Badge */}
            <div className="absolute -bottom-5 left-6 bg-white px-5 py-3 rounded-2xl shadow-card border border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Serving Since 2009</p>
                <p className="text-[11px] text-slate-500">Civil Lines, Jhansi, UP</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-50/80 py-16 sm:py-20 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="What Defines Us"
            title="Our Core Values & Clinical Philosophy"
            subtitle="These aren't just words on a wall. They guide every single clinical decision and patient interaction at our clinic."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft space-y-3"
                >
                  <div className="w-10 h-10 bg-brand-50 text-brand-700 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{value.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline / Milestones */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Journey"
          title="Key Milestones Since 2009"
          subtitle="From a single-chair practice to a trusted multi-specialist dental center."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-brand-200 hidden sm:block" />

          <div className="space-y-8">
            {MILESTONES.map((ms, idx) => (
              <div
                key={idx}
                className={`relative flex items-start gap-6 sm:gap-0 ${
                  idx % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`sm:w-1/2 ${idx % 2 === 0 ? 'sm:pr-12' : 'sm:pl-12'}`}>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-soft space-y-2">
                    <span className="text-brand-700 text-lg font-extrabold font-display">{ms.year}</span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ms.event}</p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-6 sm:left-1/2 transform sm:-translate-x-1/2 hidden sm:block">
                  <div className="w-4 h-4 bg-brand-600 rounded-full border-4 border-white shadow-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Facilities List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Infrastructure"
          title="Clinic Facilities & Safety Standards"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CLINIC_CONFIG.facilities.map((fac, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-slate-700">{fac}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Experience the Careline Difference
        </h2>
        <p className="text-sm text-slate-600 max-w-lg mx-auto">
          Visit our modern clinic in Elite Medical Plaza, Civil Lines, Jhansi. Walk-ins welcome or schedule your consultation today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => openBookingModal()}
            className="px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg flex items-center gap-2 transition-all"
          >
            <Calendar className="w-4 h-4" />
            Book Consultation
          </button>
          <Link
            to="/doctors"
            className="px-6 py-3.5 bg-white border border-slate-200 text-slate-700 hover:text-brand-700 font-bold text-sm rounded-xl shadow-sm flex items-center gap-2 transition-colors"
          >
            Meet Our Doctors
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
