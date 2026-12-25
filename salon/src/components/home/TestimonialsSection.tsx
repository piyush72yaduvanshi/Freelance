import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { TESTIMONIALS_DATA } from '../../data/testimonialsData';
import { Star, Quote, CheckCircle2, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-noir-950 relative overflow-hidden">
      {/* Background Ornament Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Social Proof"
          title="Client Stories & Reflections"
          subtitle="Read verified reviews from discerning brides, professionals, and families in Civil Lines, Cantt, and across Jhansi."
        />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="bg-noir-900 border border-noir-800 hover:border-gold-500/40 rounded-2xl p-6 sm:p-8 relative flex flex-col justify-between transition-all duration-500 hover:shadow-2xl group"
            >
              <Quote className="w-10 h-10 text-gold-500/20 absolute top-6 right-6 group-hover:text-gold-500/40 transition-colors" />

              <div>
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                  <span className="text-xs text-gold-300 font-semibold ml-2">5.0 / 5.0</span>
                </div>

                {/* Review text */}
                <p className="text-sm sm:text-base text-ivory-200/90 font-light leading-relaxed mb-6 italic">
                  "{t.review}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-noir-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border border-gold-500/30"
                  />
                  <div>
                    <h4 className="font-serif text-base text-ivory-50 font-normal">
                      {t.name}
                    </h4>
                    <p className="text-xs text-ivory-400">{t.location}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Client
                  </span>
                  <span className="block text-[10px] text-gold-400/80 mt-1">
                    {t.serviceUsed}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Aggregate Banner */}
        <div className="bg-gradient-to-r from-noir-900 via-noir-850 to-noir-900 border border-gold-500/30 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/40 flex items-center justify-center text-gold-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-ivory-50">
                Jhansi's Top-Ranked Luxury Hair & Bridal Destination
              </h4>
              <p className="text-xs text-ivory-300">
                Consistently awarded 4.9★ across 450+ verified customer ratings on Google Reviews.
              </p>
            </div>
          </div>

          <a
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-sm bg-noir-800 hover:bg-noir-750 border border-gold-500/40 text-gold-300 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
          >
            Read All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
};
