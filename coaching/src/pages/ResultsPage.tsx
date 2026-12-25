import React, { useState, useEffect } from 'react';
import { TOPPERS_DATA, RESULT_YEAR_STATS } from '../data/results';
import { ResultCard } from '../components/results/ResultCard';
import { Trophy, Search, Sparkles } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export const ResultsPage: React.FC = () => {
  const [selectedExam, setSelectedExam] = useState<string>('ALL');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [searchName, setSearchName] = useState('');
  const { openCounsellingModal } = useModal();

  useEffect(() => {
    document.title = "Hall of Fame & Exam Results | Vidyarthi Edge Academy Jhansi";
    window.scrollTo(0, 0);
  }, []);

  const examOptions = ['ALL', 'SSC', 'Banking', 'UP Police', 'Railway', 'Defence'];
  const yearOptions = ['ALL', '2024', '2023'];

  const filteredToppers = TOPPERS_DATA.filter((topper) => {
    const matchExam = selectedExam === 'ALL' || topper.category === selectedExam;
    const matchYear = selectedYear === 'ALL' || topper.year.toString() === selectedYear;
    const matchSearch =
      topper.name.toLowerCase().includes(searchName.toLowerCase()) ||
      topper.post.toLowerCase().includes(searchName.toLowerCase()) ||
      topper.exam.toLowerCase().includes(searchName.toLowerCase()) ||
      topper.homeTown.toLowerCase().includes(searchName.toLowerCase());
    return matchExam && matchYear && matchSearch;
  });

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            Verified Selections & Hall of Fame
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-slate-900 tracking-tight">
            Our Selections Speak Louder Than Words
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Discover our classroom rankers from Jhansi who turned their dedication into top Central & State Government appointments.
          </p>
        </div>

        {/* Top Annual Performance Dashboard Metrics */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 mb-12 border border-slate-800 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">Consistent Performance Track</span>
              <h3 className="text-2xl sm:text-3xl font-black font-display text-white mt-1">4,850+ Selections Since 2012</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md">
                Year-over-year selection growth across Central Ministries, Public Sector Banks, Police & Railways.
              </p>
            </div>

            {/* Year Wise Breakdown Mini-Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
              {RESULT_YEAR_STATS.map((stat) => (
                <div key={stat.year} className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 text-center">
                  <span className="text-xs text-slate-400 block font-bold">{stat.year} Selections</span>
                  <strong className="text-xl sm:text-2xl font-black text-amber-400 font-display">{stat.selections}+</strong>
                  <span className="text-[10px] text-emerald-400 block mt-0.5">SSC: {stat.ssc} | Police: {stat.police}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter and Search Dashboard */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search topper name, rank, post, or area..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            {/* Exam & Year Filters */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {examOptions.map((exam) => (
                  <button
                    key={exam}
                    onClick={() => setSelectedExam(exam)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedExam === exam
                        ? 'bg-brand-primary text-white shadow-sm'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {exam === 'ALL' ? 'All Exams' : exam}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 border-l border-slate-200 pl-2">
                {yearOptions.map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setSelectedYear(yr)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedYear === yr
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {yr === 'ALL' ? 'All Years' : yr}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Results Grid */}
        {filteredToppers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredToppers.map((topper) => (
              <ResultCard key={topper.id} topper={topper} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-base font-bold text-slate-700">No results found for your search filters</p>
            <p className="text-xs text-slate-500 mt-1">Try resetting the exam or year filter.</p>
            <button
              onClick={() => {
                setSelectedExam('ALL');
                setSelectedYear('ALL');
                setSearchName('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-brand-primary text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Conversion Prompt */}
        <div className="mt-16 text-center bg-slate-100 rounded-2xl p-8 border border-slate-200 max-w-3xl mx-auto">
          <h3 className="text-xl font-extrabold font-display text-slate-900">
            Want Your Name & Photo on This Board in the Next Exam?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Join the new batch starting this Monday. Attend 2 free demo classes to inspect our speed techniques.
          </p>
          <button
            onClick={() => openCounsellingModal("Admission for Next Selection Cycle")}
            className="mt-5 px-7 py-3 rounded-xl bg-brand-primary hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Join Vidyarthi Edge Classroom Batch</span>
          </button>
        </div>

      </div>
    </div>
  );
};
