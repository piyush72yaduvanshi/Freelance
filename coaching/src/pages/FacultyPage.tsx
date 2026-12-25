import React, { useEffect } from 'react';
import { FACULTY_DATA } from '../data/faculty';
import { FacultyCard } from '../components/faculty/FacultyCard';
import { Users, Award, ShieldCheck, BookOpenCheck, Sparkles } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export const FacultyPage: React.FC = () => {
  const { openCounsellingModal } = useModal();

  useEffect(() => {
    document.title = "Expert Faculty & Subject Mentors | Vidyarthi Edge Academy Jhansi";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-brand-primary border border-blue-200 uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5 text-brand-primary" />
            Core Academic Faculty Panel
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-slate-900 tracking-tight">
            Learn from Educators Who Have Cleared & Mentored Top Ranks
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            At Vidyarthi Edge, we believe great results require uncompromising teaching standards. Meet our permanent faculty members stationed full-time at our Jhansi campuses.
          </p>
        </div>

        {/* Faculty Quality Trust Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-brand-primary flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 font-display">10+ Years Avg Experience</h4>
              <p className="text-xs text-slate-500 mt-0.5">Vetted mentors with proven past selection track record.</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 font-display">Permanent Full-Time Faculty</h4>
              <p className="text-xs text-slate-500 mt-0.5">Available on campus for 1-on-1 doubts till 8:00 PM.</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <BookOpenCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 font-display">Author of Own Class Books</h4>
              <p className="text-xs text-slate-500 mt-0.5">Comprehensive bilingual material curated in-house.</p>
            </div>
          </div>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FACULTY_DATA.map((faculty) => (
            <FacultyCard key={faculty.id} faculty={faculty} />
          ))}
        </div>

        {/* Demo Invite Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
              Want to experience their lecture before enrolling?
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white">
              Attend a Free 2-Day Classroom Lecture
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Sit in the live classroom, interact with our faculty members, and evaluate our calculation shortcuts yourself.
            </p>
          </div>
          <button
            onClick={() => openCounsellingModal("Faculty Demo Lecture Experience")}
            className="shrink-0 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Book Demo Class with Faculty</span>
          </button>
        </div>

      </div>
    </div>
  );
};
