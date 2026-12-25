import React, { useState, useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2, Car, Navigation } from 'lucide-react';
import { getPhoneLink, getWhatsAppLink, getEmailLink, getDirectionsLink } from '../utils/ctaUtils';
import { validateContactForm, ValidationErrors } from '../utils/validation';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceCategory: 'General Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Contact & Studio Location | NOIRÉ STUDIO Jhansi";
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: typeof formData) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev: ValidationErrors) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      message: formData.message,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please fill in all required fields accurately.',
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast({
        type: 'success',
        title: 'Message Sent Successfully',
        message: 'Our Concierge will reach out to you via Phone/WhatsApp shortly.',
      });
    }, 800);
  };

  return (
    <div className="py-12 sm:py-16 lg:py-24 bg-noir-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <MapPin className="w-4 h-4 text-gold-400" />
            <span>Jhansi Atelier</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal tracking-tight mb-4">
            Connect with <br />
            <span className="text-gold-gradient italic">Noiré Concierge</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
            Whether booking an executive cut, inquiring about wedding makeup dates, or requesting private salon suite reservations, our front desk team is at your service.
          </p>
        </div>

        {/* 2 Column Layout: Details + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Contact Details & Hours (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-noir-900 border border-gold-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <h3 className="font-serif text-2xl text-ivory-50">
                Salon Information
              </h3>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-semibold tracking-wider text-gold-400">
                    Atelier Address
                  </h4>
                  <p className="text-sm text-ivory-200 mt-1 font-light">
                    {BUSINESS_CONFIG.address.fullAddress}
                  </p>
                  <a
                    href={getDirectionsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 font-semibold uppercase tracking-wider mt-2"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-noir-800">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-semibold tracking-wider text-gold-400">
                    Direct Appointments
                  </h4>
                  <a
                    href={getPhoneLink()}
                    className="text-base text-ivory-100 font-medium hover:text-gold-300 transition-colors block mt-1"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-semibold uppercase tracking-wider mt-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-noir-800">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-semibold tracking-wider text-gold-400">
                    Email Inquiries
                  </h4>
                  <a
                    href={getEmailLink()}
                    className="text-sm text-ivory-200 hover:text-gold-300 transition-colors block mt-1"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-noir-800">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-1 text-xs sm:text-sm">
                  <h4 className="text-xs uppercase font-semibold tracking-wider text-gold-400">
                    Opening Hours
                  </h4>
                  <div className="flex justify-between text-ivory-300 pt-1">
                    <span>Monday – Friday:</span>
                    <span className="text-ivory-100 font-medium">{BUSINESS_CONFIG.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between text-ivory-300">
                    <span>Saturday & Sunday:</span>
                    <span className="text-ivory-100 font-medium">{BUSINESS_CONFIG.hours.weekends}</span>
                  </div>
                  <div className="flex justify-between text-gold-300 font-medium pt-1">
                    <span>Bridal Sessions:</span>
                    <span>24/7 By Appointment</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Parking & Directions Tip */}
            <div className="bg-noir-900 border border-noir-800 rounded-xl p-5 flex items-start gap-3 text-xs text-ivory-300">
              <Car className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-ivory-100 block mb-0.5">Complimentary Valet Parking</strong>
                Dedicated valet parking is available right outside our Civil Lines entrance.
              </div>
            </div>
          </div>

          {/* Form Col (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-noir-900 border border-gold-500/30 rounded-2xl p-6 sm:p-10 shadow-2xl">
              <div className="mb-6">
                <span className="text-xs uppercase font-semibold tracking-[0.2em] text-gold-400 block mb-1">
                  Send A Message
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50">
                  Inquire or Request a Call Back
                </h3>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 border-2 border-gold-400 flex items-center justify-center mx-auto text-gold-300 animate-bounce">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="font-serif text-2xl text-ivory-50">
                    Thank You, {formData.name}!
                  </h4>
                  <p className="text-sm text-ivory-300 max-w-md mx-auto leading-relaxed">
                    We have received your inquiry. A senior concierge specialist will contact you on <strong>{formData.phone}</strong> within 30 minutes during studio hours.
                  </p>
                  <div className="pt-4">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          serviceCategory: 'General Inquiry',
                          message: '',
                        });
                      }}
                    >
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="e.g. Meenakshi Rathore"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="e.g. meenakshi@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                        Inquiry Category
                      </label>
                      <select
                        name="serviceCategory"
                        value={formData.serviceCategory}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none"
                      >
                        <option value="General Inquiry">General Salon Inquiry</option>
                        <option value="Bridal & Pre-Bridal Packages">Bridal & Pre-Bridal Packages</option>
                        <option value="Hair Balayage & Color Correction">Hair Balayage & Color Correction</option>
                        <option value="Groom Wedding Styling">Groom Wedding Styling</option>
                        <option value="Skin & Hydra-Facials">Skin & Hydra-Facials</option>
                        <option value="VIP Privé Membership">VIP Privé Membership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2">
                      Your Message / Preferred Timing *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Tell us about the desired look, wedding date, or specific stylist request..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-noir-850 border border-noir-700 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none resize-none"
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="gold"
                      fullWidth
                      size="lg"
                      disabled={isSubmitting}
                      icon={<Send className="w-4 h-4" />}
                    >
                      {isSubmitting ? 'Transmitting Message...' : 'Send Inquiry To Concierge'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-width Map Section */}
        <div className="rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl h-[420px] bg-noir-900 relative">
          <iframe
            src={BUSINESS_CONFIG.address.embedMapUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="NOIRÉ STUDIO Google Maps Location"
          />
        </div>
      </div>
    </div>
  );
};
