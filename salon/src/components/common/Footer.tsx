import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageSquare, Instagram, Facebook, Youtube, Sparkles, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/businessConfig';
import { getPhoneLink, getWhatsAppLink, getEmailLink, getDirectionsLink } from '../../utils/ctaUtils';
import { useBookingModal } from '../../context/BookingContext';

export const Footer: React.FC = () => {
  const { openBooking } = useBookingModal();

  return (
    <footer className="bg-noir-950 border-t border-gold-500/20 text-ivory-300 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Newsletter / VIP Lounge Banner */}
      <div className="border-b border-noir-850 py-10 px-4 sm:px-6 lg:px-8 bg-noir-900/60">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-xs uppercase font-semibold tracking-[0.2em] text-gold-400">
                Join Noiré Privé
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50">
              Receive Curated Seasonal Styling & Bridal Previews
            </h3>
          </div>

          <div className="flex w-full lg:w-auto items-center gap-3">
            <button
              onClick={() => openBooking('VIP Consultation')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-500 hover:bg-gold-400 text-noir-950 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-sm transition-all shadow-lg hover:shadow-gold-500/20 whitespace-nowrap"
            >
              <span>Book VIP Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={getWhatsAppLink('Hello Noiré Studio, I want to inquire about Noiré Privé VIP membership benefits.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-noir-800 hover:bg-noir-750 text-emerald-400 border border-emerald-500/30 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex flex-col group">
              <div className="flex items-center gap-2">
                <span className="text-gold-400 text-2xl transform group-hover:rotate-45 transition-transform duration-500">✦</span>
                <span className="font-display text-2xl sm:text-3xl font-bold tracking-[0.22em] text-ivory-50 uppercase">
                  NOIRÉ
                </span>
                <span className="font-serif italic font-light text-lg text-gold-400 tracking-normal ml-1">
                  Studio
                </span>
              </div>
              <span className="text-[10px] tracking-[0.35em] text-ivory-400 uppercase font-medium pl-7">
                Your Style. Refined.
              </span>
            </Link>

            <p className="text-sm text-ivory-300 font-light leading-relaxed max-w-sm">
              Jhansi’s benchmark luxury unisex salon. Delivering world-class hair architecture, couture balayage, clinical hydra-facials, and majestic Bundelkhand bridal artistry in Civil Lines.
            </p>

            <div className="pt-2">
              <span className="text-xs uppercase font-semibold tracking-widest text-gold-400 block mb-3">
                Official Luxury Partners
              </span>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_CONFIG.productPartners.slice(0, 5).map((partner) => (
                  <span
                    key={partner.name}
                    className="px-2.5 py-1 text-[10px] bg-noir-850 border border-noir-750 text-ivory-300 rounded"
                  >
                    {partner.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BUSINESS_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-noir-850 border border-noir-750 flex items-center justify-center text-ivory-300 hover:text-gold-300 hover:border-gold-500/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-noir-850 border border-noir-750 flex items-center justify-center text-ivory-300 hover:text-gold-300 hover:border-gold-500/40 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-noir-850 border border-noir-750 flex items-center justify-center text-ivory-300 hover:text-gold-300 hover:border-gold-500/40 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-ivory-50 tracking-wide">
              The Salon
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Salon Menu & Services
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Packages & Pricing
                </Link>
              </li>
              <li>
                <Link to="/bridal" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Bridal & Groom Suite
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Transformations Gallery
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Master Stylists & Artists
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Philosophy & Hygiene
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Menu */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-ivory-50 tracking-wide">
              Key Rituals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  French Balayage & Melt
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Olaplex Bond Therapy
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Diamond Hydra-Facial
                </Link>
              </li>
              <li>
                <Link to="/bridal" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  HD Airbrush Bridal Makeup
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  The Maharaja Groom Cut
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-ivory-300 hover:text-gold-300 transition-colors">
                  Swedish Aromatherapy Spa
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Hours & Address */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-ivory-50 tracking-wide">
              Jhansi Atelier
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-ivory-300">
              <a
                href={getDirectionsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-gold-300 transition-colors group"
              >
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="group-hover:underline">
                  {BUSINESS_CONFIG.address.fullAddress}
                </span>
              </a>

              <a
                href={getPhoneLink()}
                className="flex items-center gap-2.5 hover:text-gold-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={getEmailLink()}
                className="flex items-center gap-2.5 hover:text-gold-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>{BUSINESS_CONFIG.email}</span>
              </a>

              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-ivory-100">{BUSINESS_CONFIG.hours.weekdays}</p>
                  <p className="text-[11px] text-ivory-400">{BUSINESS_CONFIG.hours.closingDay}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright & Demo Notice Bar */}
      <div className="border-t border-noir-850 py-6 px-4 sm:px-6 lg:px-8 text-xs text-ivory-400 bg-noir-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} NOIRÉ STUDIO (Jhansi). All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-gold-400/80">✦ Crafted for Luxury Salon Portfolio Demo</span>
            <span className="text-noir-700">|</span>
            <Link to="/contact" className="hover:text-gold-300 transition-colors">
              Privacy & Consultation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
