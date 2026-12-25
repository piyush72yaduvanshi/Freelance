import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { BUSINESS_CONFIG } from '../../config/businessConfig';
import { MapPin, Clock, Phone, MessageSquare, Car, Sparkles, Navigation } from 'lucide-react';
import { getPhoneLink, getWhatsAppLink, getDirectionsLink } from '../../utils/ctaUtils';
import { useBookingModal } from '../../context/BookingContext';
import { Button } from '../common/Button';

export const LocationHoursSection: React.FC = () => {
  const { openBooking } = useBookingModal();

  return (
    <section className="py-20 lg:py-28 bg-noir-900/80 relative border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit The Atelier"
          title="Location & Hours"
          subtitle="Centrally located in the heart of Civil Lines, Jhansi. Featuring private styling lounges, dedicated bridal vanity rooms, and valet parking."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-12 items-stretch">
          {/* Info Details (5 cols) */}
          <div className="lg:col-span-5 bg-noir-950 border border-gold-500/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-ivory-50">Salon Address</h4>
                  <p className="text-sm text-ivory-300 font-light mt-1">
                    {BUSINESS_CONFIG.address.street}
                  </p>
                  <p className="text-xs text-gold-300/90 font-medium">
                    {BUSINESS_CONFIG.address.landmark}
                  </p>
                  <p className="text-xs text-ivory-400">
                    {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state} — {BUSINESS_CONFIG.address.pincode}
                  </p>
                  <a
                    href={getDirectionsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 font-semibold uppercase tracking-wider mt-2.5"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get GPS Directions</span>
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-noir-850">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <h4 className="font-serif text-lg text-ivory-50">Atelier Timings</h4>
                  <div className="flex justify-between text-xs sm:text-sm py-1 border-b border-noir-850">
                    <span className="text-ivory-400">Monday – Friday:</span>
                    <span className="text-ivory-100 font-medium">{BUSINESS_CONFIG.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm py-1 border-b border-noir-850">
                    <span className="text-ivory-400">Saturday & Sunday:</span>
                    <span className="text-ivory-100 font-medium">{BUSINESS_CONFIG.hours.weekends}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm py-1">
                    <span className="text-ivory-400">Bridal Dressing:</span>
                    <span className="text-gold-300 font-medium">{BUSINESS_CONFIG.hours.bridalHours}</span>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="pt-4 border-t border-noir-850">
                <h5 className="text-xs uppercase font-semibold tracking-wider text-gold-400 mb-3">
                  Guest Amenities
                </h5>
                <div className="grid grid-cols-2 gap-2 text-xs text-ivory-300">
                  <div className="flex items-center gap-2">
                    <Car className="w-3.5 h-3.5 text-gold-400" />
                    <span>Valet Parking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span>Private VIP Lounge</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gold-400">☕</span>
                    <span>Espresso & Green Tea</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gold-400">📶</span>
                    <span>High-Speed Wi-Fi</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="pt-6 border-t border-noir-850 space-y-3">
              <Button
                variant="gold"
                fullWidth
                size="md"
                onClick={() => openBooking()}
                icon={<Sparkles className="w-4 h-4" />}
              >
                Reserve Appointment Now
              </Button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={getPhoneLink()}
                  className="flex items-center justify-center gap-2 py-3 rounded bg-noir-850 hover:bg-noir-800 text-ivory-100 border border-noir-750 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  Call Front Desk
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded bg-emerald-950/50 hover:bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Map (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-gold-500/30 shadow-2xl relative min-h-[380px] lg:min-h-full bg-noir-950">
            <iframe
              src={BUSINESS_CONFIG.address.embedMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="NOIRÉ STUDIO Salon Jhansi Location Map"
              className="w-full h-full min-h-[400px]"
            />
            <div className="absolute top-4 left-4 z-10 bg-noir-950/90 backdrop-blur-md border border-gold-500/40 px-4 py-2.5 rounded-lg shadow-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-gold-300 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>NOIRÉ STUDIO • Civil Lines, Jhansi</span>
              </div>
              <p className="text-[11px] text-ivory-400 mt-0.5">
                Opp. Circuit House, Near Elite Crossing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
