import React, { useEffect } from 'react';
import { PricingCard } from '../components/pricing/PricingCard';
import { PRICING_PACKAGES, MEMBERSHIP_TIERS } from '../data/pricingData';
import { FAQS_DATA } from '../data/faqsData';
import { PricingPackage, FAQItem } from '../types';
import { Sparkles, Gift, Check, HelpCircle } from 'lucide-react';
import { useBookingModal } from '../context/BookingContext';
import { Button } from '../components/common/Button';

export const PricingPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Packages & Pricing | NOIRÉ STUDIO Jhansi";
  }, []);

  return (
    <div className="py-12 sm:py-16 lg:py-24 bg-noir-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Transparent Luxury Inclusions</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal tracking-tight mb-4">
            Atelier Packages <br />
            <span className="text-gold-gradient italic">& Membership Tiers</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
            All prices are shown in Indian Rupees (INR) with zero hidden consultation surcharges. Enjoy full access to private dressing suites and complimentary artisan beverage bars.
          </p>
        </div>

        {/* 4 Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-20">
          {PRICING_PACKAGES.map((pkg: PricingPackage) => (
            <PricingCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {/* Membership Privé Section */}
        <div className="bg-gradient-to-b from-noir-900 via-noir-850 to-noir-900 border border-gold-500/30 rounded-3xl p-8 sm:p-12 mb-20 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <Gift className="w-3.5 h-3.5 text-gold-400" />
              <span>Privileged Atelier Access</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ivory-50">
              Noiré Privé VIP Memberships
            </h2>
            <p className="text-sm text-ivory-300/80 font-light mt-2">
              Elevate your regular grooming into guaranteed annual savings with our pre-loaded wallet tier benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MEMBERSHIP_TIERS.map((tier: { tier: string; cost: string; benefit: string; validity: string; popular?: boolean }) => (
              <div
                key={tier.tier}
                className={`p-6 sm:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 ${
                  tier.popular
                    ? 'bg-noir-950 border-2 border-gold-400 shadow-xl'
                    : 'bg-noir-950/60 border border-noir-750'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-serif text-xl sm:text-2xl text-ivory-50">
                      {tier.tier}
                    </h3>
                    {tier.popular && (
                      <span className="px-2.5 py-0.5 rounded bg-gold-500 text-noir-950 text-[10px] font-bold uppercase tracking-wider">
                        Best Value
                      </span>
                    )}
                  </div>

                  <div className="text-xl font-bold text-gold-300 font-mono mb-2">
                    {tier.cost}
                  </div>

                  <p className="text-xs text-ivory-400 mb-6">
                    Valid for {tier.validity} across all hair, skin & bridal services.
                  </p>

                  <div className="p-4 rounded bg-noir-900 border border-noir-800 text-xs sm:text-sm text-ivory-200 flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{tier.benefit}</span>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-noir-850">
                  <Button
                    variant={tier.popular ? 'gold' : 'secondary'}
                    fullWidth
                    size="sm"
                    onClick={() => openBooking(`VIP Membership: ${tier.tier}`)}
                  >
                    Join {tier.tier}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing FAQs */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Clarity & Policies</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq: FAQItem) => (
              <div
                key={faq.id}
                className="bg-noir-900 border border-noir-800 rounded-xl p-6 transition-colors hover:border-gold-500/30"
              >
                <h4 className="font-serif text-base sm:text-lg text-ivory-100 mb-2">
                  {faq.question}
                </h4>
                <p className="text-xs sm:text-sm text-ivory-300/80 font-light leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
