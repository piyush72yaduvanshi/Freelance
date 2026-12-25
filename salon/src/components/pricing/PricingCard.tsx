import React from 'react';
import { Sparkles, Check, Clock, ShieldCheck } from 'lucide-react';
import { PricingPackage } from '../../types';
import { formatINR } from '../../utils/ctaUtils';
import { useBookingModal } from '../../context/BookingContext';
import { Button } from '../common/Button';

interface PricingCardProps {
  pkg: PricingPackage;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg }) => {
  const { openBooking } = useBookingModal();

  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 ${
        pkg.highlighted
          ? 'bg-gradient-to-b from-noir-900 via-noir-850 to-noir-900 border-2 border-gold-400 shadow-2xl shadow-gold-950/40 ring-1 ring-gold-400/30'
          : 'bg-noir-900/90 border border-noir-800 hover:border-gold-500/40 shadow-xl'
      }`}
    >
      {/* Badge */}
      {pkg.badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-gold-400 to-amber-500 text-noir-950 text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg">
          {pkg.badge}
        </div>
      )}

      <div>
        {/* Header */}
        <div className="border-b border-noir-800 pb-6 mb-6">
          <span className="text-xs uppercase font-semibold tracking-[0.2em] text-gold-400 block mb-1">
            {pkg.targetAudience}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50 font-normal">
            {pkg.name}
          </h3>
          <p className="text-xs text-ivory-300/80 font-light mt-1">
            {pkg.tagline}
          </p>

          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-bold text-gold-gradient font-mono">
              {formatINR(pkg.price)}
            </span>
            <span className="text-xs text-ivory-400">/ all inclusive</span>
          </div>

          <div className="flex items-center gap-1.5 mt-2 text-xs text-ivory-300">
            <Clock className="w-3.5 h-3.5 text-gold-400" />
            <span>Estimated Duration: <strong>{pkg.duration}</strong></span>
          </div>
        </div>

        {/* Feature List */}
        <div className="space-y-3 mb-8">
          <span className="text-[11px] uppercase font-semibold tracking-wider text-ivory-400 block">
            What is Included:
          </span>
          {pkg.features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ivory-200">
              <Check className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
              <span className="leading-snug">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Booking CTA */}
      <div className="pt-4 border-t border-noir-800 space-y-2">
        <Button
          variant={pkg.highlighted ? 'gold' : 'primary'}
          fullWidth
          size="md"
          onClick={() => openBooking(`${pkg.name} Package (${formatINR(pkg.price)})`)}
          icon={<Sparkles className="w-4 h-4" />}
        >
          Reserve {pkg.name}
        </Button>

        <div className="flex items-center justify-center gap-1.5 text-[10px] text-ivory-400 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
          <span>Priority Booking • Authentic Kérastase & Olaplex</span>
        </div>
      </div>
    </div>
  );
};
