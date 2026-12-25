import React from 'react';
import { Clock, MapPin, AlertCircle } from 'lucide-react';
import { CLINIC_CONFIG } from '../../config/clinicData';
import { getEmergencyPhoneUrl, getGoogleMapsUrl } from '../../utils';

export const EmergencyBanner: React.FC = () => {
  return (
    <div className="bg-slate-50 border-b border-slate-200/80 text-xs text-slate-600 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-slate-700">
            <Clock className="w-3.5 h-3.5 text-brand-600" />
            <span>Mon - Sat: 10:00 AM - 8:30 PM | Sun: 10:00 AM - 1:30 PM</span>
          </div>
          <a
            href={getGoogleMapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-700 hover:text-brand-700 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-600" />
            <span>Elite Medical Plaza, Civil Lines, Jhansi</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full font-medium">
            <AlertCircle className="w-3 h-3 text-amber-600" />
            <span>Emergency Dental Care:</span>
            <a
              href={getEmergencyPhoneUrl()}
              className="font-bold text-amber-900 hover:underline ml-1"
            >
              {CLINIC_CONFIG.emergencyPhone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
