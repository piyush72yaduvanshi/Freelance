import React, { useState, useEffect } from 'react';
import { STUDY_MATERIALS_DATA } from '../data/studyMaterial';
import { MaterialCard } from '../components/studyMaterial/MaterialCard';
import { Download, Search, Sparkles } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export const StudyMaterialPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const { openCounsellingModal } = useModal();

  useEffect(() => {
    document.title = "Free Study Material, Mock Tests & PYQ Papers | Vidyarthi Edge Jhansi";
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { label: 'All Resources', value: 'ALL' },
    { label: 'Class Notes', value: 'Notes' },
    { label: 'Mock Test Papers', value: 'Mock Tests' },
    { label: 'Current Affairs', value: 'Current Affairs' },
    { label: 'Previous Years Solved (PYQ)', value: 'Previous Papers' },
    { label: 'Formula Sheets', value: 'Formula Sheets' }
  ];

  const filteredMaterials = STUDY_MATERIALS_DATA.filter((mat) => {
    const matchesCat = selectedCategory === 'ALL' || mat.category === selectedCategory;
    const matchesSearch =
      mat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.examTarget.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider mb-3">
            <Download className="w-3.5 h-3.5 text-emerald-600" />
            Free Digital Resource Hub
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-slate-900 tracking-tight">
            High-Yield Study Notes, Formula Sheets & Mock Papers
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Curated by our senior faculty members in Jhansi. Download 100% verified PDF revision notes, previous 5 years TCS shift papers, and monthly current affairs digests for free.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search notes, formulas, Mool Vidhi, PYQ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat.value
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Materials Grid */}
        {filteredMaterials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredMaterials.map((resource) => (
              <MaterialCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-base font-bold text-slate-700">No resources found for "{searchQuery}"</p>
            <p className="text-xs text-slate-500 mt-1">Try searching with different subject keywords.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Classroom Hardcopy Books Callout */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
              Looking for Complete Printed Book Bundles?
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white">
              Printed Books & 200-Seat Library Access
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              All enrolled classroom students receive complete 8-book spiral-bound study kits, daily physical worksheets, and full access to our Jhansi test lab.
            </p>
          </div>
          <button
            onClick={() => openCounsellingModal("Printed Study Kit & Batch Inquiry")}
            className="shrink-0 px-6 py-3 rounded-xl bg-brand-primary hover:bg-blue-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Inquire for Classroom Batches</span>
          </button>
        </div>

      </div>
    </div>
  );
};
