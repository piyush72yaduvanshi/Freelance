import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
  MessageCircle,
  Calendar,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { CLINIC_CONFIG } from '../../config/clinicData';
import { TREATMENTS } from '../../data/treatments';
import { getWhatsAppUrl, getPhoneUrl, getGoogleMapsUrl } from '../../utils';
import { useAppointmentModal } from '../../context/AppointmentModalContext';

export const Footer: React.FC = () => {
  const { openBookingModal } = useAppointmentModal();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top CTA Card inside footer */}
        <div className="bg-gradient-to-r from-brand-900 via-teal-900 to-slate-900 border border-brand-700/40 rounded-2xl p-8 sm:p-10 mb-16 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left space-y-2">
              <span className="inline-flex items-center gap-1.5 text-brand-300 text-xs font-bold uppercase tracking-wider bg-brand-950/60 border border-brand-600/30 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                Prompt & Painless Dental Care
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Ready for a healthier, brighter smile?
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Consult with our senior dental surgeons in Civil Lines, Jhansi. Transparent pricing and gentle care guaranteed.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 w-full md:w-auto">
              <button
                onClick={() => openBookingModal()}
                className="px-6 py-3.5 bg-brand-500 hover:bg-brand-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: About Clinic */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950 font-bold">
                <svg className="w-6 h-6" viewBox="0 0 48 48" fill="none">
                  <path
                    d="M24 8C16.5 8 12.5 13.5 12.5 20C12.5 25.5 14.5 30 16.5 35.5C17.8 39.5 19.5 41 21.8 41C23.5 41 24 39.2 24.5 36.5C25 39.2 25.5 41 27.2 41C29.5 41 31.2 39.5 32.5 35.5C34.5 30 36.5 25.5 36.5 20C36.5 13.5 32.5 8 24 8Z"
                    fill="#042F2E"
                  />
                  <circle cx="34" cy="12" r="3.5" fill="#0284C7" />
                </svg>
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-lg leading-none">
                  CARELINE DENTAL
                </h4>
                <p className="text-[11px] text-teal-400 font-medium mt-0.5">
                  & Implant Center • Jhansi
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Jhansi's premier center for computer-guided dental implants, painless rotary root canals, invisible aligners, and comprehensive family oral healthcare.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-teal-400 font-medium">
              <Shield className="w-4 h-4 text-teal-400" />
              <span>100% European Class-B Sterilization</span>
            </div>
          </div>

          {/* Col 2: Treatments */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Treatments
            </h4>
            <ul className="space-y-2 text-xs">
              {TREATMENTS.slice(0, 6).map((treatment) => (
                <li key={treatment.id}>
                  <Link
                    to={`/treatments#${treatment.id}`}
                    className="text-slate-400 hover:text-teal-400 flex items-center gap-1.5 transition-colors"
                  >
                    <ChevronRight className="w-3 h-3 text-teal-500" />
                    <span>{treatment.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/treatments"
                  className="text-teal-400 hover:underline font-medium inline-block pt-1"
                >
                  View all 8 treatments →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Consultation Hours & Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              OPD Timings
            </h4>
            <div className="space-y-3 text-xs">
              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/60">
                <div className="flex items-center gap-1.5 text-white font-semibold mb-1">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                  <span>Monday – Saturday</span>
                </div>
                <p className="text-slate-400">Morning: 10:00 AM – 02:00 PM</p>
                <p className="text-slate-400">Evening: 05:00 PM – 08:30 PM</p>
              </div>

              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/60">
                <div className="flex items-center gap-1.5 text-white font-semibold mb-1">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                  <span>Sunday</span>
                </div>
                <p className="text-slate-400">Morning: 10:00 AM – 01:30 PM</p>
                <p className="text-teal-400 text-[11px]">Evening: Emergency On-Call</p>
              </div>
            </div>
          </div>

          {/* Col 4: Jhansi Address & Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Jhansi Clinic
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  {CLINIC_CONFIG.address.line1}, {CLINIC_CONFIG.address.line2}, {CLINIC_CONFIG.address.city}, UP - {CLINIC_CONFIG.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={getPhoneUrl()} className="hover:text-white transition-colors">
                  {CLINIC_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{CLINIC_CONFIG.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getGoogleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 underline"
              >
                Get Directions on Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Careline Dental & Implant Center. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-400">
              Fictional Demo Portfolio Project • Jhansi, UP
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
