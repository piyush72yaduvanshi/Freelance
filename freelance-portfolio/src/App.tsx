import React, { useState } from 'react';
import {
  Code2, ExternalLink, MessageCircle, Sparkles, CheckCircle2,
  Smartphone, Zap, ShieldCheck, Layers, ArrowRight, Terminal
} from 'lucide-react';

interface DemoSite {
  id: string;
  folder: string;
  name: string;
  category: string;
  tagline: string;
  port: number;
  stack: string;
  accent: string;
  image: string;
  highlights: string[];
}

const DEMOS: DemoSite[] = [
  {
    id: 'clinic', folder: 'clinic', name: 'Careline Dental & Implant Center', category: 'Healthcare',
    tagline: '6 MDS specialists, department filters, fees & availability badges, appointment booking.',
    port: 5173, stack: 'React 19 • Vite 8 • Tailwind v4', accent: 'from-sky-500/20 to-teal-500/20',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    highlights: ['6 Specialists', '8 Departments', 'Appointment Modal']
  },
  {
    id: 'coaching', folder: 'coaching', name: 'Vidyarthi Edge Academy', category: 'Education',
    tagline: 'Courses, toppers hall, faculty profiles, study resources, and counselling modals.',
    port: 5174, stack: 'React 19 • Vite 8 • Tailwind v4', accent: 'from-indigo-500/20 to-blue-500/20',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    highlights: ['Course Details', 'Results & Toppers', 'Study Material']
  },
  {
    id: 'furniture', folder: 'furniture', name: 'Virasat Home Studio', category: 'E-Commerce',
    tagline: '18 handcrafted pieces with search, filter, sort, wishlist, and live cart drawer.',
    port: 5175, stack: 'React 18 • Vite 6 • Tailwind v3', accent: 'from-amber-500/20 to-orange-500/20',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    highlights: ['18 Products', 'Cart & Wishlist', 'Product Modal']
  },
  {
    id: 'gym', folder: 'Gym', name: 'Iron District Fitness', category: 'Fitness',
    tagline: 'Bold dark gym branding with 6 trainers, class schedule timetable & BMI calculator.',
    port: 5176, stack: 'React 19 • Vite 8 • Tailwind v4', accent: 'from-yellow-500/20 to-amber-600/20',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
    highlights: ['BMI Calculator', 'Class Schedule', '6 Trainers']
  },
  {
    id: 'hotel', folder: 'hotel', name: 'The Bundela Grand', category: 'Hospitality',
    tagline: '10 rooms & villas, live check-in/out & guest price estimator, dining & offers.',
    port: 5177, stack: 'React 18 • Vite 6 • Tailwind v3', accent: 'from-emerald-500/20 to-amber-500/20',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
    highlights: ['10 Rooms & Villas', 'Booking Bar', 'Gallery Lightbox']
  },
  {
    id: 'interior', folder: 'interior_designer', name: 'Kala & Form Studio', category: 'Architecture',
    tagline: 'Minimalist portfolio with 10 projects and interactive Before/After drag slider.',
    port: 5178, stack: 'React 18 • Vite 6 • Tailwind v3', accent: 'from-stone-500/20 to-amber-500/20',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
    highlights: ['10 Projects', 'Before/After Slider', '5-Step Process']
  },
  {
    id: 'realestate', folder: 'real_state', name: 'PrimeNest Realty', category: 'Real Estate',
    tagline: '15 verified listings, Buy/Rent toggle, search/sort, EMI calculator & map.',
    port: 5179, stack: 'React 18 • Vite 6 • Tailwind v3', accent: 'from-blue-500/20 to-amber-500/20',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    highlights: ['15 Properties', 'EMI Calculator', 'Buy & Rent']
  },
  {
    id: 'salon', folder: 'salon', name: 'NOIRÉ STUDIO', category: 'Beauty & Bridal',
    tagline: 'Noir & gold luxury unisex atelier with services, bridal suites & before/after slider.',
    port: 5180, stack: 'React 18 • Vite 6 • Tailwind v3', accent: 'from-amber-400/20 to-zinc-700/20',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
    highlights: ['9 Pages', 'Bridal Atelier', 'Booking Modal']
  },
  {
    id: 'wedding', folder: 'wedding_planner', name: 'Utsav Royale', category: 'Events & Weddings',
    tagline: 'Romantic royal wedding planner with packages, partner venues & gallery.',
    port: 5181, stack: 'React 18 • Vite 6 • Tailwind v3', accent: 'from-rose-500/20 to-amber-500/20',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    highlights: ['3 Packages', '4 Partner Venues', 'Event Portfolio']
  },
];

