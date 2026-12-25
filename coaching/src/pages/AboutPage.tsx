import React, { useEffect } from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { 
  GraduationCap, 
  ShieldCheck, 
  Library, 
  CheckCircle2, 
  Sparkles, 
  Target
} from 'lucide-react';
import { useModal } from '../context/ModalContext';

export const AboutPage: React.FC = () => {
  const { openCounsellingModal } = useModal();

  useEffect(() => {
    document.title = "About Us & Infrastructure | Vidyarthi Edge Academy Jhansi";
    window.scrollTo(0, 0);
  }, []);

  const milestones = [
    { year: "2012", title: "Foundation in Jhansi", desc: "Started with a single 25-student batch near Sadar Bazar focusing exclusively on SSC CGL." },
    { year: "2016", title: "Flagship Campus at Elite Chauraha", desc: "Expanded to Civil Lines with smart multimedia classrooms and full-time faculty panel." },
    { year: "2019", title: "Launch of 200-Seat AC Library", desc: "Introduced Jhansi's first disciplined 14-hour study library with daily subject doubt counters." },
    { year: "2024", title: "4,850+ Selections Milestone", desc: "Ranked #1 competitive exam coaching in the Bundelkhand region with selections across 20+ government departments." },
  ];

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-brand-primary border border-blue-200 uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-brand-primary" />
            About Vidyarthi Edge Academy
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-slate-900 tracking-tight">
            Building Jhansi's Strongest Foundation for Government Careers
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Founded in 2012, Vidyarthi Edge Academy was established with one uncompromising mission: to deliver national-standard competitive exam coaching right here in Jhansi, Uttar Pradesh.
          </p>
        </div>

        {/* Core Narrative / Origin Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 leading-tight">
              A Culture of Discipline, Structured Mentorship & Unapologetic Focus
            </h2>
            <p>
              For years, serious aspirants from Jhansi, Lalitpur, Mauranipur, and Orai had to migrate to Delhi or Prayagraj, enduring expensive living costs and overcrowded batches of 500+ students where individual attention was impossible.
            </p>
            <p>
              Vidyarthi Edge changed that reality. By assembling top-tier faculty with 10+ years of proven selection history and capping our batches strictly at 40-45 students, we brought top-caliber pedagogy home to Bundelkhand.
            </p>
            <p>
              Today, our students consistently outperform metropolitan coaching centers, securing All-India Ranks like <strong>AIR 42 in SSC CGL</strong>, <strong>State Rank 18 in UP Police SI</strong>, and hundreds of Bank PO selections annually.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-2xl font-black text-brand-primary font-display">4,850+</span>
                <p className="text-xs text-slate-600 font-bold mt-0.5">Government Officers Selected</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-2xl font-black text-amber-500 font-display">12+ Years</span>
                <p className="text-xs text-slate-600 font-bold mt-0.5">Of Academic Excellence</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-primary/30 rounded-full blur-2xl" />
              <h3 className="text-xl font-extrabold font-display text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-amber-400" />
                The 4-Step Success Framework
              </h3>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Phase 1 - Root Concepts:</strong> Zero-level fundamentals and calculation speed building.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Phase 2 - 5,000+ PYQ Mastery:</strong> In-depth classroom discussion of all TCS pattern shifts.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Phase 3 - Daily Timed Tests:</strong> Sectional mock tests with negative marking analytics.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Phase 4 - Doubt Elimination:</strong> 1-on-1 mentor guidance until 8:00 PM daily.</span>
                </li>
              </ul>

              <button
                onClick={() => openCounsellingModal("About Page Demo Tour")}
                className="mt-6 w-full py-3 rounded-xl bg-brand-primary hover:bg-blue-600 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Visit Jhansi Campus & Library</span>
              </button>
            </div>
          </div>
        </div>

        {/* Infrastructure Highlights */}
        <div className="mb-20">
          <SectionHeading
            badge="World-Class Infrastructure in Jhansi"
            title="Designed for Deep Focus and Uninterrupted Study"
            subtitle="Explore the facilities built to give every student an unfair competitive edge."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-primary flex items-center justify-center mb-4">
                <Library className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold font-display text-slate-900">
                200-Seat AC Self-Study Library
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pin-drop silence, ergonomic chairs, individual high-power charging points, and 100 Mbps high-speed Wi-Fi open from 7:00 AM to 8:30 PM everyday.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold font-display text-slate-900">
                Multimedia Smart Classrooms
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Interactive digital boards for visual diagrams, animated geometry proofs, and slide-based historical timelines in air-conditioned acoustic rooms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold font-display text-slate-900">
                Daily One-on-One Doubt Counter
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Dedicated subject teachers stationed outside classrooms to solve every single question before you head home. No query left unanswered.
              </p>
            </div>
          </div>
        </div>

        {/* Historical Timeline */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 mb-16">
          <h3 className="text-xl sm:text-2xl font-black font-display text-slate-900 mb-8 text-center">
            Our Journey Over the Last 12 Years
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative">
                <span className="text-xs font-black text-brand-primary bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                  {m.year}
                </span>
                <h4 className="text-base font-extrabold font-display text-slate-900 mt-3">
                  {m.title}
                </h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Campus Location Cues */}
        <div className="text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Visit Us In Person</p>
          <p className="text-base sm:text-lg font-bold text-slate-800">
            Main Flagship Campus: Near Elite Chauraha, Civil Lines, Jhansi • City Center: Sadar Bazar Main Road, Jhansi
          </p>
        </div>

      </div>
    </div>
  );
};
