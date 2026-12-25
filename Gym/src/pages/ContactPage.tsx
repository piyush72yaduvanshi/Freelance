import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, ShieldCheck, CheckCircle2, Sparkles, Flame } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business.config';
import { SectionHeading } from '../components/common/SectionHeading';
import { getPhoneUrl, getWhatsAppUrl, getDirectionsUrl, getTrialWhatsAppUrl } from '../utils/cta';
import { validateIndianPhone, validateRequired } from '../utils/validation';
import type { TrialBookingFormData } from '../types';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<TrialBookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    fitnessGoal: 'Build Muscle & Strength',
    preferredSlot: 'Evening Prime (5:30 PM - 7:30 PM)',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredProgram: 'Weight Training & Heavy Iron',
    experienceLevel: 'Beginner (Starting Fresh)',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [passCode, setPassCode] = useState('');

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
    const randomCode = `IDF-JHS-${Math.floor(10000 + Math.random() * 90000)}`;
    setPassCode(randomCode);
    setIsSuccess(true);
  };

  return (
    <div className="py-12 lg:py-16 space-y-16">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Reach Our Jhansi Floor"
          title="Visit Or"
          highlightedWord="Connect With Us"
          subtitle="Walk in for a floor tour, request a free trial pass, or speak with our head coaching panel."
        />
      </div>

      {/* Main Grid: Info Cards + Trial Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Location Card */}
            <div className="glass-card p-6 rounded-2xl border border-iron-800 space-y-3">
              <div className="flex items-center gap-3 text-crimson-500">
                <div className="w-10 h-10 rounded-xl bg-crimson-600/10 border border-crimson-600/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Facility Location
                  </h3>
                  <span className="text-xs text-slate-400">Civil Lines, Jhansi</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {BUSINESS_CONFIG.address.fullFormatted}
              </p>
              <p className="text-xs text-slate-400">
                Landmark: {BUSINESS_CONFIG.address.landmark}
              </p>

              <div className="pt-2">
                <a
                  href={getDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300"
                >
                  <span>Open in Google Maps →</span>
                </a>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-5 rounded-2xl border border-iron-800 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Direct Line</span>
                  <p className="text-xs font-bold text-white mt-0.5">{BUSINESS_CONFIG.contact.phoneFormatted}</p>
                </div>
                <a
                  href={getPhoneUrl()}
                  className="block text-center py-2 px-3 rounded-lg bg-iron-900 border border-iron-800 text-xs font-bold text-slate-200 hover:text-gold-400 transition-colors"
                >
                  Call Reception
                </a>
              </div>

              <div className="glass-card p-5 rounded-2xl border border-iron-800 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">WhatsApp Desk</span>
                  <p className="text-xs font-bold text-white mt-0.5">{BUSINESS_CONFIG.contact.whatsappFormatted}</p>
                </div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center py-2 px-3 rounded-lg bg-green-950/80 border border-green-800 text-xs font-bold text-green-300 hover:bg-green-900 transition-colors"
                >
                  Chat WhatsApp
                </a>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="glass-card p-6 rounded-2xl border border-iron-800 space-y-3">
              <div className="flex items-center gap-3 text-gold-400">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Floor Hours
                  </h3>
                  <span className="text-xs text-slate-400">Monday through Sunday</span>
                </div>
              </div>

              <div className="space-y-2 text-xs divide-y divide-iron-850">
                <div className="flex justify-between pt-2">
                  <span className="text-slate-300">Monday – Friday</span>
                  <span className="font-bold text-white">{BUSINESS_CONFIG.hours.weekdays}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-slate-300">Saturday</span>
                  <span className="font-bold text-white">{BUSINESS_CONFIG.hours.saturday}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-slate-300">Sunday (Recovery/Open Gym)</span>
                  <span className="font-bold text-gold-400">{BUSINESS_CONFIG.hours.sunday}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Trial Pass Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-iron-900/80 border border-iron-750 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gold-500/10 text-gold-400 border border-gold-500/30">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Instant Pass Generator</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white tracking-wide mt-2">
                  Book Your Free 1-Day Trial
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Fill in your details below to generate your official VIP Day Pass for our Jhansi club.
                </p>
              </div>

              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Full Name <span className="text-crimson-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Vikas Upadhyay"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full bg-iron-950 border ${
                        errors.fullName ? 'border-crimson-500' : 'border-iron-750 focus:border-gold-500'
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-crimson-500 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone & Email */}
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
                        } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors`}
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
                        placeholder="e.g. vikas@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Goal & Program */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                        Primary Fitness Goal
                      </label>
                      <select
                        value={formData.fitnessGoal}
                        onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
                        className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-3 text-sm text-white outline-none transition-colors"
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
                        Target Discipline
                      </label>
                      <select
                        value={formData.preferredProgram}
                        onChange={(e) => setFormData({ ...formData, preferredProgram: e.target.value })}
                        className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-3 text-sm text-white outline-none transition-colors"
                      >
                        <option value="Weight Training & Heavy Iron">Weight Training & Heavy Iron</option>
                        <option value="Metabolic Fat Loss & Conditioning">Metabolic Fat Loss & Conditioning</option>
                        <option value="Hypertrophy & Muscle Building">Hypertrophy & Muscle Building</option>
                        <option value="1-on-1 Elite Personal Coaching">1-on-1 Elite Personal Coaching</option>
                        <option value="Functional Conditioning & CrossFit">Functional Conditioning & CrossFit</option>
                        <option value="Iron Community Group Battles">Iron Community Group Battles</option>
                      </select>
                    </div>
                  </div>

                  {/* Slot & Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                        Preferred Time Slot
                      </label>
                      <select
                        value={formData.preferredSlot}
                        onChange={(e) => setFormData({ ...formData, preferredSlot: e.target.value })}
                        className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-3 text-sm text-white outline-none transition-colors"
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
                        className="w-full bg-iron-950 border border-iron-750 focus:border-gold-500 rounded-xl px-3.5 py-3 text-sm text-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Reassurance */}
                  <div className="bg-iron-950/70 p-3.5 rounded-xl border border-iron-800 flex items-center gap-2.5 text-xs text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>Free pass includes floor workout, locker, and 15-min coach consultation.</span>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-sm shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-black" />
                    <span>Generate Free VIP Pass</span>
                  </button>
                </form>
              ) : (
                /* Success Card */
                <div className="space-y-6 text-center animate-fadeIn py-4">
                  <div className="w-16 h-16 bg-green-500/20 border border-green-500/40 rounded-full flex items-center justify-center mx-auto text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h4 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                      Your VIP Workout Pass Is Ready!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Present this pass at reception upon your arrival in Jhansi.
                    </p>
                  </div>

                  {/* Pass Graphic */}
                  <div className="bg-gradient-to-br from-iron-950 via-iron-900 to-iron-950 border-2 border-gold-500/50 rounded-2xl p-6 shadow-2xl text-left space-y-4 relative overflow-hidden">
                    <div className="flex items-center justify-between border-b border-iron-800 pb-3">
                      <div>
                        <span className="font-display text-lg font-bold text-white uppercase tracking-wider block">
                          IRON DISTRICT FITNESS
                        </span>
                        <span className="text-[10px] text-gold-400 uppercase font-semibold">
                          Civil Lines, Jhansi
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-gold-400 bg-gold-500/10 px-2.5 py-1 rounded border border-gold-500/30">
                        {passCode}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase block">Athlete</span>
                        <span className="text-white font-bold">{formData.fullName}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase block">Contact</span>
                        <span className="text-white font-bold">{formData.phone}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase block">Target Slot</span>
                        <span className="text-gold-400 font-bold">{formData.preferredSlot}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase block">Target Date</span>
                        <span className="text-white font-bold">{formData.preferredDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <a
                      href={getTrialWhatsAppUrl(formData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 px-6 rounded-xl bg-green-500 hover:bg-green-400 text-black font-extrabold uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                    >
                      <MessageSquare className="w-4 h-4 text-black" />
                      <span>Confirm With Reception on WhatsApp</span>
                    </a>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      Book Another Pass
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
