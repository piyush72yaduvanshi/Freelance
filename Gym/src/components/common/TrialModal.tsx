import React, { useState } from 'react';
import { X, Flame, CheckCircle2, ShieldCheck, Dumbbell, Calendar, Clock, Sparkles, MessageSquare } from 'lucide-react';
import { validateIndianPhone, validateRequired } from '../../utils/validation';
import { getTrialWhatsAppUrl } from '../../utils/cta';
import type { TrialBookingFormData } from '../../types';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  isOpen,
  onClose,
  defaultProgram = 'Weight Training & Heavy Iron',
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState<TrialBookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    fitnessGoal: 'Build Muscle & Strength',
    preferredSlot: 'Evening (5:30 PM - 7:30 PM)',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredProgram: defaultProgram,
    experienceLevel: 'Beginner (Starting Fresh)',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passCode, setPassCode] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!validateRequired(formData.fullName)) {
      newErrors.fullName = 'Please enter your full name.';
    }
    if (!validateIndianPhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    // Generate unique fictional demo pass code
    const randomCode = `IDF-JHS-${Math.floor(10000 + Math.random() * 90000)}`;
    setPassCode(randomCode);
    setStep('success');
  };

  const handleReset = () => {
    setStep('form');
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      fitnessGoal: 'Build Muscle & Strength',
      preferredSlot: 'Evening (5:30 PM - 7:30 PM)',
      preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      preferredProgram: defaultProgram,
      experienceLevel: 'Beginner (Starting Fresh)',
      notes: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-xl bg-iron-900 border border-iron-750 rounded-2xl shadow-2xl overflow-hidden text-slate-100">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-iron-950 via-iron-900 to-iron-950 border-b border-iron-800 p-5 sm:p-6 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white tracking-wide">
                  Claim Free 1-Day Trial Pass
                </h3>
                <span className="bg-gold-500/20 text-gold-400 border border-gold-500/30 text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase">
                  100% Free
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Full floor access • 1-on-1 Body Analysis • Zero commitment
              </p>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-iron-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 max-h-[75vh] overflow-y-auto">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Full Name <span className="text-crimson-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full bg-iron-950 border ${
                    errors.fullName ? 'border-crimson-500' : 'border-iron-750 focus:border-gold-500'
                  } rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors`}
                />
                {errors.fullName && (
                  <p className="text-xs text-crimson-500 mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Phone & Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    WhatsApp / Phone <span className="text-crimson-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full bg-iron-950 border ${
                      errors.phone ? 'border-crimson-500' : 'border-iron-750 focus:border-gold-500'
                    } rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-crimson-500 mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Email Address <span className="text-slate-500">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Goal & Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Primary Fitness Goal
                  </label>
                  <select
                    value={formData.fitnessGoal}
                    onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
                    className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                  >
                    <option value="Build Muscle & Strength">Build Muscle & Strength</option>
                    <option value="Rapid Fat Loss & Shred">Rapid Fat Loss & Shred</option>
                    <option value="Powerlifting & Heavy Lifts">Powerlifting & Heavy Lifts</option>
                    <option value="Functional Turf & Stamina">Functional Turf & Stamina</option>
                    <option value="General Health & Mobility">General Health & Mobility</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Gym Experience Level
                  </label>
                  <select
                    value={formData.experienceLevel}
                    onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                    className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                  >
                    <option value="Beginner (Starting Fresh)">Beginner (Starting Fresh)</option>
                    <option value="Intermediate (6-24 Months)">Intermediate (6-24 Months)</option>
                    <option value="Advanced (2+ Years Lifting)">Advanced (2+ Years Lifting)</option>
                  </select>
                </div>
              </div>

              {/* Time Slot & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Preferred Workout Slot
                  </label>
                  <select
                    value={formData.preferredSlot}
                    onChange={(e) => setFormData({ ...formData, preferredSlot: e.target.value })}
                    className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                  >
                    <option value="Early Morning (5:30 AM - 7:30 AM)">Early Morning (5:30 AM - 7:30 AM)</option>
                    <option value="Mid Morning (7:30 AM - 10:00 AM)">Mid Morning (7:30 AM - 10:00 AM)</option>
                    <option value="Evening Prime (5:30 PM - 7:30 PM)">Evening Prime (5:30 PM - 7:30 PM)</option>
                    <option value="Late Night (7:30 PM - 10:00 PM)">Late Night (7:30 PM - 10:00 PM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Preferred Visit Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Reassurance notes */}
              <div className="bg-iron-950/60 p-3 rounded-xl border border-iron-800 flex items-center gap-2.5 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Zero registration fee. Bring sports shoes, gym wear, and valid ID.</span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Generate My Free VIP Trial Pass</span>
              </button>
            </form>
          ) : (
            /* Success State - VIP Pass Card */
            <div className="space-y-6 text-center animate-fadeIn">
              <div className="w-16 h-16 bg-green-500/20 border border-green-500/40 rounded-full flex items-center justify-center mx-auto text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold uppercase text-white tracking-wide">
                  VIP Workout Pass Activated!
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  We look forward to hosting you at Iron District Fitness Jhansi.
                </p>
              </div>

              {/* Simulated Pass Graphic */}
              <div className="relative bg-gradient-to-br from-iron-950 via-iron-900 to-iron-950 border-2 border-gold-500/40 rounded-2xl p-5 shadow-2xl text-left overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-iron-800 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-gold-400" />
                    <span className="font-display text-base font-bold text-white uppercase tracking-wider">
                      IRON DISTRICT JHANSI
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-gold-400 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/30">
                    {passCode}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 uppercase tracking-wider text-[10px] block">Guest Athlete</span>
                    <span className="text-white font-semibold">{formData.fullName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase tracking-wider text-[10px] block">Contact</span>
                    <span className="text-white font-semibold">{formData.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase tracking-wider text-[10px] block">Selected Slot</span>
                    <span className="text-gold-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gold-400" />
                      {formData.preferredSlot.split('(')[0]}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase tracking-wider text-[10px] block">Scheduled Date</span>
                    <span className="text-white font-semibold flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {formData.preferredDate}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-iron-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Location: Elite Crossing, Civil Lines</span>
                  <span className="text-green-400 font-medium">Valid for 1 Entry</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <a
                  href={getTrialWhatsAppUrl(formData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-green-500 hover:bg-green-400 text-black font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-black" />
                  <span>Send Pass to Reception via WhatsApp</span>
                </a>

                <button
                  onClick={handleReset}
                  className="w-full py-2.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Done / Close Pass
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
