import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MessageCircle,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useAppointmentModal } from '../../context/AppointmentModalContext';
import { TREATMENTS } from '../../data/treatments';
import { DOCTORS } from '../../data/doctors';
import { getWhatsAppUrl } from '../../utils';

export const AppointmentModal: React.FC = () => {
  const { isOpen, closeBookingModal, selectedTreatmentId, selectedDoctorId } = useAppointmentModal();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    treatmentId: '',
    doctorId: '',
    preferredDate: '',
    preferredTimeSlot: '11:00 AM - 12:00 PM',
    notes: '',
    isEmergency: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (isOpen) {
      // Set default tomorrow date
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const formattedDate = tomorrow.toISOString().split('T')[0];

      setFormData((prev) => ({
        ...prev,
        treatmentId: selectedTreatmentId || prev.treatmentId || TREATMENTS[0].id,
        doctorId: selectedDoctorId || prev.doctorId || DOCTORS[0].id,
        preferredDate: prev.preferredDate || formattedDate
      }));
      setIsSuccess(false);
      setErrors({});
    }
  }, [isOpen, selectedTreatmentId, selectedDoctorId]);

  if (!isOpen) return null;

  const timeSlots = [
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '05:00 PM - 06:00 PM',
    '06:00 PM - 07:00 PM',
    '07:00 PM - 08:30 PM'
  ];

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name';
    }
    const cleanPhone = formData.phoneNumber.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phoneNumber = 'Please enter a valid 10-digit mobile number';
    }
    if (!formData.preferredDate) {
      errs.preferredDate = 'Please select a date';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate realistic booking submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setConfirmationCode(`CLD-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 900);
  };

  const handleWhatsAppShare = () => {
    const selectedTreat = TREATMENTS.find((t) => t.id === formData.treatmentId)?.title || 'Consultation';
    const selectedDoc = DOCTORS.find((d) => d.id === formData.doctorId)?.name || 'Next Available Doctor';
    const msg = `*Appointment Request - Careline Dental Jhansi*\n\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Phone:* ${formData.phoneNumber}\n` +
      `*Treatment:* ${selectedTreat}\n` +
      `*Doctor:* ${selectedDoc}\n` +
      `*Date:* ${formData.preferredDate}\n` +
      `*Slot:* ${formData.preferredTimeSlot}\n` +
      (formData.notes ? `*Notes:* ${formData.notes}\n` : '') +
      `*Booking Ref:* ${confirmationCode || 'Pending'}`;

    window.open(getWhatsAppUrl(msg), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-sky-700 p-6 sm:p-8 text-white relative">
          <button
            onClick={closeBookingModal}
            className="absolute top-5 right-5 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-teal-200 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fast & Confirmed Scheduling • Civil Lines, Jhansi</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Book Your Dental Appointment
          </h2>
          <p className="text-sm text-teal-50 mt-1 max-w-lg">
            Experience painless, modern dentistry. No advance fee required for demo bookings.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {isSuccess ? (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono font-bold text-xs px-3 py-1 rounded-full">
                  Confirmation Code: {confirmationCode}
                </span>
                <h4 className="text-2xl font-extrabold text-slate-900">
                  Appointment Request Received!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-900">{formData.fullName}</strong>. Our front-desk coordinator in Civil Lines will confirm your preferred slot shortly.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-left text-xs text-slate-700 space-y-2.5 max-w-md mx-auto">
                <div className="flex justify-between border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Treatment:</span>
                  <span className="font-semibold text-slate-900">
                    {TREATMENTS.find((t) => t.id === formData.treatmentId)?.title}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Doctor:</span>
                  <span className="font-semibold text-slate-900">
                    {DOCTORS.find((d) => d.id === formData.doctorId)?.name}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Date & Slot:</span>
                  <span className="font-semibold text-brand-700">
                    {formData.preferredDate} ({formData.preferredTimeSlot})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Clinic Location:</span>
                  <span className="font-semibold text-slate-900 text-right">
                    Elite Medical Plaza, Civil Lines, Jhansi
                  </span>
                </div>
              </div>

              {/* WhatsApp Sync Button */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleWhatsAppShare}
                  className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm via WhatsApp Instant Chat
                </button>
                <button
                  onClick={closeBookingModal}
                  className="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Emergency Alert Checkbox */}
              <div className="flex items-center gap-3 p-3.5 bg-amber-50/80 border border-amber-200 rounded-xl text-xs text-amber-900">
                <input
                  type="checkbox"
                  id="isEmergency"
                  checked={formData.isEmergency}
                  onChange={(e) => setFormData({ ...formData, isEmergency: e.target.checked })}
                  className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500 border-amber-300"
                />
                <label htmlFor="isEmergency" className="cursor-pointer font-medium">
                  <strong>Urgent / Dental Emergency?</strong> (Severe toothache, trauma, or swelling requiring immediate same-day relief).
                </label>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="e.g. Rajesh Sharma"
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
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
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
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>
              </div>

              {/* Treatment & Doctor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Select Treatment / Concern
                  </label>
                  <select
                    value={formData.treatmentId}
                    onChange={(e) => setFormData({ ...formData, treatmentId: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} {t.startingPrice ? `(from ${t.startingPrice})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Doctor
                  </label>
                  <select
                    value={formData.doctorId}
                    onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  >
                    {DOCTORS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.designation.split('&')[0].trim()})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <select
                      value={formData.preferredTimeSlot}
                      onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Additional notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Specific Symptoms / Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Sensitivity in lower molar when drinking cold water..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none"
                />
              </div>

              {/* Trust badges inside modal */}
              <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-brand-600" />
                  <span>100% Sterile Protocol</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-brand-600" />
                  <span>Zero Waiting Time Guarantee</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3 bg-brand-600 hover:bg-brand-700 disabled:opacity-75 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-600/30 flex items-center gap-2 transition-all active:scale-98"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Scheduling...
                    </span>
                  ) : (
                    <>
                      <span>Confirm Appointment Request</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
