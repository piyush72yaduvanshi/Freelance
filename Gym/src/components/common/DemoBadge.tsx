import React, { useState } from 'react';
import { AlertCircle, X, Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business.config';
import { getPhoneUrl, getWhatsAppUrl } from '../../utils/cta';

export const DemoBadge: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-iron-900 via-amber-950/40 to-iron-900 border-b border-amber-500/30 px-3 py-1.5 text-xs text-slate-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="inline-flex items-center gap-1 bg-gold-500/20 text-gold-400 font-semibold px-2 py-0.5 rounded border border-gold-500/30 text-[10px] uppercase tracking-wider shrink-0">
            <AlertCircle className="w-3 h-3 text-gold-400" />
            Demo Showcase
          </span>
          <p className="truncate text-slate-300 hidden sm:inline">
            {BUSINESS_CONFIG.legalNotice}
          </p>
          <p className="truncate text-slate-300 sm:hidden">
            Iron District Fitness — Demo Portfolio for Jhansi Gyms
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getPhoneUrl()}
            className="text-slate-300 hover:text-gold-400 flex items-center gap-1 transition-colors"
            title="Call Fictional Demo Line"
          >
            <Phone className="w-3 h-3 text-gold-400" />
            <span className="hidden md:inline">{BUSINESS_CONFIG.contact.phoneFormatted}</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-green-400 flex items-center gap-1 transition-colors"
          >
            <MessageSquare className="w-3 h-3 text-green-400" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>
          <button
            onClick={() => setDismissed(true)}
            className="text-slate-400 hover:text-white p-0.5 transition-colors"
            aria-label="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
