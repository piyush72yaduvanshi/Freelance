import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Phone,
  Award,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinicData';
import { TREATMENTS } from '../data/treatments';
import { DOCTORS } from '../data/doctors';
import { REVIEWS, TECH_HIGHLIGHTS } from '../data/reviewsAndTech';
import { FIRST_VISIT_STEPS } from '../data/patientGuide';
import { useAppointmentModal } from '../context/AppointmentModalContext';
import { getPhoneUrl } from '../utils';
import { SectionHeader } from '../components/ui/SectionHeader';

export const HomePage: React.FC = () => {
  const { openBookingModal } = useAppointmentModal();


  return (
    <div className="space-y-20 sm:space-y-28">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 pb-16 sm:pb-24 gradient-hero-bg">
        {/* Soft background decorative blobs */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Col: Main Value Proposition & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-brand-200/80 shadow-soft text-brand-800 text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
                <span>Premier Dental & Implant Facility in Jhansi</span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="hidden sm:inline text-slate-600 font-medium">Civil Lines</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Confident Smiles Start With{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-sky-600">
                  Better Care.
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Experience gentle, computer-guided dental implants, single-sitting painless root canals, and invisible clear aligners in a hygienic European-standard clinic in Jhansi.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  onClick={() => openBookingModal()}
                  className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-base rounded-2xl shadow-xl shadow-brand-600/30 hover:shadow-2xl hover:shadow-brand-600/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2.5"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Appointment</span>
                </button>

                <Link
                  to="/treatments"
                  className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-700 font-bold text-base rounded-2xl border border-slate-200/90 shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Quick Trust Checklist */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white/80 p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                  <CheckCircle className="w-4 h-4 text-brand-600 shrink-0" />
                  <span>Painless Local Anesthesia</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white/80 p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                  <CheckCircle className="w-4 h-4 text-brand-600 shrink-0" />
                  <span>100% Sterile Class-B Autoclave</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white/80 p-2.5 rounded-xl border border-slate-200/60 shadow-xs col-span-2 sm:col-span-1">
                  <CheckCircle className="w-4 h-4 text-brand-600 shrink-0" />
                  <span>Zero Hidden Costs</span>
                </div>
              </div>
            </div>

            {/* Right Col: Hero Visual + Interactive Floating Cards */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Image */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] sm:aspect-[5/4] bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80"
                    alt="Careline Dental Modern Operatory Clinic in Jhansi"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-medium text-teal-300 uppercase tracking-wider">
                      Advanced Dental Operatory
                    </p>
                    <p className="text-sm font-bold">
                      Elite Medical Plaza, Civil Lines, Jhansi
                    </p>
                  </div>
                </div>

                {/* Floating Card 1: Experience & Doctor Badge */}
                <div className="absolute -top-6 -left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-card border border-slate-100 hidden sm:flex items-center gap-3 animate-float">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Dr. Arvind Sharma</p>
                    <p className="text-[11px] text-slate-500">MDS Implantologist (15+ Yrs)</p>
                    <div className="flex items-center gap-0.5 text-amber-500 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                      <span className="text-[10px] text-slate-600 font-bold ml-1">4.9/5.0</span>
                    </div>
                  </div>
                </div>

                {/* Floating Card 2: Patients Treated */}
                <div className="absolute -bottom-6 -right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-card border border-slate-100 hidden sm:flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center font-bold">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold text-slate-900 leading-none">12,500+</p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">Jhansi Smiles Restored</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-16 relative z-20">
        <div className="bg-white rounded-3xl shadow-card border border-slate-100 p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {CLINIC_CONFIG.stats.map((stat, idx) => (
            <div key={idx} className={`pt-4 sm:pt-0 ${idx !== 0 ? 'sm:pl-6 lg:pl-8' : ''}`}>
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-brand-700">
                {stat.value}
              </span>
              <h4 className="text-sm font-bold text-slate-900 mt-1">{stat.label}</h4>
              <p className="text-xs text-slate-500 mt-0.5">{stat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TREATMENTS SECTION (All 8 Core Areas) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Specialized Treatments"
          title="Comprehensive Oral Healthcare Under One Roof"
          subtitle="From routine preventive checkups to complex full-mouth implant rehabilitation, we provide specialized care with painless techniques."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TREATMENTS.map((treatment) => (
            <div
              key={treatment.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover hover:border-brand-300 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              {/* Image with subtle zoom */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {treatment.popular && (
                  <span className="absolute top-3 left-3 bg-brand-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-md">
                    Most Requested
                  </span>
                )}
                {treatment.startingPrice && (
                  <span className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-teal-300 text-xs font-bold px-2.5 py-1 rounded-lg">
                    Starts at {treatment.startingPrice}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-slate-900 group-hover:text-brand-700 transition-colors">
                    {treatment.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {treatment.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/treatments#${treatment.id}`}
                    className="text-xs font-bold text-brand-600 hover:text-brand-800 flex items-center gap-1 group-hover:underline"
                  >
                    <span>Read Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => openBookingModal({ treatmentId: treatment.id })}
                    className="text-xs font-bold px-3 py-1.5 bg-brand-50 hover:bg-brand-600 text-brand-700 hover:text-white rounded-lg transition-colors"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-brand-700 text-white font-bold text-sm rounded-xl transition-colors shadow-md"
          >
            <span>View All Procedures, Prices & Steps</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. DOCTORS PREVIEW */}
      <section className="bg-slate-50/80 py-16 sm:py-20 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Medical Specialists"
            title="Experienced Dental Specialists You Can Trust"
            subtitle="Meet our dedicated MDS surgeons committed to transparent advice and painless clinical excellence in Jhansi."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] relative bg-slate-100 overflow-hidden">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur-md text-teal-300 text-xs font-bold px-3 py-1 rounded-full">
                    {doc.experienceYears}+ Years Clinical Experience
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">{doc.name}</h3>
                    <p className="text-xs font-bold text-brand-700 mt-0.5">{doc.designation}</p>
                    <p className="text-[11px] text-slate-500 font-mono mt-1">Reg: {doc.regNumber}</p>

                    <div className="mt-4 space-y-1.5">
                      <p className="text-xs font-bold text-slate-700">Key Expertise:</p>
                      <ul className="text-xs text-slate-600 space-y-1">
                        {doc.specialties.slice(0, 3).map((spec, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to="/doctors"
                      className="text-xs font-bold text-slate-700 hover:text-brand-700"
                    >
                      View Profile & Schedule →
                    </Link>
                    <button
                      onClick={() => openBookingModal({ doctorId: doc.id })}
                      className="px-3.5 py-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
                    >
                      Consult Doctor
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MODERN TECHNOLOGY & STERILIZATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>Uncompromising Safety</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Hospital-Grade Hygiene & Digital Equipment
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We eliminate dental fear with precise digital diagnostics and painless tools. Every single instrument undergoes a strict 5-step sterilization protocol including European Class-B autoclaving.
            </p>

            <div className="space-y-3 pt-2">
              {CLINIC_CONFIG.facilities.slice(0, 5).map((fac, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <span>{fac}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900 underline"
              >
                Learn more about our sterile clinic protocol →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TECH_HIGHLIGHTS.map((tech) => (
              <div
                key={tech.id}
                className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-all space-y-3"
              >
                <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-brand-50 text-brand-700 border border-brand-200">
                  {tech.badge}
                </span>
                <h3 className="text-base font-bold text-slate-900">{tech.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PATIENT GUIDE 4-STEP WORKFLOW */}
      <section className="bg-gradient-to-br from-brand-900 via-teal-950 to-slate-950 text-white py-16 sm:py-20 rounded-3xl mx-4 sm:mx-6 lg:mx-8 shadow-2xl relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-800/60 border border-teal-500/40 text-teal-200">
              <Sparkles className="w-3.5 h-3.5" />
              What To Expect
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Your First Visit Made Simple & Stress-Free
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              We respect your time. Here is our transparent 4-step workflow from the moment you step into our Civil Lines clinic.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FIRST_VISIT_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-slate-900/60 border border-slate-700/60 p-6 rounded-2xl backdrop-blur-sm relative space-y-3 hover:border-teal-500/50 transition-colors"
              >
                <span className="text-3xl font-extrabold font-display text-teal-400">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/patient-guide"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg"
            >
              <span>View Aftercare Guides & FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PATIENT REVIEWS & GOOGLE RATING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Verified Patient Feedback"
          title="Trusted By Over 12,000+ Jhansi Families"
          subtitle="Read real experiences from patients who underwent root canals, dental implants, and smile makeovers with us."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-1">
                <p className="text-xs font-bold text-slate-900">{rev.patientName}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{rev.location}</span>
                  <span className="text-teal-600 font-semibold">{rev.treatment}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FINAL APPOINTMENT BOOKING CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-r from-teal-700 via-brand-700 to-sky-800 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <span className="inline-block text-teal-200 text-xs font-bold uppercase tracking-wider">
              Appointments Available Today
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Don't Let Dental Pain Wait. Schedule Your Visit Now.
            </h2>
            <p className="text-sm sm:text-base text-teal-50 leading-relaxed">
              Call our Civil Lines clinic directly or request a consultation slot online. We ensure minimal waiting time for all scheduled appointments.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => openBookingModal()}
                className="px-8 py-4 bg-white text-brand-900 font-extrabold text-sm sm:text-base rounded-2xl shadow-xl hover:bg-teal-50 transition-all active:scale-95"
              >
                Book Appointment Online
              </button>
              <a
                href={getPhoneUrl()}
                className="px-6 py-4 bg-teal-900/60 hover:bg-teal-900 text-white font-bold text-sm sm:text-base rounded-2xl border border-teal-400/40 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call: {CLINIC_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
