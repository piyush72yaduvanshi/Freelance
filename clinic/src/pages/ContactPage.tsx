import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  AlertCircle,
  Calendar,
  CheckCircle2,
  User,
  Navigation,
  Send
} from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinicData';
import { TREATMENTS } from '../data/treatments';
import { getPhoneUrl, getEmergencyPhoneUrl, getWhatsAppUrl, getGoogleMapsUrl } from '../utils';
import { useAppointmentModal } from '../context/AppointmentModalContext';

export const ContactPage: React.FC = () => {
  const { openBookingModal } = useAppointmentModal();

  // Standalone contact form (separate from the modal booking)
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    treatmentId: TREATMENTS[0].id,
    preferredDate: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Name is required';
    const cleanPhone = formData.phoneNumber.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) errs.phoneNumber = 'Enter a valid 10-digit number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-sky-50 pt-10 sm:pt-16 pb-12 sm:pb-16 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 border border-brand-200 text-brand-800">
            <Navigation className="w-3.5 h-3.5" />
            Visit or Contact Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch & Find Our Clinic
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Walk-in consultations welcome during OPD hours. For priority scheduling, book your appointment online or contact us directly.
          </p>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Call */}
          <a
            href={getPhoneUrl()}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover hover:border-brand-300 transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Call Clinic</h3>
              <p className="text-xs text-brand-700 font-semibold mt-0.5">{CLINIC_CONFIG.phoneDisplay}</p>
              <p className="text-[11px] text-slate-500 mt-1">Mon-Sat: 10AM - 8:30PM</p>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover hover:border-emerald-300 transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">WhatsApp Us</h3>
              <p className="text-xs text-emerald-700 font-semibold mt-0.5">Chat Instantly</p>
              <p className="text-[11px] text-slate-500 mt-1">Quick replies during clinic hours</p>
            </div>
          </a>

          {/* Emergency */}
          <a
            href={getEmergencyPhoneUrl()}
            className="bg-white p-5 rounded-2xl border border-amber-200 shadow-soft hover:shadow-hover hover:border-amber-400 transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Emergency Line</h3>
              <p className="text-xs text-amber-700 font-semibold mt-0.5">{CLINIC_CONFIG.emergencyPhone}</p>
              <p className="text-[11px] text-slate-500 mt-1">Dental trauma & severe pain</p>
            </div>
          </a>

          {/* Email */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Email Us</h3>
              <p className="text-xs text-sky-700 font-semibold mt-0.5 break-all">{CLINIC_CONFIG.email}</p>
              <p className="text-[11px] text-slate-500 mt-1">We respond within 24 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form + Clinic Details Side-by-Side */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-slate-900">Send an Enquiry</h2>
                <p className="text-sm text-slate-600">
                  Fill the form below and our front-desk will reach out to confirm your appointment or answer your questions.
                </p>
              </div>

              {isSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">Enquiry Sent Successfully!</h3>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto">
                    Thank you, <strong>{formData.fullName}</strong>. Our team will contact you on <strong>{formData.phoneNumber}</strong> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({ fullName: '', phoneNumber: '', treatmentId: TREATMENTS[0].id, preferredDate: '', message: '' });
                    }}
                    className="px-5 py-2 bg-slate-100 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          placeholder="e.g. Priya Gupta"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all ${
                            errors.fullName
                              ? 'border-red-400 focus:ring-red-400'
                              : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                        <input
                          type="tel"
                          placeholder="e.g. 98765 43210"
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all ${
                            errors.phoneNumber
                              ? 'border-red-400 focus:ring-red-400'
                              : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                          }`}
                        />
                      </div>
                      {errors.phoneNumber && (
                        <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Treatment / Concern
                      </label>
                      <select
                        value={formData.treatmentId}
                        onChange={(e) => setFormData({ ...formData, treatmentId: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      >
                        {TREATMENTS.map((t) => (
                          <option key={t.id} value={t.id}>{t.title}</option>
                        ))}
                        <option value="general">General Consultation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Preferred Date (Optional)
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                        <input
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Message (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe your symptoms, questions, or preferred time..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3 bg-brand-600 hover:bg-brand-700 disabled:opacity-75 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Enquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Clinic Details Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-600" />
                Clinic Address
              </h3>
              <div className="text-sm text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">{CLINIC_CONFIG.name}</p>
                <p>{CLINIC_CONFIG.address.line1}</p>
                <p>{CLINIC_CONFIG.address.line2}</p>
                <p>{CLINIC_CONFIG.address.city}, {CLINIC_CONFIG.address.state} - {CLINIC_CONFIG.address.pincode}</p>
                <p className="text-xs text-brand-700 font-medium mt-2">
                  Landmark: {CLINIC_CONFIG.address.landmark}
                </p>
              </div>
              <a
                href={getGoogleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 hover:bg-brand-100 text-brand-800 font-bold text-xs rounded-xl border border-brand-200 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                Open in Google Maps
              </a>
            </div>

            {/* OPD Hours */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-600" />
                OPD Consultation Hours
              </h3>
              <div className="space-y-3">
                {CLINIC_CONFIG.hours.map((h, i) => (
                  <div key={i} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60 space-y-1">
                    <p className="text-sm font-bold text-slate-800">{h.days}</p>
                    <p className="text-xs text-slate-600">Morning: {h.morning}</p>
                    <p className="text-xs text-slate-600">Evening: {h.evening}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action */}
            <div className="bg-gradient-to-br from-brand-600 to-teal-700 p-6 rounded-2xl text-white shadow-lg space-y-3">
              <h3 className="text-base font-bold">Prefer Instant Booking?</h3>
              <p className="text-xs text-teal-100">
                Use our interactive appointment scheduler to select your treatment, doctor, date, and preferred slot.
              </p>
              <button
                onClick={() => openBookingModal()}
                className="w-full py-3 bg-white/95 text-brand-800 font-bold text-sm rounded-xl shadow-md hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Open Appointment Scheduler
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
