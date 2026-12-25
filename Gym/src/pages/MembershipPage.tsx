import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Check, X, MessageSquare, HelpCircle } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/membership.data';
import { FAQS_DATA } from '../data/faqs.data';
import { SectionHeading } from '../components/common/SectionHeading';
import { formatINR } from '../utils/formatters';
import { getPlanWhatsAppUrl } from '../utils/cta';

export const MembershipPage: React.FC = () => {
  const { onOpenTrialModal } = useOutletContext<{ onOpenTrialModal: (programName?: string) => void }>();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'annual'>('quarterly');

  const getPrice = (plan: typeof MEMBERSHIP_PLANS[0]) => {
    if (billingCycle === 'monthly') return plan.priceMonthly;
    if (billingCycle === 'quarterly') return plan.priceQuarterly;
    return plan.priceAnnual;
  };

  const getPeriodLabel = () => {
    if (billingCycle === 'monthly') return '/ month';
    if (billingCycle === 'quarterly') return '/ 3 months';
    return '/ full year';
  };

  const getSavingsBadge = () => {
    if (billingCycle === 'quarterly') return 'Save ~15%';
    if (billingCycle === 'annual') return 'Save ~35% (Best Value)';
    return null;
  };

  return (
    <div className="py-12 lg:py-16 space-y-20">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <SectionHeading
          badge="Transparent Pricing"
          title="Invest In Your"
          highlightedWord="Discipline"
          subtitle="Choose the tier tailored to your ambitions. All memberships include full facility access, locker amenities, and coach onboarding."
        />

        {/* Billing Cycle Switcher */}
        <div className="inline-flex items-center p-1.5 rounded-2xl bg-iron-900 border border-iron-750 shadow-inner">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
              billingCycle === 'monthly'
                ? 'bg-gold-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setBillingCycle('quarterly')}
            className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all relative ${
              billingCycle === 'quarterly'
                ? 'bg-gold-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Quarterly</span>
            <span className="hidden sm:inline-block ml-1.5 text-[10px] bg-green-950 text-green-400 border border-green-700/50 px-1.5 py-0.5 rounded font-extrabold">
              15% OFF
            </span>
          </button>

          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all relative ${
              billingCycle === 'annual'
                ? 'bg-gold-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Annual</span>
            <span className="hidden sm:inline-block ml-1.5 text-[10px] bg-green-950 text-green-400 border border-green-700/50 px-1.5 py-0.5 rounded font-extrabold">
              35% OFF
            </span>
          </button>
        </div>
      </div>

      {/* 3 Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const currentPrice = getPrice(plan);
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-gradient-to-b from-iron-900 via-iron-900 to-iron-950 border-2 border-gold-500 shadow-[0_0_40px_rgba(245,158,11,0.2)] lg:-translate-y-3'
                    : 'bg-iron-900/70 border border-iron-800 hover:border-iron-700'
                }`}
              >
                {/* Popular / VIP Badge */}
                {plan.badge && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-black uppercase tracking-widest shadow-lg ${
                      isPopular
                        ? 'bg-gold-500 text-black border border-amber-300'
                        : 'bg-iron-800 text-slate-300 border border-iron-700'
                    }`}
                  >
                    {plan.badge}
                  </div>
                )}

                {/* Plan Header */}
                <div className="space-y-4">
                  <div className="pt-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white tracking-wide">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 min-h-[32px]">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Pricing Display */}
                  <div className="pt-2 border-t border-iron-800">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-4xl sm:text-5xl font-black text-white">
                        {formatINR(currentPrice)}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold uppercase">
                        {getPeriodLabel()}
                      </span>
                    </div>

                    {getSavingsBadge() && (
                      <p className="text-xs text-green-400 font-semibold mt-1">
                        {getSavingsBadge()}
                      </p>
                    )}
                  </div>

                  {/* Feature Checklist */}
                  <div className="pt-4 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                      Plan Inclusions:
                    </span>
                    <ul className="space-y-2.5">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          {feature.included ? (
                            <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                          ) : (
                            <X className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                          )}
                          <span
                            className={
                              feature.included ? 'text-slate-200' : 'text-slate-600 line-through'
                            }
                          >
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-8 space-y-2.5">
                  <a
                    href={getPlanWhatsAppUrl(plan.name, billingCycle, currentPrice)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-4 rounded-xl font-extrabold uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                      isPopular
                        ? 'bg-gradient-to-r from-gold-500 to-amber-600 text-black shadow-lg hover:brightness-110 active:scale-95'
                        : 'bg-iron-800 hover:bg-gold-500 hover:text-black text-white border border-iron-700'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{plan.ctaText}</span>
                  </a>

                  <button
                    onClick={() => onOpenTrialModal()}
                    className="w-full py-2 text-center text-xs font-semibold text-slate-400 hover:text-gold-400 transition-colors"
                  >
                    Or test with a Free 1-Day Pass →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature Comparison Matrix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-iron-900/60 border border-iron-800 p-6 sm:p-10 shadow-2xl space-y-6">
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white text-center">
            Detailed Tier Comparison
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-iron-750 text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-4 font-bold">Feature / Privilege</th>
                  <th className="py-4 px-4 text-center font-bold">Starter</th>
                  <th className="py-4 px-4 text-center font-bold text-gold-400">Pro Athlete</th>
                  <th className="py-4 px-4 text-center font-bold text-amber-300">Elite VIP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-iron-850">
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">Heavy Iron & Dumbbell Zone Access</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">2,000 sq.ft Functional Sprint Turf</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">Unlimited Group Fitness / HIIT Classes</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">InBody 570 Composition Bio-Scans</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">Initial only</td>
                  <td className="py-3.5 px-4 text-center text-slate-300">Monthly</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">Bi-Weekly</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">Eucalyptus Steam & Sauna Suite</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-slate-300">2x Weekly</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">Unlimited</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">Personalized Indian Diet Blueprint</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">✓ Weekly Audits</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">1-on-1 Personal Coaching Sessions</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">4 Sessions / Mo</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 text-slate-300">Complimentary Membership Freeze</td>
                  <td className="py-3.5 px-4 text-center text-slate-600">✕</td>
                  <td className="py-3.5 px-4 text-center text-slate-300">Up to 15 Days</td>
                  <td className="py-3.5 px-4 text-center text-gold-400 font-bold">Up to 45 Days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Membership FAQs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Membership"
          highlightedWord="Answers"
          subtitle="Everything you need to know about joining Iron District Fitness Jhansi."
        />

        <div className="space-y-4">
          {FAQS_DATA.map((faq) => (
            <div
              key={faq.id}
              className="glass-card p-6 rounded-2xl border border-iron-800 space-y-2"
            >
              <h4 className="font-display text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-gold-400 shrink-0" />
                {faq.question}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed pl-6">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
