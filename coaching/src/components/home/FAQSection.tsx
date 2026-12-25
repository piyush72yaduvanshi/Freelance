import React, { useState } from 'react';
import { FAQS_DATA } from '../../data/faqs';
import { SectionHeading } from '../common/SectionHeading';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../../utils/cta';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS_DATA[0]?.id || null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Got Questions? We Have Honest Answers."
          subtitle="Everything you need to know about our batches, fee structure, demo classes, 200-seat library, and study material in Jhansi."
        />

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-extrabold text-sm sm:text-base text-slate-900 font-display flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-50 text-brand-primary flex items-center justify-center text-xs font-black shrink-0">
                      ?
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-brand-primary' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 mt-1">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions prompt */}
        <div className="mt-10 p-5 bg-blue-50/80 rounded-2xl border border-blue-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-extrabold text-slate-900 font-display">Have a different question or need personalized batch guidance?</h4>
            <p className="text-xs text-slate-600 mt-0.5">Our academic counselors are available 7 days a week at the Elite Chauraha center.</p>
          </div>
          <a
            href={getWhatsAppLink("Hello Vidyarthi Edge Academy, I have a specific question regarding batch admission and fee structure.")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
