import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Maximize2, X, Flame, MapPin } from 'lucide-react';
import { GALLERY_DATA } from '../data/gallery.data';
import { SectionHeading } from '../components/common/SectionHeading';
import type { GalleryItem } from '../types';

export const GalleryPage: React.FC = () => {
  const { onOpenTrialModal } = useOutletContext<{ onOpenTrialModal: (programName?: string) => void }>();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Facility Zones' },
    { id: 'iron-zone', label: 'Heavy Iron Zone' },
    { id: 'cardio', label: 'Cardio Arena' },
    { id: 'functional', label: 'Functional Turf' },
    { id: 'recovery', label: 'Recovery & Steam' },
    { id: 'community', label: 'Community Vibe' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  return (
    <div className="py-12 lg:py-16 space-y-16">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <SectionHeading
          badge="12,000 sq.ft Athletic Arena"
          title="Inside The"
          highlightedWord="Iron District"
          subtitle="Explore our Olympic platforms, calibrated plate stations, curved sprint treadmills, and eucalyptus hydro steam recovery suites."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? 'bg-gold-500 text-black shadow-md'
                  : 'bg-iron-900 border border-iron-800 text-slate-300 hover:text-white hover:border-iron-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative h-80 rounded-2xl overflow-hidden bg-iron-900 border border-iron-800 cursor-pointer shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-iron-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Tag */}
              <div className="absolute top-4 left-4 bg-iron-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider text-gold-400 border border-white/10">
                {item.categoryLabel}
              </div>

              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-slate-300 group-hover:text-gold-400 transition-colors">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Description Content */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <h3 className="font-display text-xl font-bold uppercase text-white tracking-wide group-hover:text-gold-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-iron-900 border border-iron-750 rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/80 text-slate-300 hover:text-white flex items-center justify-center border border-white/20 transition-colors"
              aria-label="Close image"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[65vh] overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 bg-iron-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                  {activeItem.categoryLabel}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                  {activeItem.description}
                </p>
              </div>

              <button
                onClick={() => {
                  setActiveItem(null);
                  onOpenTrialModal();
                }}
                className="px-5 py-3 rounded-xl bg-gold-500 text-black font-extrabold uppercase tracking-wider text-xs shrink-0 flex items-center gap-1.5 hover:bg-gold-400 transition-colors shadow-lg"
              >
                <Flame className="w-4 h-4 text-black" />
                <span>Visit In Person</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Facility Visit CTA */}
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-card p-8 sm:p-10 rounded-3xl border border-iron-800 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-crimson-500" />
            <span>Apex Prestige Complex, Elite Crossing, Jhansi</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
            Photos Don't Do It Justice. Feel The Iron.
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Book a complimentary trial visit today and test the equipment, steam recovery, and turf yourself.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenTrialModal()}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-black font-extrabold uppercase tracking-wider text-xs sm:text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all"
            >
              Book 1-Day Trial Tour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
