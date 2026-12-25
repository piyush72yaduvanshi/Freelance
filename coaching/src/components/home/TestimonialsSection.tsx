import React from 'react';
import { TESTIMONIALS_DATA } from '../../data/testimonials';
import { SectionHeading } from '../common/SectionHeading';
import { Star, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Verified Student Experiences"
          title="From Basic Fundamentals to Central Ministry Posts"
          subtitle="Read how structured classroom mentorship and the 200-seat study library helped students transform their speed and secure their dream government jobs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {TESTIMONIALS_DATA.map((test) => (
            <div
              key={test.id}
              className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-brand-primary/40 hover:shadow-card transition-all duration-300 relative group"
            >
              <div>
                {/* Rating Stars & Batch Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-brand-primary border border-blue-200">
                    {test.batchType}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic relative">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center gap-3.5">
                <img
                  src={test.photoUrl}
                  alt={test.name}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-300 shadow-sm"
                />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm font-display">
                    {test.name}
                  </h4>
                  <p className="text-xs font-bold text-amber-700">
                    {test.rankOrPost}
                  </p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {test.examCleared} • Classroom Alumnus
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
