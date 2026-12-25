import React, { useEffect } from 'react';
import { Crown, Sparkles, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { useBookingModal } from '../context/BookingContext';
import { getWhatsAppLink } from '../utils/ctaUtils';
import { Button } from '../components/common/Button';

export const BridalPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Royal Bridal & Groom Suite | NOIRÉ STUDIO Jhansi";
  }, []);

  const bridalPillars = [
    {
      title: "Signature HD & Airbrush Makeup",
      price: "From ₹18,000",
      image: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=800&q=80",
      desc: "Flawless, lightweight Temptu Airbrush formulation engineered to withstand 18 hours of camera flashes, emotional moments, and ceremony heat without cakey buildup.",
      features: [
        "Pre-makeup skin diagnostic & lymphatic drainage prep",
        "Airbrush silicone base for 24H waterproof wear",
        "3D Silk mink eyelash placement & lens styling",
        "Intricate royal hair architecture with authentic fresh floral setting",
        "Royal Lehenga & Dupatta pinning with jewellery anchoring"
      ]
    },
    {
      title: "Royal Pre-Bridal 3-Day Rituals",
      price: "From ₹24,500",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      desc: "A bespoke head-to-toe rejuvenation protocol starting 2-3 weeks before the wedding to ensure unmatched radiance and deep relaxation.",
      features: [
        "Full Body Saffron & Almond Turkish Hammam Polish",
        "Noiré 9-Step 24K Gold Hydra-Facial & Eye Contour Lift",
        "Full Body RICA Brazilian Waxing & De-Tan Therapy",
        "Kérastase Caviar Hair Spa & Molecular Bond Repair",
        "Luxury Spa Manicure & Pedicure with Gel Extensions"
      ]
    },
    {
      title: "Engagement, Cocktail & Sangeet Makeovers",
      price: "From ₹9,500",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      desc: "Versatile editorial soft-glam or bold smoky eyes paired with modern textured Hollywood waves, mermaid braids, or romantic textured updos.",
      features: [
        "Customized eye artistry tailored to outfit colors",
        "Luminous glass-skin radiant complexion finish",
        "Draping assistance for Gowns, Lehengas, and Sarees",
        "High-definition photo & flash-safe makeup"
      ]
    },
    {
      title: "The Maharaja Groom Styling Suite",
      price: "From ₹8,500",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      desc: "Dedicated grooming protocol for the groom: discreet anti-shine camera skin correction, beard architecture, haircut, and attire support.",
      features: [
        "Anti-glare camera finish with subtle tone evening",
        "Artisanal hot-towel straight razor beard contouring",
        "Executive master haircut & charcoal scalp detox",
        "De-stress head, neck & shoulder pressure point massage",
        "Professional Safa (Turban) tying and stole draping"
      ]
    }
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-24 bg-noir-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Crown className="w-4 h-4 text-gold-400" />
            <span>The Wedding Atelier</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal tracking-tight mb-4">
            Timeless Heritage. <br />
            <span className="text-gold-gradient italic">Royal Jhansi Weddings.</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
            From intimate engagement soirées to majestic 3-day royal weddings across Bundelkhand, our master bridal artists create unforgettable looks tailored to your heritage jewelry, lehenga tones, and personal style.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Button
              variant="gold"
              size="lg"
              onClick={() => openBooking('Royal Bridal Consultation')}
              icon={<Sparkles className="w-4 h-4" />}
            >
              Book Bridal Consultation & Trial
            </Button>
            <a
              href={getWhatsAppLink('Hello Ananya & Noiré Bridal Team, I would like to inquire about bridal dates and package availability in Jhansi.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-sm bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-300 border border-emerald-500/30 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Direct WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        {/* 4 Dedicated Bridal Pillars */}
        <div className="space-y-16 mb-24">
          {bridalPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-3xl bg-noir-900 border border-gold-500/20 shadow-2xl ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Col (5 cols) */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-gold-500/30 shadow-2xl group">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="px-3 py-1 bg-noir-950/85 backdrop-blur-md rounded border border-gold-500/40 text-gold-300 text-xs font-mono font-bold">
                      {pillar.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Text Info Col (7 cols) */}
              <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-xs uppercase font-semibold tracking-[0.2em] text-gold-400 block">
                  Category {idx + 1} of 4
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-ivory-50">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-ivory-300 font-light leading-relaxed">
                  {pillar.desc}
                </p>

                <div className="space-y-2.5 pt-2">
                  {pillar.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ivory-200">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Button
                    variant="gold"
                    size="md"
                    onClick={() => openBooking(pillar.title)}
                    icon={<Sparkles className="w-4 h-4" />}
                  >
                    Reserve This Package
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Private Bridal Vanity Suite Highlight */}
        <div className="bg-gradient-to-r from-noir-900 via-noir-850 to-noir-900 border-2 border-gold-400/40 rounded-3xl p-8 sm:p-12 shadow-2xl mb-20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-[0.2em] text-gold-400">
                <Crown className="w-4 h-4" />
                <span>The Private Suite Experience</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-ivory-50">
                Private Champagne Vanity Suite in Civil Lines
              </h3>
              <p className="text-sm sm:text-base text-ivory-300 font-light leading-relaxed">
                Step away from the wedding chaos. Our private 400 sq.ft bridal suite is equipped with Italian cinema-grade lighting mirrors, climate control, plush dressing lounges for your mother and bridesmaids, and private gourmet refreshment service.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-ivory-200">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                  Space for Bride + 5 Family Members
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                  Full-Length Jewelry & Attire Mirrors
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                  Dedicated Bridal Dressing Attendant
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 text-center lg:text-right">
              <Button
                variant="gold"
                size="lg"
                onClick={() => openBooking('Private Bridal Suite Reservation')}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Inquire Suite Availability
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
