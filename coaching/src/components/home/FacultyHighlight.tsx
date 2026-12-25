import React from 'react';
import { Link } from 'react-router-dom';
import { FACULTY_DATA } from '../../data/faculty';
import { FacultyCard } from '../faculty/FacultyCard';
import { SectionHeading } from '../common/SectionHeading';
import { ArrowRight, Users } from 'lucide-react';

export const FacultyHighlight: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Permanent Full-Time Mentors"
          title="Learn Directly from Subject Masters & Ex-Exam Rankers"
          subtitle="No junior doubt helpers or part-time interns. Every core subject is led by a veteran educator with 10+ years of proven selection track record."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FACULTY_DATA.slice(0, 3).map((faculty) => (
            <FacultyCard key={faculty.id} faculty={faculty} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/faculty"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-sm shadow-sm transition-all group"
          >
            <Users className="w-4 h-4 text-brand-primary" />
            <span>Meet Our Complete Faculty Panel</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};
