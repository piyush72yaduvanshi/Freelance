import React, { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Sparkles, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useBookingModal } from '../context/BookingContext';
import { Button } from '../components/common/Button';

export const AboutPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Our Philosophy & Story | NOIRÉ STUDIO Jhansi";
  }, []);

  return (
    <div className="py-12 sm:py-16 lg:py-24 bg-noir-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>The Atelier Philosophy</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal tracking-tight mb-4">
            Your Style. <br />
            <span className="text-gold-gradient italic">Refined with Mastery.</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
            Founded with a singular conviction: that the residents, brides, and professionals of Jhansi deserve an uncompromising, editorial salon experience on par with South Mumbai, London, and Paris.
          </p>
        </div>

        {/* The Story & Visual Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold block">
              The Genesis
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ivory-50 leading-snug">
              Elevating Salon Craft into an Art Form in Jhansi
            </h2>

            <p className="text-sm sm:text-base text-ivory-300 font-light leading-relaxed">
              For decades, clients in Jhansi had to travel to Delhi, Lucknow, or Mumbai to access authentic Kérastase caviar rituals, high-end French balayage, or genuine Temptu Airbrush bridal makeup.
            </p>

            <p className="text-sm sm:text-base text-ivory-300 font-light leading-relaxed">
              NOIRÉ STUDIO was established in Civil Lines to bridge this gap. We created a sanctuary of quiet luxury where state-of-the-art Italian styling chairs, medical-grade sterilizers, and master artists combine to provide a transformative sensory experience.
            </p>

            <div className="pt-2 flex items-center gap-6 text-gold-300 font-mono text-sm font-semibold">
              <div>
                <span className="text-2xl font-bold block text-ivory-50 font-serif">4.9★</span>
                <span className="text-xs text-ivory-400 font-sans uppercase font-normal">Google Rating</span>
              </div>
              <div className="h-8 w-[1px] bg-noir-800" />
              <div>
                <span className="text-2xl font-bold block text-ivory-50 font-serif">8,500+</span>
                <span className="text-xs text-ivory-400 font-sans uppercase font-normal">Clients Styled</span>
              </div>
              <div className="h-8 w-[1px] bg-noir-800" />
              <div>
                <span className="text-2xl font-bold block text-ivory-50 font-serif">100%</span>
                <span className="text-xs text-ivory-400 font-sans uppercase font-normal">Hygiene Protocol</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80"
                alt="Noiré Studio Interior Jhansi"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-noir-900/90 backdrop-blur-md border border-gold-500/30 text-xs text-ivory-200">
                <span className="text-gold-300 font-semibold uppercase tracking-wider block mb-1">
                  Atelier Architecture
                </span>
                Custom acoustic dampening, private VIP washrooms, and espresso lounge in Civil Lines.
              </div>
            </div>
          </div>
        </div>

        {/* 4 Brand Pillars Grid */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold block mb-2">
              Our Core Commitments
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-ivory-50">
              The Four Pillars of Noiré Studio
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_CONFIG.brandPillars.map((pillar: { title: string; desc: string }, idx: number) => (
              <div
                key={pillar.title}
                className="bg-noir-900 border border-noir-800 hover:border-gold-500/40 p-6 sm:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <span className="font-mono text-xs text-gold-400 font-bold block mb-4">
                    0{idx + 1}
                  </span>
                  <h4 className="font-serif text-xl text-ivory-50 mb-3">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-ivory-300/80 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hygiene Guarantee */}
        <div className="bg-gradient-to-r from-noir-900 via-noir-850 to-noir-900 border border-gold-500/30 rounded-3xl p-8 sm:p-12 mb-20 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Hospital-Grade Sterilization Protocols</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-ivory-50">
                100% Single-Use Disposables & Autoclave Security
              </h3>
              <p className="text-sm sm:text-base text-ivory-300 font-light leading-relaxed">
                We believe true luxury begins with safety. Every client receives sealed single-use cape sets, freshly laundered towels, and metal precision instruments sterilized under high-pressure medical autoclaves at 134°C.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-ivory-200">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                  Sealed Single-Use Manicure Kits
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                  Medical UV-C Brush Sanitization
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                  Zero Chemical Re-Bottling
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 text-center lg:text-right">
              <Button
                variant="gold"
                size="lg"
                onClick={() => openBooking()}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Experience Noiré Studio
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
