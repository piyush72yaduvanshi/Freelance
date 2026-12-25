import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../common/SectionHeading';
import { ServiceCard } from '../services/ServiceCard';
import { SERVICES_DATA } from '../../data/servicesData';
import { ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

export const FeaturedServices: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'skin' | 'bridal' | 'groom'>('all');

  const filteredServices = SERVICES_DATA.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'hair') return item.category.startsWith('hair');
    if (activeTab === 'skin') return item.category === 'skin-care' || item.category === 'spa';
    if (activeTab === 'bridal') return item.category === 'bridal';
    if (activeTab === 'groom') return item.category === 'groom' || item.category === 'beard-styling';
    return true;
  }).slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-noir-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Atelier Menu"
          title="Curated Signature Experiences"
          subtitle="Precision cuts, multi-tonal balayage, molecular bond repair, and dermatological skin therapies executed with international standards."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 my-10">
          {[
            { id: 'all', label: 'All Signatures' },
            { id: 'hair', label: 'Hair & Balayage' },
            { id: 'skin', label: 'Skin & Spa Rituals' },
            { id: 'bridal', label: 'Bridal Artistry' },
            { id: 'groom', label: 'Groom & Beard' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gold-500 text-noir-950 font-bold shadow-gold-glow'
                  : 'bg-noir-850 text-ivory-300 border border-noir-750 hover:border-gold-500/40 hover:text-gold-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="mt-14 text-center">
          <Link to="/services">
            <Button
              variant="outline"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Complete 8-Category Menu & Pricing
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
