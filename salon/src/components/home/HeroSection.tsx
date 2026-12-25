import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { useBookingModal } from '../../context/BookingContext';
import { Button } from '../common/Button';

export const HeroSection: React.FC = () => {
  const { openBooking } = useBookingModal();

  return (
    <section className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center justify-center overflow-hidden bg-noir-950">
      {/* Background Editorial Visual with Deep Gradient Mask */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85"
          alt="NOIRÉ STUDIO Luxury Salon Jhansi"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transform motion-safe:animate-pulse transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-950 via-noir-950/80 to-noir-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-noir-950 via-noir-950/70 to-transparent" />
        {/* Soft Gold Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content (Left 8 cols) */}
          <div className="lg:col-span-8 text-left space-y-6">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Civil Lines • Jhansi’s Premier Luxury Unisex Atelier</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-ivory-50 tracking-tight leading-[1.08]">
              Modern Beauty. <br />
              <span className="text-gold-gradient italic font-serif">
                Personal Style.
              </span>
            </h1>

            {/* Tagline & Subtitle */}
            <p className="text-lg sm:text-xl text-ivory-200/90 font-light max-w-2xl leading-relaxed">
              Step into an enclave of Parisian craftsmanship in Jhansi. Tailored precision hair design, hand-painted balayage, clinical hydra-facials, and royal Bundelkhand bridal transformations.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Button
                variant="gold"
                size="lg"
                onClick={() => openBooking()}
                icon={<Sparkles className="w-4 h-4" />}
              >
                Book Appointment
              </Button>

              <Link to="/services">
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Explore Services
                </Button>
              </Link>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-8 border-t border-noir-800/80 flex flex-wrap items-center gap-6 text-xs text-ivory-400">
              <div className="flex items-center gap-2">
                <div className="flex text-gold-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <span className="text-ivory-200 font-medium">4.9★ Rated on Google (450+ Reviews)</span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>100% Single-Use Hygiene Protocol</span>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-300 font-medium">Accepting Bookings Today</span>
              </div>
            </div>
          </div>

          {/* Right Floating Editorial Card (4 cols) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/30 to-amber-600/30 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition duration-1000" />

              <div className="relative bg-noir-900/90 border border-gold-500/30 p-6 rounded-xl backdrop-blur-xl shadow-2xl space-y-5">
                <div className="relative h-64 rounded-lg overflow-hidden border border-noir-750">
                  <img
                    src="https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=800&q=80"
                    alt="Bridal Couture Noiré"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-noir-950/80 backdrop-blur-md border border-gold-500/40 text-[10px] uppercase font-bold text-gold-300 tracking-wider">
                    Bridal Spotlight
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold-400 font-semibold block">
                    Royal Jhansi Experience
                  </span>
                  <h3 className="font-serif text-xl text-ivory-50 mt-1">
                    Signature HD Airbrush & Pre-Bridal Rituals
                  </h3>
                  <p className="text-xs text-ivory-300/80 mt-1.5 font-light">
                    Exclusive private vanity suite with champagne coffee & dedicated master artist.
                  </p>
                </div>

                <div className="pt-2 border-t border-noir-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-ivory-400 block">Package Starts</span>
                    <span className="text-base font-bold text-gold-300 font-mono">₹18,000</span>
                  </div>

                  <button
                    onClick={() => openBooking('Signature HD & Airbrush Bridal Makeup')}
                    className="px-4 py-2 bg-gold-500 hover:bg-gold-400 text-noir-950 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
                  >
                    Reserve Date
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
