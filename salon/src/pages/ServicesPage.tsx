import React, { useState, useEffect, useMemo } from 'react';
import { ServiceCard } from '../components/services/ServiceCard';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '../data/servicesData';
import { ServiceItem } from '../types';
import { Search, Sparkles, Filter, ShieldCheck, MessageSquare } from 'lucide-react';
import { getWhatsAppLink } from '../utils/ctaUtils';
import { useBookingModal } from '../context/BookingContext';
import { Button } from '../components/common/Button';

export const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'women' | 'men' | 'unisex'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { openBooking } = useBookingModal();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Atelier Services & Rituals | NOIRÉ STUDIO Jhansi";
  }, []);

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((srv: ServiceItem) => {
      // Category match
      const matchesCategory = selectedCategory === 'all' || srv.category === selectedCategory;

      // Gender match
      const matchesGender =
        genderFilter === 'all' ||
        srv.gender === genderFilter ||
        srv.gender === 'unisex';

      // Search match
      const matchesSearch =
        srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.features.some((f: string) => f.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesGender && matchesSearch;
    });
  }, [selectedCategory, genderFilter, searchQuery]);

  return (
    <div className="py-12 sm:py-16 lg:py-24 bg-noir-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Complete Atelier Rituals</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal tracking-tight mb-4">
            Hair, Skin & Beauty <br />
            <span className="text-gold-gradient italic">Crafted Without Compromise</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
            Every service is an artisanal journey executed with single-use sterile tools and authentic formulations from Kérastase Paris, Olaplex, and MAC Cosmetics.
          </p>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="bg-noir-900 border border-noir-800 rounded-2xl p-6 shadow-xl mb-12 space-y-6">
          {/* Top Row: Search & Gender Switcher */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-md">
              <Search className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search services (e.g. Balayage, Hydra-Facial, Botox, Beard)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-noir-850 border border-noir-750 focus:border-gold-400 text-ivory-100 text-sm rounded-sm focus:outline-none placeholder:text-ivory-400/60"
              />
            </div>

            {/* Gender Filter Tabs */}
            <div className="flex items-center gap-1.5 bg-noir-850 p-1 rounded-sm border border-noir-750 w-full sm:w-auto justify-center">
              {[
                { id: 'all', label: 'All Services' },
                { id: 'women', label: 'Women' },
                { id: 'men', label: 'Men' },
                { id: 'unisex', label: 'Unisex Only' },
              ].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGenderFilter(g.id as any)}
                  className={`px-3 py-1.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors ${
                    genderFilter === g.id
                      ? 'bg-gold-500 text-noir-950 font-bold'
                      : 'text-ivory-300 hover:text-gold-300'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Row: Category Pills */}
          <div className="pt-4 border-t border-noir-800 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-400 flex items-center gap-1 flex-shrink-0 mr-2">
              <Filter className="w-3.5 h-3.5" />
              Category:
            </span>

            {SERVICE_CATEGORIES.map((cat: { id: string; label: string; count: number }) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gold-500/20 text-gold-300 border border-gold-500/60 font-semibold'
                    : 'bg-noir-850 text-ivory-300 border border-noir-750 hover:border-gold-500/30 hover:text-gold-300'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        {/* Services List Count Indicator */}
        <div className="flex items-center justify-between mb-8 text-xs text-ivory-400">
          <span>
            Showing <strong>{filteredServices.length}</strong> available salon rituals
          </span>
          <div className="flex items-center gap-2 text-gold-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Prices in INR (₹) • Taxes Included</span>
          </div>
        </div>

        {/* Service Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service: ServiceItem) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-noir-900 border border-noir-800 rounded-2xl p-8">
            <p className="text-lg text-ivory-200 mb-2">No matching services found</p>
            <p className="text-sm text-ivory-400 mb-6">
              Try adjusting your search keywords or switching category filters.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory('all');
                setGenderFilter('all');
                setSearchQuery('');
              }}
            >
              Reset All Filters
            </Button>
          </div>
        )}

        {/* Custom Consultation Callout Banner */}
        <div className="mt-20 bg-gradient-to-r from-noir-900 via-noir-850 to-noir-900 border border-gold-500/30 rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-xs uppercase font-semibold tracking-[0.2em] text-gold-400">
                Custom Consultations
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50">
              Need a Bespoke Combination or Scalp Diagnostic?
            </h3>
            <p className="text-sm text-ivory-300 max-w-xl font-light">
              Speak directly with our Creative Director in Jhansi for personalized hair color formulation, anti-hair-fall solutions, or custom wedding party packages.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <Button
              variant="gold"
              size="lg"
              onClick={() => openBooking('Custom Consultation & Diagnostic')}
              icon={<Sparkles className="w-4 h-4" />}
            >
              Book Consultation
            </Button>

            <a
              href={getWhatsAppLink('Hello Noiré Studio, I want to discuss a custom hair or skin consultation in Jhansi.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-sm bg-noir-800 hover:bg-noir-750 text-emerald-400 border border-emerald-500/30 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
