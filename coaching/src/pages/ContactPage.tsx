import React, { useEffect } from 'react';
import { ACADEMY_CONFIG } from '../config/academy.config';
import { CounsellingForm } from '../components/contact/CounsellingForm';
import { CampusLocations } from '../components/contact/CampusLocations';
import { Phone, Clock, MapPin, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../utils/cta';

export const ContactPage: React.FC = () => {
  useEffect(() => {
    document.title = "Contact & Campus Locations in Jhansi | Vidyarthi Edge Academy";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-brand-primary border border-blue-200 uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-brand-primary" />
            Admissions & Counseling Desk
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-slate-900 tracking-tight">
            Visit Our Jhansi Campuses or Connect with a Mentor
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Have questions about upcoming batch timings, syllabus, fee installments, or want to reserve a 2-day free demo seat? We are here to help you every day.
          </p>
        </div>

        {/* Quick Contact Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <a
            href={`tel:${ACADEMY_CONFIG.contact.phoneCall}`}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-brand-primary/40 transition-colors flex items-center gap-3.5"
          >
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-brand-primary flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Admission Hotline</p>
              <p className="text-sm font-extrabold text-slate-900">{ACADEMY_CONFIG.contact.phoneDisplay}</p>
            </div>
          </a>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-400 transition-colors flex items-center gap-3.5"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">WhatsApp Desk</p>
              <p className="text-sm font-extrabold text-emerald-700">Chat with Counselor</p>
            </div>
          </a>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Office Hours</p>
              <p className="text-sm font-extrabold text-slate-900">7:00 AM - 8:30 PM (Daily)</p>
            </div>
          </div>
        </div>

        {/* Form and Locations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left: Lead Capture Form (7 cols) */}
          <div className="lg:col-span-7">
            <CounsellingForm />
          </div>

          {/* Right: Jhansi Campus Branches (5 cols) */}
          <div className="lg:col-span-5">
            <div className="mb-4">
              <h3 className="text-xl font-extrabold font-display text-slate-900">
                Our Campus Locations in Jhansi
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Drop by any center for offline brochure and campus inspection.
              </p>
            </div>
            <CampusLocations />
          </div>

        </div>

      </div>
    </div>
  );
};
