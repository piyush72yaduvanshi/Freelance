import React, { useMemo, useState } from 'react';
import {
  Compass, ArrowUpRight, X, CheckCircle2, MapPin, Phone, Mail,
  Sparkles, Menu, Layers, Ruler, Lightbulb, Sofa
} from 'lucide-react';
import { PROCESS_STEPS, PROJECTS, TEAM, type Project } from './data/projects';

export default function App() {
  const [filter, setFilter] = useState<'All' | Project['category']>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [consultDone, setConsultDone] = useState(false);

  const visibleProjects = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const scrollTo = (id: string) => {
    setMobileMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#1C1B19] overflow-x-hidden">
      <div className="bg-[#1C1B19] text-[#E6DFD3] text-[11px] py-2 px-4 text-center tracking-wide">
        <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-[#C3A982]" />
        DEMO SHOWCASE: Kala & Form Studio — Bespoke Architecture & Interiors | Jhansi
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#F5F3EE]/95 backdrop-blur-md border-b border-[#E1DCD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <Compass className="w-6 h-6 text-[#7C6F5B]" />
            <span className="font-serif text-2xl font-bold tracking-tight">Kala &amp; Form</span>
          </a>
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] font-semibold text-[#4A463E]">
            {[['Portfolio', 'portfolio'], ['Transform', 'before-after'], ['Services', 'services'], ['Process', 'process'], ['Team', 'team'], ['Contact', 'contact']].map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-[#1C1B19] transition">{l}</button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => scrollTo('contact')} className="px-5 py-2.5 rounded-full bg-[#1C1B19] text-[#F5F3EE] text-xs font-semibold uppercase tracking-wider hover:bg-[#3A3731] transition">
              Book Consultation
            </button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {mobileMenu && (
          <div className="lg:hidden border-t border-[#E1DCD1] bg-[#F5F3EE] px-6 py-4 space-y-2.5 text-sm font-medium">
            {[['Portfolio', 'portfolio'], ['Transform', 'before-after'], ['Services', 'services'], ['Process', 'process'], ['Team', 'team'], ['Contact', 'contact']].map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-1">{l}</button>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-7">
            <p className="text-xs uppercase tracking-[0.26em] text-[#7C6F5B] font-semibold">Spatial Architecture • Turnkey Interiors</p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.03] tracking-tight">
              Quiet Spaces, <span className="italic">Thoughtfully</span> Composed.
            </h1>
            <p className="text-base text-[#5C574E] max-w-xl leading-relaxed">
              We craft tactile homes, boutique hospitality spaces, and serene workplaces rooted in natural stone, solid timber, and enduring proportion.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button onClick={() => scrollTo('portfolio')} className="px-7 py-3.5 rounded-full bg-[#1C1B19] text-[#F5F3EE] text-xs font-semibold uppercase tracking-widest hover:bg-[#7C6F5B] transition flex items-center gap-2">
                View Selected Works <ArrowUpRight className="w-4 h-4" />
              </button>
              <button onClick={() => scrollTo('before-after')} className="px-7 py-3.5 rounded-full border border-[#C6BEB0] text-xs font-semibold uppercase tracking-widest hover:bg-[#EAE5DC] transition">
                Before &amp; After
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t border-[#D8D1C4] pt-6">
            {[['65+', 'Projects Delivered'], ['11 Yr', 'Design Practice'], ['100%', 'Turnkey Control']].map(([v, l]) => (
              <div key={l}>
                <div className="font-serif text-3xl sm:text-4xl font-semibold">{v}</div>
                <div className="text-[11px] uppercase tracking-wider text-[#6F6A60] mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-[2rem] overflow-hidden aspect-[16/9] lg:aspect-[21/9] bg-[#E3DDD2] shadow-2xl shadow-[#1C1B19]/10">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85" alt="Architectural living room" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-[#E1DCD1]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#7C6F5B] font-semibold mb-2">Selected Portfolio</p>
            <h2 className="font-serif text-4xl sm:text-5xl">Built Works ({visibleProjects.length})</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['All', 'Residential', 'Villa', 'Commercial', 'Hospitality'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition ${filter === cat ? 'bg-[#1C1B19] text-[#F5F3EE]' : 'border border-[#D5CEC2] text-[#4A463E] hover:border-[#1C1B19]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((p) => (
            <article key={p.id} onClick={() => setActiveProject(p)} className="group cursor-pointer space-y-3">
              <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-[#E3DDD2]">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              </div>
              <div className="flex items-start justify-between gap-2 pt-1">
                <div>
                  <h3 className="font-serif text-2xl font-semibold group-hover:text-[#7C6F5B] transition-colors">{p.title}</h3>
                  <p className="text-xs text-[#6F6A60]">{p.category} • {p.location} • {p.areaSqFt}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#7C6F5B] shrink-0 mt-1" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Before / After Slider */}
      <section id="before-after" className="bg-[#1C1B19] text-[#F5F3EE] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs uppercase tracking-[0.24em] text-[#C3A982] font-semibold">Spatial Transformation</p>
            <h2 className="font-serif text-4xl sm:text-5xl">Before &amp; After Drag Showcase</h2>
            <p className="text-xs text-[#B8B1A5]">Slide the handle to compare a raw structural shell with the finished living sanctuary.</p>
          </div>

          <div className="relative rounded-3xl overflow-hidden aspect-[16/9] select-none bg-[#2D2B27] shadow-2xl">
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85" alt="After renovation" className="absolute inset-0 w-full h-full object-cover" />
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80"
              alt="Before renovation"
              className="absolute inset-0 w-full h-full object-cover grayscale contrast-90 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            />
            <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none" style={{ left: `${sliderPos}%` }}>
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#1C1B19] flex items-center justify-center font-bold text-xs shadow-xl">⇄</div>
            </div>
            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 rounded-full bg-black/60 text-white text-[10px] font-bold uppercase tracking-wider pointer-events-none">Before</span>
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1 rounded-full bg-[#C3A982] text-[#1C1B19] text-[10px] font-bold uppercase tracking-wider pointer-events-none">After</span>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after slider"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-x"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-[#7C6F5B] font-semibold mb-2">Disciplines</p>
          <h2 className="font-serif text-4xl sm:text-5xl">Studio Services</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            [Ruler, 'Space Planning', 'Ergonomic architectural layouts, Vastu-balanced flow, and circulation clarity.'],
            [Layers, 'Turnkey Execution', 'End-to-end civil, false ceiling, joinery, electrical, and painting supervision.'],
            [Lightbulb, 'Lighting Architecture', 'Layered ambient, cove, and sculptural accent lighting tuned for mood.'],
            [Sofa, 'Bespoke Styling', 'Custom sofas, Bhadohi rugs, drapery, art pieces, and tabletop finishing.'],
          ].map(([Icon, title, desc]: any) => (
            <div key={title} className="bg-white rounded-3xl p-7 border border-[#E1DCD1] space-y-3">
              <Icon className="w-6 h-6 text-[#7C6F5B]" />
              <h3 className="font-serif text-2xl font-semibold">{title}</h3>
              <p className="text-xs text-[#5C574E] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-[#ECE8E0] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#7C6F5B] font-semibold mb-2">Methodology</p>
            <h2 className="font-serif text-4xl sm:text-5xl">Our 5-Stage Design Process</h2>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((s) => (
              <div key={s.num} className="bg-[#F5F3EE] rounded-2xl p-6 border border-[#DCD5C7] space-y-2">
                <div className="font-serif text-3xl text-[#7C6F5B]">{s.num}</div>
                <h3 className="font-serif text-xl font-semibold">{s.title}</h3>
                <p className="text-xs text-[#5C574E] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#7C6F5B] font-semibold mb-2">Leadership</p>
          <h2 className="font-serif text-4xl sm:text-5xl">Meet the Studio</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {TEAM.map((m) => (
            <div key={m.name} className="text-center space-y-3">
              <div className="rounded-3xl overflow-hidden aspect-[4/5] bg-[#E3DDD2]">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover object-top" loading="lazy" />
              </div>
              <h3 className="font-serif text-2xl font-semibold">{m.name}</h3>
              <p className="text-xs uppercase tracking-wider text-[#7C6F5B] font-semibold">{m.role} • {m.exp}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white border border-[#E1DCD1]">
          <div className="lg:col-span-5 bg-[#1C1B19] text-[#F5F3EE] p-8 sm:p-10 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl">Begin a Conversation</h2>
            <p className="text-xs sm:text-sm text-[#B8B1A5] leading-relaxed">Share your floor plan or renovation timeline to schedule an initial design walkthrough.</p>
            <div className="space-y-3.5 text-sm text-[#D6D0C5]">
              <div className="flex gap-3"><MapPin className="w-4 h-4 text-[#C3A982] shrink-0 mt-1" /><span>Studio 4, Civil Lines Enclave, Jhansi, UP 284001</span></div>
              <div className="flex gap-3"><Phone className="w-4 h-4 text-[#C3A982] shrink-0 mt-1" /><span>+91 98765 43210 (Demo)</span></div>
              <div className="flex gap-3"><Mail className="w-4 h-4 text-[#C3A982] shrink-0 mt-1" /><span>hello@kalaandform.demo</span></div>
            </div>
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10">
            {consultDone ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h3 className="font-serif text-2xl font-bold">Consultation Scheduled!</h3>
                <p className="text-sm text-[#5C574E]">Our principal architect will contact you within 24 hours. (Demo mode)</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setConsultDone(true); }} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Full Name" className="px-4 py-3 rounded-xl border border-[#D8D1C4] text-sm" />
                  <input required placeholder="Phone / WhatsApp" className="px-4 py-3 rounded-xl border border-[#D8D1C4] text-sm" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <select className="px-4 py-3 rounded-xl border border-[#D8D1C4] text-sm bg-white">
                    <option>Full Home Interior</option>
                    <option>Villa Architecture</option>
                    <option>Café / Commercial Space</option>
                    <option>Kitchen &amp; Living Renovation</option>
                  </select>
                  <input placeholder="Approx. Area (sq.ft)" className="px-4 py-3 rounded-xl border border-[#D8D1C4] text-sm" />
                </div>
                <textarea rows={3} placeholder="Tell us about your project vision and preferred move-in date..." className="w-full px-4 py-3 rounded-xl border border-[#D8D1C4] text-sm" />
                <button type="submit" className="px-8 py-3.5 rounded-full bg-[#1C1B19] text-[#F5F3EE] text-xs font-semibold uppercase tracking-widest hover:bg-[#7C6F5B] transition">Request Studio Visit</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-[#161513] text-[#9E978B] py-10 text-center text-xs">
        <p>© {new Date().getFullYear()} Kala &amp; Form Studio — Interior Design Portfolio Demo. Fictional projects &amp; contacts.</p>
      </footer>

      {/* Project Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActiveProject(null)}>
          <div className="bg-[#F5F3EE] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[16/9]">
              <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
              <button onClick={() => setActiveProject(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-[11px] uppercase tracking-widest font-semibold text-[#7C6F5B]">{activeProject.category} • {activeProject.year}</div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold">{activeProject.title}</h3>
                <p className="text-xs text-[#6F6A60]">{activeProject.location}</p>
              </div>
              <p className="text-sm text-[#4A463E] leading-relaxed">{activeProject.summary}</p>
              <div className="grid grid-cols-3 gap-4 bg-white p-4 rounded-2xl border border-[#E1DCD1] text-xs">
                <div><div className="text-[#7C6F5B]">Area</div><div className="font-bold mt-0.5">{activeProject.areaSqFt}</div></div>
                <div><div className="text-[#7C6F5B]">Duration</div><div className="font-bold mt-0.5">{activeProject.duration}</div></div>
                <div><div className="text-[#7C6F5B]">Budget Tier</div><div className="font-bold mt-0.5">{activeProject.budget}</div></div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2">Material Palette</div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.palette.map((m) => <span key={m} className="px-3 py-1 rounded-full bg-[#E8E2D7] text-xs font-medium">{m}</span>)}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2">Scope of Work</div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#4A463E]">
                  {activeProject.scope.map((s) => <div key={s} className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#7C6F5B]" /> {s}</div>)}
                </div>
              </div>
              <button onClick={() => { setActiveProject(null); scrollTo('contact'); }} className="w-full py-3.5 rounded-full bg-[#1C1B19] text-[#F5F3EE] text-xs font-semibold uppercase tracking-widest hover:bg-[#7C6F5B] transition">
                Discuss a Similar Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
