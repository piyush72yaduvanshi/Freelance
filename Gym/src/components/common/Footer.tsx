import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Phone, MapPin, Clock, MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business.config';
import { getPhoneUrl, getWhatsAppUrl, getDirectionsUrl } from '../../utils/cta';

interface FooterProps {
  onOpenTrialModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTrialModal }) => {
  return (
    <footer className="bg-iron-950 border-t border-iron-800/80 pt-16 pb-24 lg:pb-12 text-slate-400 relative overflow-hidden">
      {/* Subtle Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-crimson-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-iron-850">
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-iron-800 to-iron-900 border border-gold-500/50 flex items-center justify-center shadow-lg">
                <Dumbbell className="w-5 h-5 text-gold-400 -rotate-45" />
              </div>
              <div>
                <span className="font-display text-xl font-bold tracking-wider text-white uppercase">
                  IRON DISTRICT
                </span>
                <p className="text-[10px] uppercase font-semibold tracking-widest text-gold-400">
                  Jhansi, Uttar Pradesh
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              {BUSINESS_CONFIG.shortDescription}
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenTrialModal}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black bg-gold-500 hover:bg-gold-400 px-4 py-2.5 rounded-lg transition-colors shadow-md"
              >
                <span>Claim Free Workout Pass</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/programs" className="hover:text-gold-400 transition-colors flex items-center gap-2">
                  <span className="text-slate-600">›</span> Programs & Training
                </Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-gold-400 transition-colors flex items-center gap-2">
                  <span className="text-slate-600">›</span> Membership Plans & Pricing
                </Link>
              </li>
              <li>
                <Link to="/trainers" className="hover:text-gold-400 transition-colors flex items-center gap-2">
                  <span className="text-slate-600">›</span> Certified Coaches & Trainers
                </Link>
              </li>
              <li>
                <Link to="/transformations" className="hover:text-gold-400 transition-colors flex items-center gap-2">
                  <span className="text-slate-600">›</span> Member Transformations
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-gold-400 transition-colors flex items-center gap-2">
                  <span className="text-slate-600">›</span> Facility Tour & Equipment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold-400 transition-colors flex items-center gap-2">
                  <span className="text-slate-600">›</span> Contact & Free Trial Pass
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Operating Hours */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold-400" />
              Operating Hours
            </h3>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="bg-iron-900/80 p-3 rounded-lg border border-iron-800/80">
                <div className="text-white font-semibold flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="text-gold-400">5:30 AM – 10:30 PM</span>
                </div>
                <div className="text-slate-400 text-xs mt-1">Full floor & group sessions</div>
              </div>

              <div className="bg-iron-900/80 p-3 rounded-lg border border-iron-800/80">
                <div className="text-white font-semibold flex justify-between">
                  <span>Saturday</span>
                  <span className="text-gold-400">5:30 AM – 10:00 PM</span>
                </div>
                <div className="text-slate-400 text-xs mt-1">Heavy strength & conditioning</div>
              </div>

              <div className="bg-iron-900/80 p-3 rounded-lg border border-iron-800/80">
                <div className="text-white font-semibold flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gold-400">6:00 AM – 2:00 PM</span>
                </div>
                <div className="text-slate-400 text-xs mt-1">Open gym & Hydro steam recovery</div>
              </div>
            </div>
          </div>

          {/* Col 4: Location & Direct Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4 text-crimson-500" />
              Jhansi Facility
            </h3>
            
            <div className="text-sm space-y-2">
              <p className="text-slate-300">
                {BUSINESS_CONFIG.address.street}
              </p>
              <p className="text-slate-400">
                {BUSINESS_CONFIG.address.area}
              </p>
              <p className="text-slate-400">
                {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state} - {BUSINESS_CONFIG.address.pincode}
              </p>
              <p className="text-xs text-slate-500">
                Landmark: {BUSINESS_CONFIG.address.landmark}
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={getPhoneUrl()}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-gold-400 bg-iron-900/90 px-3 py-2 rounded-lg border border-iron-800 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>Call: {BUSINESS_CONFIG.contact.phoneFormatted}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-green-400 bg-iron-900/90 px-3 py-2 rounded-lg border border-iron-800 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-green-400" />
                <span>WhatsApp: {BUSINESS_CONFIG.contact.whatsappFormatted}</span>
              </a>

              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-gold-400 bg-iron-900/90 px-3 py-2 rounded-lg border border-iron-800 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-crimson-500" />
                <span>Get Driving Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Demo Disclosure */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 text-center md:text-left">
            <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
            <span>
              © {new Date().getFullYear()} Iron District Fitness Jhansi. Built as a high-conversion demo portfolio for local business customization.
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-xs">
            <span className="text-gold-400 font-bold">#IronDistrictJhansi</span>
            <span>•</span>
            <span>Civil Lines, Elite Crossing</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
