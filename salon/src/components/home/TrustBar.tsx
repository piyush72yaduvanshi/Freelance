import React from 'react';
import { BUSINESS_CONFIG } from '../../config/businessConfig';
import { Award, Sparkles, HeartHandshake, ShieldCheck } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const icons = [
    <Sparkles className="w-5 h-5 text-gold-400" key="1" />,
    <HeartHandshake className="w-5 h-5 text-gold-400" key="2" />,
    <Award className="w-5 h-5 text-gold-400" key="3" />,
    <ShieldCheck className="w-5 h-5 text-gold-400" key="4" />,
  ];

  return (
    <section className="bg-noir-900 border-y border-gold-500/20 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-noir-800">
          {BUSINESS_CONFIG.stats.map((stat, idx) => (
            <div key={stat.label} className="text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                {icons[idx]}
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-gold-gradient block font-mono">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-ivory-300 font-light mt-0.5 block">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Product Brands Strip */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold">
              Global Atelier Partners:
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {BUSINESS_CONFIG.productPartners.map((partner) => (
              <div
                key={partner.name}
                className="px-4 py-2 rounded bg-noir-850 border border-noir-750 hover:border-gold-500/40 transition-colors flex items-center gap-2"
              >
                <span className="text-xs font-serif font-bold text-ivory-100 tracking-wider">
                  {partner.name}
                </span>
                <span className="text-[10px] uppercase font-semibold text-gold-400/80 bg-gold-500/10 px-1.5 py-0.5 rounded">
                  {partner.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
