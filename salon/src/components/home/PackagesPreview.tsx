import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../common/SectionHeading';
import { PricingCard } from '../pricing/PricingCard';
import { PRICING_PACKAGES } from '../../data/pricingData';
import { ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

export const PackagesPreview: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-noir-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Indulgence"
          title="Packages & Pricing"
          subtitle="Transparent, all-inclusive luxury rituals crafted for routine maintenance, party transformations, and royal bridal journeys."
        />

        {/* 3 Main Packages in Home Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
          {PRICING_PACKAGES.slice(0, 3).map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/pricing">
            <Button
              variant="outline"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              View All Packages, Memberships & Add-Ons
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
