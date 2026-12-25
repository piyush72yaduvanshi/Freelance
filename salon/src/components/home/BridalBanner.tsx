import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Crown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useBookingModal } from '../../context/BookingContext';
import { Button } from '../common/Button';

export const BridalBanner: React.FC = () => {
  const { openBooking } = useBookingModal();

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-noir-950 via-noir-900 to-noir-950 relative overflow-hidden border-y border-gold-500/20">
      {/* Editorial Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Imagery Grid (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-60 sm:h-72 rounded-xl overflow-hidden border border-gold-500/30 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=800&q=80"
                  alt="Royal Bridal Makeup Jhansi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-gold-300">
                  Royal HD Bridal
                </span>
              </div>

              <div className="h-44 sm:h-52 rounded-xl overflow-hidden border border-noir-750 relative group">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                  alt="Engagement Glamour Makeover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-ivory-200">
                  Engagement & Sangeet
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="h-44 sm:h-52 rounded-xl overflow-hidden border border-noir-750 relative group">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                  alt="The Maharaja Groom Makeover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-gold-300">
                  The Maharaja Groom
                </span>
              </div>

              <div className="h-60 sm:h-72 rounded-xl overflow-hidden border border-gold-500/30 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
                  alt="Pre-Bridal Radiance Ritual"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-ivory-200">
                  3-Day Pre-Bridal Rituals
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Bridal Pitch (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em]">
              <Crown className="w-3.5 h-3.5 text-gold-400" />
              <span>Dedicated Wedding Wing</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory-50 leading-tight">
              The Royal Bundelkhand <br />
              <span className="text-gold-gradient italic">Bridal & Groom Suite</span>
            </h2>

            <p className="text-base sm:text-lg text-ivory-200/90 font-light leading-relaxed">
              Your wedding is a once-in-a-lifetime milestone. At Noiré Studio, our Master Artists combine Temptu Airbrush longevity with timeless heritage elegance to ensure you look breathtaking from every angle in 4K photography.
            </p>

            {/* Inclusions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
              {[
                'Private Champagne Vanity Lounge for Bride & Family',
                '24-Hour Sweat & Tear Resistant HD Airbrush Base',
                'Pre-Bridal Hammam Polish, Diamond Hydra-Facial & De-Tan',
                'Precision Safa Tying & HD Camera Skin Prep for Groom',
                'Bespoke Saree/Lehenga Draping & Jewelry Setting',
                'On-Site / Destination Wedding Availability',
              ].map((point, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ivory-300">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Button
                variant="gold"
                size="lg"
                onClick={() => openBooking('Royal Bridal Suite Package (₹29,999)')}
                icon={<Sparkles className="w-4 h-4" />}
              >
                Book Bridal Consultation
              </Button>

              <Link to="/bridal">
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  View Full Bridal Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
