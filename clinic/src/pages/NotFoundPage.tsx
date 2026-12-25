import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Frown } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-20">
      <div className="text-center space-y-6 max-w-md mx-auto">
        <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
          <Frown className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-extrabold text-slate-300 font-display">404</h1>
          <h2 className="text-2xl font-extrabold text-slate-900">Page Not Found</h2>
          <p className="text-sm text-slate-600">
            Sorry, the page you're looking for doesn't exist or may have been moved.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            to="/"
            className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-md flex items-center gap-2 transition-all"
          >
            <Home className="w-4 h-4" />
            Go to Homepage
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};
