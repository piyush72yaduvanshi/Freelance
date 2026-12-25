import React, { useState, useEffect } from 'react';
import { COURSES_DATA } from '../data/courses';
import { CourseCard } from '../components/courses/CourseCard';
import { Search, Sparkles, BookOpen } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export const CoursesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const { openCounsellingModal } = useModal();

  useEffect(() => {
    document.title = "Classroom Courses & Batches | Vidyarthi Edge Academy Jhansi";
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { label: 'All Batches', value: 'ALL' },
    { label: 'SSC Exams (CGL/CHSL)', value: 'SSC' },
    { label: 'Banking (PO/Clerk)', value: 'Banking' },
    { label: 'UP Police (SI/Constable)', value: 'UP Police' },
    { label: 'Railway (NTPC/ALP)', value: 'Railway' },
    { label: 'Defence (CDS/NDA)', value: 'Defence' },
    { label: '1-Yr Foundation', value: 'Foundation' }
  ];

  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesCat = selectedCategory === 'ALL' || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.targetExams.some((e) => e.toLowerCase().includes(searchQuery.toLowerCase())) ||
      course.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-brand-primary border border-blue-200 uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-brand-primary" />
            Classroom Batches 2025-2026
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-slate-900 tracking-tight">
            Target Batches for Government Examinations
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Choose your target exam. Every course includes daily 1-hour speed tests, complete bilingual study books, and free access to our 200-seat AC library in Elite Chauraha, Jhansi.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search SSC, Bank PO, SI, Railway..."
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

        {/* Courses Cards Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-base font-bold text-slate-700">No batches match "{searchQuery}"</p>
            <p className="text-xs text-slate-500 mt-1">Try searching for SSC, Banking, UP Police, or Foundation.</p>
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

        {/* Bottom Guidance Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
              Confused which batch fits your qualification?
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white">
              Get Free 1-on-1 Exam Strategy Counselling
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Meet our senior academic counselor at Elite Chauraha campus for personalized exam eligibility and syllabus roadmap.
            </p>
          </div>
          <button
            onClick={() => openCounsellingModal("General Exam Selection Guidance")}
            className="shrink-0 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Book Free Strategy Session</span>
          </button>
        </div>

      </div>
    </div>
  );
};
