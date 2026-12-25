import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Home, BookOpen } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = "Page Not Found | Vidyarthi Edge Academy Jhansi";
  }, []);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-brand-primary flex items-center justify-center mx-auto mb-6">
          <GraduationCap className="w-8 h-8" />
        </div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-500 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          404 Error
        </span>
        <h1 className="text-3xl sm:text-4xl font-black font-display text-slate-900 mt-3">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          The page you are looking for might have been moved or doesn't exist. Let's get you back to your preparation tracks.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-brand-primary text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-brand-primary/20"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/courses"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-xs flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>View All Courses</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
