import React, { useState, useEffect } from 'react';
import { useModal } from '../../context/ModalContext';
import { useToast } from '../../context/ToastContext';
import { validateLeadForm, type FormErrors } from '../../utils/validation';
import { getWhatsAppLink } from '../../utils/cta';
import { X, CheckCircle2, Sparkles, Send, PhoneCall, Shield, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CounsellingModal: React.FC = () => {
  const { isCounsellingOpen, closeCounsellingModal, selectedCourseForCounselling } = useModal();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: '',
    preferredBatch: 'Morning (07:30 AM - 11:30 AM)',
    targetYear: '2025-2026',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (selectedCourseForCounselling) {
      setFormData((prev) => ({ ...prev, course: selectedCourseForCounselling }));
    }
  }, [selectedCourseForCounselling]);

  useEffect(() => {
    if (!isCounsellingOpen) {
      // Reset state after close
      setTimeout(() => {
        setIsSubmitted(false);
        setErrors({});
      }, 300);
    }
  }, [isCounsellingOpen]);

  if (!isCounsellingOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLeadForm({
      name: formData.name,
      phone: formData.phone,
      course: formData.course || 'General Foundation',
      preferredBatch: formData.preferredBatch,
      targetYear: formData.targetYear
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate fast processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Registration Confirmed!', 'Our senior academic counselor in Jhansi will call you within 15 minutes.', 'success');

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Confetti fallback
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-5 sm:p-6 relative">
          <button
            onClick={closeCounsellingModal}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3 text-amber-300" /> Free 2-Day Demo Class & Counselling
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white">
            Book Your Free Counselling Session
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Get personalized roadmap, syllabus breakdown & meet top faculties at our Jhansi campus.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6">
          {isSubmitted ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-900 font-display">
                Demo Seat Reserved Successfully!
              </h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-sm mx-auto">
                Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your demo pass has been generated. Our academic mentor from Elite Chauraha center will call you on <span className="font-semibold text-slate-900">{formData.phone}</span> shortly.
              </p>

              <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs space-y-2">
                <div className="flex items-center justify-between text-slate-600">
                  <span className="font-medium">Preferred Course:</span>
                  <span className="font-bold text-slate-900">{formData.course || 'Selected Program'}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span className="font-medium">Batch Timing:</span>
                  <span className="font-bold text-slate-900">{formData.preferredBatch}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span className="font-medium">Venue:</span>
                  <span className="font-bold text-brand-primary">Elite Chauraha Flagship Campus, Jhansi</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppLink(`Hello Vidyarthi Edge, I just booked a demo session for ${formData.name} for ${formData.course}. Please confirm my timing.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <PhoneCall className="w-4 h-4" /> Send on WhatsApp Now
                </a>
                <button
                  onClick={closeCounsellingModal}
                  className="py-3 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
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

              {/* Target Course */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Target Exam / Course <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                >
                  <option value="">Select your target exam</option>
                  <option value="SSC CGL (Tier I & II) Target Batch">SSC CGL (Tier I & II) Target Batch</option>
                  <option value="SSC CHSL (10+2) Ranker Batch">SSC CHSL (10+2) Ranker Batch</option>
                  <option value="Banking Master Batch (IBPS/SBI PO & Clerk)">Banking Master Batch (IBPS/SBI PO & Clerk)</option>
                  <option value="UP Police Mahasangram (SI & Constable)">UP Police Mahasangram (SI & Constable)</option>
                  <option value="Railway Mahapack (RRB NTPC / ALP)">Railway Mahapack (RRB NTPC / ALP)</option>
                  <option value="Defence Warriors (CDS / NDA / AFCAT)">Defence Warriors (CDS / NDA / AFCAT)</option>
                  <option value="1-Year Super Foundation Batch (All Exams)">1-Year Super Foundation Batch (All Exams)</option>
                </select>
                {errors.course && <p className="text-red-500 text-xs mt-1 font-medium">{errors.course}</p>}
              </div>

              {/* Batch Timing Preference */}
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

              {/* Optional Query / Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Any specific question or weak subject? (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Weak in Maths calculation, need library seat"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-brand-primary focus:outline-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3 px-4 rounded-xl bg-brand-primary hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-brand-primary/30 transition-all flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-75"
              >
                {isSubmitting ? (
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Confirm Free Demo Pass</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-600" /> 100% Free & No Obligation
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-primary" /> Instant Confirmation
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
