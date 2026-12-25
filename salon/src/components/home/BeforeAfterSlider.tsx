import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GALLERY_DATA } from '../../data/galleryData';
import { useBookingModal } from '../../context/BookingContext';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { Button } from '../common/Button';

export const BeforeAfterSlider: React.FC = () => {
  const { openBooking } = useBookingModal();
  const beforeAfterItems = GALLERY_DATA.filter((item) => item.isBeforeAfter);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage

  const currentItem = beforeAfterItems[selectedIdx] || beforeAfterItems[0];

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    let clientX = 0;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }
    const offset = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (offset / container.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section className="py-20 lg:py-28 bg-noir-950 relative overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Proof & Artistry"
          title="The Noiré Transformation"
          subtitle="Slide to inspect the bespoke color corrections, hair reconstructive smoothing, and royal bridal makeovers crafted at our Civil Lines studio."
        />

        {/* Transformation Category Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 my-10">
          {beforeAfterItems.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedIdx(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                selectedIdx === idx
                  ? 'bg-gold-500 text-noir-950 shadow-gold-glow'
                  : 'bg-noir-900 text-ivory-300 border border-noir-750 hover:border-gold-500/40 hover:text-gold-300'
              }`}
            >
              {item.categoryLabel}
            </button>
          ))}
        </div>

        {/* Main Interactive Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
          {/* Slider Container (7 cols) */}
          <div className="lg:col-span-8">
            <div
              className="relative w-full h-[380px] sm:h-[480px] rounded-xl overflow-hidden shadow-2xl border border-gold-500/30 cursor-ew-resize select-none touch-none"
              onMouseMove={handleSliderMove}
              onTouchMove={handleSliderMove}
            >
              {/* After Image (Full Background) */}
              <img
                src={currentItem.afterImage}
                alt={`After: ${currentItem.title}`}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />
              <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-noir-950/80 backdrop-blur-md rounded border border-gold-400/50 text-[11px] font-bold text-gold-300 uppercase tracking-widest">
                After Noiré
              </div>

              {/* Before Image (Clipped Left Side) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={currentItem.beforeImage}
                  alt={`Before: ${currentItem.title}`}
                  className="absolute inset-0 w-full h-full object-cover object-center max-w-none pointer-events-none"
                  style={{ width: '100%', minWidth: '100%' }}
                />
                <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-noir-950/80 backdrop-blur-md rounded border border-noir-700 text-[11px] font-bold text-ivory-300 uppercase tracking-widest">
                  Before
                </div>
              </div>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 z-30 w-1 bg-gold-300 shadow-[0_0_15px_rgba(215,180,76,0.8)] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold-400 text-noir-950 font-bold flex items-center justify-center shadow-2xl border-2 border-noir-950 text-xs">
                  ↔
                </div>
              </div>

              {/* Interactive Hint */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-noir-950/80 backdrop-blur-md border border-noir-750 text-[10px] sm:text-xs text-ivory-300 tracking-wider">
                Drag or hover to compare results
              </div>
            </div>
          </div>

          {/* Details & Action Panel (4 cols) */}
          <div className="lg:col-span-4 space-y-6 bg-noir-900 border border-gold-500/20 p-6 sm:p-8 rounded-xl shadow-xl">
            <div>
              <span className="text-[10px] uppercase font-semibold tracking-[0.2em] text-gold-400 block mb-1">
                {currentItem.categoryLabel}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50 leading-tight">
                {currentItem.title}
              </h3>
            </div>

            <p className="text-sm text-ivory-300/90 font-light leading-relaxed">
              {currentItem.description}
            </p>

            <div className="p-4 rounded bg-noir-850 border border-noir-750 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-ivory-200">
                <Sparkles className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>{currentItem.transformationDetails}</span>
              </div>
              <div className="flex items-center gap-2 text-ivory-300">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Customized to skin undertone & hair porosity</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="gold"
                fullWidth
                size="md"
                onClick={() => openBooking(currentItem.title)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Book This Look
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
