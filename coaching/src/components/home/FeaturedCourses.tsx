import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES_DATA } from '../../data/courses';
import { CourseCard } from '../courses/CourseCard';
import { SectionHeading } from '../common/SectionHeading';
import { ArrowRight } from 'lucide-react';

export const FeaturedCourses: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'SSC', 'Banking', 'UP Police', 'Railway', 'Defence', 'Foundation'];

  const filteredCourses = activeCategory === 'ALL'
    ? COURSES_DATA
    : COURSES_DATA.filter((c) => c.category === activeCategory);

  return (
    <section className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Target Exam Programs"
          title="Targeted Batches Designed for Single-Attempt Selection"
          subtitle="Rigorous classroom syllabus, bilingual study notes, and daily timed mock drills tailored for Central & State Government examinations."
        />

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20 scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'All Batches (7)' : cat}
            </button>
          ))}
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.slice(0, 6).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Bottom View All Link */}
        <div className="mt-12 text-center">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-sm shadow-sm transition-all group"
          >
            <span>View All Batches & Schedules</span>
            <ArrowRight className="w-4 h-4 text-brand-primary group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};
