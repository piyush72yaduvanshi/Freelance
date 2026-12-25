import React, { useState } from 'react';
import { validateLeadForm, type FormErrors } from '../../utils/validation';
import { useToast } from '../../context/ToastContext';
import { getWhatsAppLink } from '../../utils/cta';
import { Send, CheckCircle2, Shield, Clock, Sparkles, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CounsellingForm: React.FC = () => {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: 'SSC CGL (Tier I & II) Target Batch',
    preferredBatch: 'Morning (07:30 AM - 11:30 AM)',
    targetYear: '2025-2026',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateLeadForm(formData);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Counselling Booked!', 'Your registration for Jhansi campus is confirmed.', 'success');

      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch (e) {}
    }, 600);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8 text-center animate-fadeIn">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-black font-display text-slate-900">
          Counselling & Demo Seat Confirmed!
        </h3>
        <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
          Thank you <strong className="text-slate-900">{formData.name}</strong>. Your inquiry for <strong className="text-brand-primary">{formData.course}</strong> has been logged. Our senior counselor from Elite Chauraha Flagship center will connect on <strong className="text-slate-900">{formData.phone}</strong>.
        </p>

        <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl max-w-md mx-auto text-left text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-500">Selected Batch Timing:</span>
            <span className="font-bold text-slate-900">{formData.preferredBatch}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Campus:</span>
            <span className="font-bold text-slate-900">Main Elite Chauraha Campus, Jhansi</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={getWhatsAppLink(`Hello Vidyarthi Edge, I registered online for ${formData.course} demo class in Jhansi. My name is ${formData.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Connect via WhatsApp Now
          </a>
          <button
            onClick={() => setIsSubmitted(false)}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
          >
            Book Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300 uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Free 2-Day Classroom Demo
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
          Book Free Counselling & Trial Class
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Visit our Jhansi center, interact with faculty, and get complete exam strategy roadmap.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Aman Sharma"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-3.5 py-2.5 text-sm rounded-xl border ${
              errors.name ? 'border-red-400 bg-red-50/50' : 'border-slate-300 focus:border-brand-primary'
            } focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
        </div>

        {/* Mobile Phone */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            WhatsApp / Mobile Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-slate-500 text-sm font-semibold">+91</span>
            <input
              type="tel"
              maxLength={10}
              placeholder="9450012345"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full pl-12 pr-3.5 py-2.5 text-sm rounded-xl border ${
                errors.phone ? 'border-red-400 bg-red-50/50' : 'border-slate-300 focus:border-brand-primary'
              } focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all`}
            />
          </div>
          {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</p>}
        </div>

        {/* Course */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Target Exam / Course <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
          >
            <option value="SSC CGL (Tier I & II) Target Batch">SSC CGL (Tier I & II) Target Batch</option>
            <option value="SSC CHSL (10+2) Ranker Program">SSC CHSL (10+2) Ranker Program</option>
            <option value="Banking Master Batch (IBPS / SBI PO & Clerk)">Banking Master Batch (IBPS / SBI PO & Clerk)</option>
            <option value="UP Police Mahasangram (SI & Constable Special)">UP Police Mahasangram (SI & Constable Special)</option>
            <option value="Railway Mahapack (RRB NTPC, ALP & Tech)">Railway Mahapack (RRB NTPC, ALP & Tech)</option>
            <option value="Defence Warriors (CDS / NDA / AFCAT)">Defence Warriors (CDS / NDA / AFCAT)</option>
            <option value="1-Year Super Foundation (All-in-One Master Program)">1-Year Super Foundation (All-in-One Master Program)</option>
          </select>
          {errors.course && <p className="text-red-500 text-xs mt-1 font-medium">{errors.course}</p>}
        </div>

        {/* Batch Timing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Preferred Batch Timing
            </label>
            <select
              value={formData.preferredBatch}
              onChange={(e) => setFormData({ ...formData, preferredBatch: e.target.value })}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:border-brand-primary focus:outline-none"
            >
              <option value="Morning (07:30 AM - 11:30 AM)">Morning (07:30 AM - 11:30 AM)</option>
              <option value="Mid-Day (12:00 PM - 04:00 PM)">Mid-Day (12:00 PM - 04:00 PM)</option>
              <option value="Evening (03:30 PM - 07:30 PM)">Evening (03:30 PM - 07:30 PM)</option>
              <option value="Weekend Special (Sat & Sun)">Weekend Special (Sat & Sun)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Target Exam Year
            </label>
            <select
              value={formData.targetYear}
              onChange={(e) => setFormData({ ...formData, targetYear: e.target.value })}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:border-brand-primary focus:outline-none"
            >
              <option value="2025-2026">2025 - 2026</option>
              <option value="2026-2027">2026 - 2027</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Questions / Weak Subject Areas (Optional)
          </label>
          <textarea
            rows={3}
            placeholder="Tell us about your previous attempts, weak subjects, or library requirements..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all resize-none"
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-4 rounded-xl bg-brand-primary hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-brand-primary/30 transition-all flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-75"
        >
          {isSubmitting ? (
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Confirm Free Demo Pass & Consultation</span>
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-1">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-600" /> Free 2-Day Trial
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-primary" /> Counselor Call in 15 Mins
          </span>
        </div>
      </form>
    </div>
  );
};
