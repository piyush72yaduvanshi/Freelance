import React, { useState, useEffect } from 'react';
import { GALLERY_DATA } from '../data/galleryData';
import { GalleryItem } from '../types';
import { Sparkles, Eye, X } from 'lucide-react';
import { useBookingModal } from '../context/BookingContext';
import { Button } from '../components/common/Button';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const { openBooking } = useBookingModal();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Lookbook & Transformations | NOIRÉ STUDIO Jhansi";
  }, []);

  const categories = [
    { id: 'all', label: 'All Transformations' },
    { id: 'hair', label: 'Hair & Balayage' },
    { id: 'bridal', label: 'Bridal Artistry' },
    { id: 'groom', label: 'Groom Transformations' },
    { id: 'skin', label: 'Skin & Glow' },
    { id: 'studio', label: 'Studio Interior' },
  ];

  const filteredItems = GALLERY_DATA.filter((item: GalleryItem) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <div className="py-12 sm:py-16 lg:py-24 bg-noir-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Before & After Lookbook</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal tracking-tight mb-4">
            Visual Proof of <br />
            <span className="text-gold-gradient italic">Artistry & Technique</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
            Browse genuine client transformations executed at our Civil Lines studio. From corrective balayage melts to royal wedding glam.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gold-500 text-noir-950 font-bold shadow-gold-glow'
                  : 'bg-noir-900 text-ivory-300 border border-noir-750 hover:border-gold-500/40 hover:text-gold-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item: GalleryItem) => (
            <div
              key={item.id}
              className="group bg-noir-900 border border-noir-800 hover:border-gold-500/40 rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between"
            >
              {/* Image Preview Container */}
              <div
                className="relative h-72 w-full overflow-hidden cursor-pointer bg-noir-950"
                onClick={() => setActiveLightboxItem(item)}
              >
                {item.isBeforeAfter ? (
                  <div className="grid grid-cols-2 h-full w-full">
                    <div className="relative h-full overflow-hidden border-r border-noir-800">
                      <img
                        src={item.beforeImage}
                        alt={`Before: ${item.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                        loading="lazy"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-noir-950/80 text-[10px] uppercase font-bold text-ivory-300 border border-noir-700">
                        Before
                      </span>
                    </div>

                    <div className="relative h-full overflow-hidden">
                      <img
                        src={item.afterImage}
                        alt={`After: ${item.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-gold-500 text-[10px] uppercase font-bold text-noir-950">
                        After
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="relative h-full w-full">
                    <img
                      src={item.singleImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-noir-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 pointer-events-none">
                  <span className="px-4 py-2 bg-noir-900/90 border border-gold-400 text-gold-300 text-xs font-semibold uppercase tracking-wider rounded flex items-center gap-1.5 shadow-xl">
                    <Eye className="w-4 h-4" />
                    Inspect Details
                  </span>
                </div>

                <div className="absolute bottom-2 left-2">
                  <span className="px-2.5 py-1 rounded bg-noir-950/80 backdrop-blur-md border border-noir-700 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                    {item.categoryLabel}
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-6 space-y-3">
                <h3 className="font-serif text-xl text-ivory-50 group-hover:text-gold-200 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-ivory-300/80 font-light leading-relaxed">
                  {item.description}
                </p>

                {item.transformationDetails && (
                  <div className="pt-2 border-t border-noir-800 text-[11px] text-gold-400 font-medium flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{item.transformationDetails}</span>
                  </div>
                )}

                <div className="pt-3">
                  <Button
                    variant="outline"
                    fullWidth
                    size="sm"
                    onClick={() => openBooking(item.title)}
                  >
                    Request This Transformation
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeLightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-noir-950/90 backdrop-blur-md"
            onClick={() => setActiveLightboxItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-noir-900 border border-gold-500/30 rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 p-2 text-ivory-400 hover:text-gold-300 rounded-full hover:bg-noir-800 z-10"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                  {activeLightboxItem.categoryLabel}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50">
                  {activeLightboxItem.title}
                </h3>

                {activeLightboxItem.isBeforeAfter ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                    <div className="space-y-2">
                      <div className="h-72 sm:h-96 rounded-xl overflow-hidden border border-noir-750">
                        <img
                          src={activeLightboxItem.beforeImage}
                          alt="Before"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-center uppercase font-bold tracking-wider text-ivory-400">
                        Original Client State (Before)
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="h-72 sm:h-96 rounded-xl overflow-hidden border border-gold-400">
                        <img
                          src={activeLightboxItem.afterImage}
                          alt="After"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-center uppercase font-bold tracking-wider text-gold-300">
                        Completed Atelier Result (After)
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="h-96 sm:h-[450px] rounded-xl overflow-hidden border border-gold-500/30 my-4">
                    <img
                      src={activeLightboxItem.singleImage}
                      alt={activeLightboxItem.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <p className="text-sm text-ivory-300 font-light leading-relaxed">
                  {activeLightboxItem.description}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-noir-800">
                  <span className="text-xs text-gold-300">
                    {activeLightboxItem.transformationDetails}
                  </span>

                  <Button
                    variant="gold"
                    size="md"
                    onClick={() => {
                      const title = activeLightboxItem.title;
                      setActiveLightboxItem(null);
                      openBooking(title);
                    }}
                    icon={<Sparkles className="w-4 h-4" />}
                  >
                    Book This Style Look
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