export default function App() {
  const [filter, setFilter] = useState('All');
  const [inquirySent, setInquirySent] = useState(false);

  const visible = filter === 'All' ? DEMOS : DEMOS.filter((d) => d.category === filter);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#09090B]/90 backdrop-blur border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <span>Studio<span className="text-amber-400">Showcase</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400 font-medium">
            <a href="#demos" className="hover:text-white transition">9 Live Demos</a>
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#why" className="hover:text-white transition">Why Me</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20saw%20your%209%20website%20demos%20and%20would%20like%20to%20discuss%20a%20website%20for%20my%20business."
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-extrabold flex items-center gap-1.5 transition"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center space-y-7">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-amber-400 text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" /> Freelance Web Developer Portfolio
        </span>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] max-w-4xl mx-auto">
          Premium Business Websites That Turn <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">Visitors Into Clients.</span>
        </h1>
        <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Explore 9 handcrafted, industry-specific demo websites built for clinics, coaching institutes, showrooms, gyms, hotels, interior designers, real estate agencies, salons, and wedding planners.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <a href="#demos" className="px-7 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm flex items-center gap-2 transition">
            Explore All 9 Demos <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="px-7 py-3.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-white font-semibold text-sm transition">
            Request Custom Quote
          </a>
        </div>
      </section>

      {/* Demo Showcase */}
      <section id="demos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">Interactive Portfolio</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">9 Complete Industry Demos</h2>
            <p className="text-xs text-zinc-400 mt-1.5 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-amber-400" /> Local dev links assume each project is running on its configured port (see <code className="text-zinc-200">PROJECT_SETUP_GUIDE.md</code>).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', ...DEMOS.map((d) => d.category)].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${filter === cat ? 'bg-amber-400 text-zinc-950' : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((demo) => (
            <article key={demo.id} className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl overflow-hidden hover:border-amber-400/50 transition-all flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-800">
                <img src={demo.image} alt={demo.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className={`absolute inset-0 bg-gradient-to-t ${demo.accent} via-transparent to-transparent`} />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-zinc-950/85 backdrop-blur border border-white/10 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  {demo.category}
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-zinc-950/85 font-mono text-[10px] text-zinc-300">
                  :{demo.port}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="text-[11px] font-mono text-zinc-500">/{demo.folder} • {demo.stack}</div>
                  <h3 className="text-xl font-bold text-white">{demo.name}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{demo.tagline}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {demo.highlights.map((h) => (
                      <span key={h} className="text-[10px] px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 font-medium">{h}</span>
                    ))}
                  </div>
                </div>

                <a
                  href={`http://localhost:${demo.port}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl bg-zinc-100 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 transition"
                >
                  View Local Demo (:{demo.port}) <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-zinc-900/50 border-y border-zinc-800/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">What I Deliver</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">End-to-End Business Websites</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              [Layers, 'Custom Brand Design', 'Zero generic templates. Every business gets its own distinct color system, typography, and layout.'],
              [Smartphone, 'Mobile-First Responsive', 'Engineered for smooth viewing on phones, tablets, laptops, and large monitors.'],
              [Zap, 'Fast Modern Stack', 'Built with React, TypeScript, Vite & Tailwind CSS for instant load speeds and clean SEO foundations.'],
              [ShieldCheck, 'Conversion Ready', 'WhatsApp CTAs, interactive booking forms, calculators, filters, and clear trust signals.'],
            ].map(([Icon, title, desc]: any) => (
              <div key={title} className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 space-y-3">
                <Icon className="w-6 h-6 text-amber-400" />
                <h3 className="font-bold text-base">{title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section id="why" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold">Why Local Businesses Choose Me</h2>
        <div className="grid sm:grid-cols-3 gap-6 text-left">
          {[
            ['7–14 Day Turnaround', 'Go from discovery call to live, mobile-tested business website in under two weeks.'],
            ['Transparent Fixed Pricing', 'No surprise agency retainers — clear scope, revisions included, and full source ownership.'],
            ['Built for Indian Customers', 'WhatsApp booking hooks, INR pricing, Google Maps embeds, and regional trust cues built in.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-base">{t}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-8 sm:p-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold">Ready to Launch Your Business Website?</h2>
            <p className="text-sm text-zinc-400">Pick a demo you liked and send a quick note — I’ll respond with timeline &amp; pricing.</p>
          </div>
          {inquirySent ? (
            <div className="text-center py-8 space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="font-bold text-xl">Enquiry Sent!</h3>
              <p className="text-xs text-zinc-400">Demo confirmation — connect your preferred email/WhatsApp handler when deploying.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setInquirySent(true); }} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required placeholder="Your Name" className="px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm focus:outline-none focus:border-amber-400" />
                <input required placeholder="Phone / WhatsApp" className="px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm focus:outline-none focus:border-amber-400" />
              </div>
              <select className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200">
                <option>Similar to Clinic / Healthcare Demo</option>
                <option>Similar to Coaching / Institute Demo</option>
                <option>Similar to Furniture / E-Commerce Demo</option>
                <option>Similar to Gym / Fitness Demo</option>
                <option>Similar to Hotel / Resort Demo</option>
                <option>Similar to Interior Designer Demo</option>
                <option>Similar to Real Estate Demo</option>
                <option>Similar to Salon / Bridal Demo</option>
                <option>Similar to Wedding Planner Demo</option>
              </select>
              <textarea rows={3} placeholder="Share your business name, city, and goals..." className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm focus:outline-none focus:border-amber-400" />
              <button type="submit" className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm transition">
                Request Free Website Consultation
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} Freelance Portfolio Showcase — 9 Premium Demo Websites Built With React, Vite, TypeScript &amp; Tailwind CSS.</p>
      </footer>
    </div>
  );
}
