import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle,
  XCircle,
  Calendar,
  ArrowRight,
  ClipboardCheck,
  FileText,
  AlertTriangle
} from 'lucide-react';
import { FIRST_VISIT_STEPS, AFTERCARE_GUIDELINES, FAQS } from '../data/patientGuide';
import { useAppointmentModal } from '../context/AppointmentModalContext';
import { SectionHeader } from '../components/ui/SectionHeader';

const FAQAccordion: React.FC<{ faqs: typeof FAQS }> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`bg-white border rounded-2xl overflow-hidden transition-all ${
              isOpen ? 'border-brand-300 shadow-soft' : 'border-slate-200/80'
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 text-left"
              aria-expanded={isOpen}
            >
              <span className={`text-sm font-bold ${isOpen ? 'text-brand-700' : 'text-slate-900'}`}>
                {faq.question}
              </span>
              {isOpen ? (
                <ChevronUp className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              )}
            </button>
            {isOpen && (
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 -mt-1">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const PatientGuidePage: React.FC = () => {
  const { openBookingModal } = useAppointmentModal();
  const [activeAftercare, setActiveAftercare] = useState(0);

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-sky-50 pt-10 sm:pt-16 pb-12 sm:pb-16 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 border border-brand-200 text-brand-800">
            <FileText className="w-3.5 h-3.5" />
            For Our Patients
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Patient Guide & Dental Care Tips
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Preparing for your first visit? Recovering after a procedure? This page has everything you need to know.
          </p>
        </div>
      </section>

      {/* First Visit Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Your First Visit"
          title="What Happens at Your First Dental Appointment"
          subtitle="Our streamlined process ensures your visit is comfortable, efficient, and completely stress-free."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FIRST_VISIT_STEPS.map((step) => (
            <div
              key={step.step}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft space-y-3 relative"
            >
              <span className="text-4xl font-extrabold font-display text-brand-200">
                {step.step}
              </span>
              <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* What to Bring */}
        <div className="mt-12 bg-teal-50 border border-teal-200 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
          <h3 className="text-base font-bold text-teal-900 flex items-center gap-2 mb-4">
            <ClipboardCheck className="w-5 h-5 text-teal-700" />
            What to Bring to Your First Visit
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              "Government Photo ID (Aadhaar / PAN / Voter Card)",
              "List of current medications you are taking",
              "Previous dental X-rays or treatment records (if any)",
              "Your medical insurance card (if applicable)",
              "List of any drug allergies or chronic conditions",
              "Parent/guardian for children below 14 years"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-teal-800">
                <CheckCircle className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Aftercare Guides (Tabbed) */}
      <section className="bg-slate-50/80 py-16 sm:py-20 border-y border-slate-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Post-Treatment Care"
            title="Aftercare Instructions By Procedure"
            subtitle="Follow these guidelines for a smooth recovery. These are general instructions — your doctor may customize them for your specific case."
          />

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {AFTERCARE_GUIDELINES.map((guide, idx) => (
              <button
                key={guide.id}
                onClick={() => setActiveAftercare(idx)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-colors ${
                  activeAftercare === idx
                    ? 'bg-brand-600 text-white shadow-md'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {guide.category}
              </button>
            ))}
          </div>

          {/* Active Tab Content */}
          {AFTERCARE_GUIDELINES.map((guide, idx) => {
            if (idx !== activeAftercare) return null;
            return (
              <div key={guide.id} className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6 sm:p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">{guide.title}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Do's */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-emerald-800 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      Do's (Recommended)
                    </h4>
                    <ul className="space-y-2">
                      {guide.dos.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Don'ts */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-red-800 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-red-500" />
                      Don'ts (Avoid)
                    </h4>
                    <ul className="space-y-2">
                      {guide.donts.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-amber-800 bg-amber-50 p-3 rounded-xl">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    These are general guidelines. Always follow the specific post-op instructions given by your treating doctor.
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Frequently Asked Questions"
          title="Common Dental Questions Answered"
          subtitle="Quick, honest answers to the questions our Jhansi patients ask most often."
        />

        <FAQAccordion faqs={FAQS} />
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Have More Questions? We're Happy to Help.
        </h2>
        <p className="text-sm text-slate-600 max-w-lg mx-auto">
          Call us directly, message on WhatsApp, or book a free initial consultation to discuss your dental concerns with our doctors.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => openBookingModal()}
            className="px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg flex items-center gap-2 transition-all"
          >
            <Calendar className="w-4 h-4" />
            Book Free Consultation
          </button>
          <Link
            to="/contact"
            className="px-6 py-3.5 bg-white border border-slate-200 text-slate-700 hover:text-brand-700 font-bold text-sm rounded-xl shadow-sm flex items-center gap-2 transition-colors"
          >
            Contact & Directions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
