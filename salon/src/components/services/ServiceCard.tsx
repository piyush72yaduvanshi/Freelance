import React from 'react';
import { Clock, Sparkles, Check, MessageSquare } from 'lucide-react';
import { ServiceItem } from '../../types';
import { formatINR, getWhatsAppLink } from '../../utils/ctaUtils';
import { useBookingModal } from '../../context/BookingContext';
import { Button } from '../common/Button';

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, featured = false }) => {
  const { openBooking } = useBookingModal();

  return (
    <div
      className={`group relative flex flex-col bg-noir-900 border rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl ${
        featured || service.popular
          ? 'border-gold-500/40 shadow-lg shadow-gold-900/10'
          : 'border-noir-800 hover:border-gold-500/30'
      }`}
    >
      {/* Image Thumbnail */}
      <div className="relative h-56 w-full overflow-hidden bg-noir-950">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-noir-900/30 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-noir-950/85 backdrop-blur-md border border-noir-700 text-[10px] font-semibold uppercase tracking-wider text-ivory-200">
            {service.categoryName}
          </span>
          {service.popular && (
            <span className="px-2.5 py-1 rounded bg-gold-500 text-noir-950 text-[10px] font-bold uppercase tracking-wider shadow-md">
              Most Popular
            </span>
          )}
        </div>

        {/* Duration Chip */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded bg-noir-950/90 backdrop-blur-md border border-noir-700 text-[11px] text-ivory-300">
          <Clock className="w-3 h-3 text-gold-400" />
          <span>{service.duration}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Price Header */}
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-ivory-50 group-hover:text-gold-200 transition-colors leading-snug">
              {service.title}
            </h3>
          </div>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-gold-300 font-mono">
              {formatINR(service.price)}
            </span>
            {service.originalPrice && (
              <span className="text-xs text-ivory-400 line-through font-mono">
                {formatINR(service.originalPrice)}
              </span>
            )}
            <span className="text-[10px] uppercase tracking-wider text-ivory-400 ml-auto">
              {service.gender === 'unisex' ? 'Unisex' : service.gender === 'women' ? 'Women' : 'Men'}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-ivory-300/80 font-light leading-relaxed mb-4 line-clamp-2">
            {service.description}
          </p>

          {/* Features Checklist */}
          <ul className="space-y-2 border-t border-noir-800/80 pt-3">
            {service.features.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-ivory-300/90">
                <Check className="w-3.5 h-3.5 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="leading-tight">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-noir-800 space-y-2">
          <Button
            variant={service.popular ? 'gold' : 'primary'}
            fullWidth
            size="sm"
            onClick={() => openBooking(service.title)}
            icon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Book Experience
          </Button>

          <a
            href={getWhatsAppLink(`Hello Noiré Studio, I would like to inquire about the ${service.title} (INR ${service.price}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 py-1.5 text-[11px] text-ivory-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-medium"
          >
            <MessageSquare className="w-3 h-3 text-emerald-400" />
            <span>WhatsApp Quick Query</span>
          </a>
        </div>
      </div>
    </div>
  );
};
