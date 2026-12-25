import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Sparkles, CheckCircle2, MessageSquare, Scissors, ShieldCheck } from 'lucide-react';
import { useBookingModal } from '../../context/BookingContext';
import { useToast } from '../../context/ToastContext';
import { SERVICES_DATA } from '../../data/servicesData';
import { TEAM_DATA } from '../../data/teamData';
import { BUSINESS_CONFIG } from '../../config/businessConfig';
import { validateBookingForm, ValidationErrors } from '../../utils/validation';
import { getBookingWhatsAppLink } from '../../utils/ctaUtils';
import { Button } from '../common/Button';

const TIME_SLOTS = [
  '10:30 AM',
  '11:45 AM',
  '01:00 PM',
  '02:30 PM',
  '03:45 PM',
  '05:00 PM',
  '06:15 PM',
  '07:30 PM'
];

export const BookingModal: React.FC = () => {
  const { isOpen, preselectedService, preselectedStylist, closeBooking } = useBookingModal();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    stylist: '',
    date: '',
    time: '',
    notes: '',
    guests: 1,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState('');

  useEffect(() => {
    if (isOpen) {
      // Get today's date in YYYY-MM-DD
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        name: '',
        phone: '',
        service: preselectedService || (SERVICES_DATA[0]?.title ?? ''),
        stylist: preselectedStylist || '',
        date: today,
        time: '03:00 PM',
        notes: '',
        guests: 1,
      });
      setErrors({});
      setIsSuccess(false);
    }
  }, [isOpen, preselectedService, preselectedStylist]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      date: formData.date,
      time: formData.time,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({
        type: 'error',
        title: 'Incomplete Booking',
        message: 'Please review the highlighted fields in the form.',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury appointment confirmation
    setTimeout(() => {
      const generatedId = `NOIRE-JH-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingId(generatedId);
      setIsSubmitting(false);
      setIsSuccess(true);
      showToast({
        type: 'success',
        title: 'Appointment Reserved!',
        message: `Booking #${generatedId} confirmed. We look forward to hosting you at our Civil Lines studio.`,
      });
    }, 900);
  };

  const todayString = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-noir-950/80 backdrop-blur-md transition-opacity duration-300">
      <div 
        className="relative w-full max-w-2xl bg-noir-900 border border-gold-500/30 rounded-lg shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-noir-900 via-noir-850 to-noir-900 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400 block">
                VIP Concierge Reservation
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-ivory-50">
                {isSuccess ? 'Reservation Confirmed' : 'Book Your Salon Ritual'}
              </h3>
            </div>
          </div>

          <button
            onClick={closeBooking}
            className="text-ivory-400 hover:text-gold-300 p-2 rounded-full hover:bg-noir-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {isSuccess ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-gold-500/20 border-2 border-gold-400 flex items-center justify-center mx-auto mb-4 text-gold-300 animate-bounce">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <span className="inline-block px-3 py-1 bg-gold-500/15 border border-gold-500/40 text-gold-300 text-xs font-mono tracking-wider rounded-full mb-3">
                Booking ID: {bookingId}
              </span>

              <h4 className="font-serif text-2xl text-ivory-50 mb-2">
                Thank You, {formData.name}!
              </h4>
              <p className="text-sm text-ivory-300 max-w-md mx-auto mb-6 leading-relaxed">
                Your appointment for <strong className="text-gold-300">{formData.service}</strong> has been received for{' '}
                <strong className="text-gold-300">{formData.date}</strong> at <strong className="text-gold-300">{formData.time}</strong>.
              </p>

              <div className="p-4 rounded-md bg-noir-850 border border-noir-750 text-left mb-6 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between py-1 border-b border-noir-750">
                  <span className="text-ivory-400">Salon Location:</span>
                  <span className="text-ivory-100 font-medium text-right">Civil Lines (Near Elite Crossing), Jhansi</span>
                </div>
                <div className="flex justify-between py-1 border-b border-noir-750">
                  <span className="text-ivory-400">Contact Number:</span>
                  <span className="text-ivory-100 font-medium">{formData.phone}</span>
                </div>
                {formData.stylist && (
                  <div className="flex justify-between py-1 border-b border-noir-750">
                    <span className="text-ivory-400">Requested Master:</span>
                    <span className="text-gold-300 font-medium">{formData.stylist}</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-ivory-400">Studio Hours:</span>
                  <span className="text-ivory-100 font-medium">{BUSINESS_CONFIG.hours.weekdays}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={getBookingWhatsAppLink({
                    name: formData.name,
                    phone: formData.phone,
                    service: formData.service,
                    date: formData.date,
                    time: formData.time,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs sm:text-sm uppercase tracking-wider transition-colors shadow-lg"
                >
                  <MessageSquare className="w-4 h-4" />
                  Instant WhatsApp Confirmation
                </a>

                <Button variant="secondary" onClick={closeBooking}>
                  Done & Close
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                  1. Select Experience / Service *
                </label>
                <div className="relative">
                  <Scissors className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none transition-colors"
                  >
                    <optgroup label="Packages & Signature Rituals">
                      <option value="Essential Package (₹2,999)">Essential Package (₹2,999)</option>
                      <option value="Premium Transformation Package (₹6,499)">Premium Transformation Package (₹6,499)</option>
                      <option value="Signature Haute Couture Package (₹11,999)">Signature Haute Couture Package (₹11,999)</option>
                      <option value="Royal Bridal Suite Package (₹29,999)">Royal Bridal Suite Package (₹29,999)</option>
                    </optgroup>
                    <optgroup label="Individual Salon Services">
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={`${srv.title} (₹${srv.price.toLocaleString('en-IN')})`}>
                          {srv.title} — ₹{srv.price.toLocaleString('en-IN')}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
                {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
              </div>

              {/* Guest & Stylist Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ivory-300 mb-2">
                    Preferred Master Stylist (Optional)
                  </label>
                  <select
                    name="stylist"
                    value={formData.stylist}
                    onChange={handleChange}
                    className="w-full px-3.5 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                  >
                    <option value="">Any Available Senior Specialist</option>
                    {TEAM_DATA.map((stylist) => (
                      <option key={stylist.id} value={stylist.name}>
                        {stylist.name} ({stylist.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ivory-300 mb-2">
                    Guests Attending
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-3.5 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                  >
                    <option value={1}>1 Guest (Single Booking)</option>
                    <option value={2}>2 Guests (Couple / Duo)</option>
                    <option value={3}>3 Guests (Family / Friends)</option>
                    <option value={4}>4+ Guests (Bridal Party)</option>
                  </select>
                </div>
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      name="date"
                      min={todayString}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                    />
                  </div>
                  {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                    Preferred Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                </div>
              </div>

              {/* Name & Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Radhika Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                    />
                  </div>
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                    Mobile Phone (WhatsApp) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                    />
                  </div>
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ivory-300 mb-2">
                  Special Notes or Bridal Requirements (Optional)
                </label>
                <textarea
                  name="notes"
                  rows={2}
                  placeholder="e.g. Wedding date in November, sensitive scalp, need champagne vanity room..."
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none resize-none"
                />
              </div>

              {/* Security & Cleanliness Guarantee */}
              <div className="flex items-center gap-2 text-xs text-ivory-400 bg-noir-850/60 p-3 rounded border border-noir-750">
                <ShieldCheck className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>100% Autoclave Sterilized • 0-Cancellation Penalty • Free Valet Parking</span>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="gold"
                  fullWidth
                  size="lg"
                  disabled={isSubmitting}
                  icon={<Sparkles className="w-4 h-4" />}
                >
                  {isSubmitting ? 'Securing VIP Reservation...' : 'Confirm Appointment'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
