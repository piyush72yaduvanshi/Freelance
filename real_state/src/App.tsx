import React, { useMemo, useState } from 'react';
import {
  Building2, Search, MapPin, BedDouble, Bath, Maximize2, Heart, Phone,
  X, CheckCircle2, Sparkles, SlidersHorizontal, Calculator, ShieldCheck, Menu
} from 'lucide-react';
import { AGENTS, PROPERTIES, type Property } from './data/properties';

export default function App() {
  const [listingType, setListingType] = useState<'All' | 'Buy' | 'Rent'>('All');
  const [propType, setPropType] = useState<'All' | Property['propertyType']>('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'area'>('featured');
  const [saved, setSaved] = useState<string[]>(['re1']);
  const [active, setActive] = useState<Property | null>(null);
  const [visitDone, setVisitDone] = useState(false);
  const [contactDone, setContactDone] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(20);

  const filtered = useMemo(() => {
    let list = PROPERTIES.filter((p) => {
      const mList = listingType === 'All' || p.listingType === listingType;
      const mType = propType === 'All' || p.propertyType === propType;
      const q = query.trim().toLowerCase();
      const mQ = !q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q) || p.propertyType.toLowerCase().includes(q);
      return mList && mType && mQ;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'area') list = [...list].sort((a, b) => b.areaSqFt - a.areaSqFt);
    return list;
  }, [listingType, propType, query, sortBy]);

  const toggleSave = (id: string) => setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const calcEMI = (price: number) => {
    const loan = price * (1 - downPct / 100);
    const r = 0.085 / 12;
    const n = years * 12;
    const emi = (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi).toLocaleString('en-IN');
  };

  const scrollTo = (id: string) => { setMobileMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A] overflow-x-hidden">
      <div className="bg-[#0B1F3A] text-amber-300 text-[11px] py-2 px-4 text-center font-medium">
        <Sparkles className="w-3.5 h-3.5 inline mr-1.5" />
        DEMO SHOWCASE: PrimeNest Realty — Verified Properties Portfolio | Jhansi &amp; Orchha Corridor
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#D99B26] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-xl tracking-tight leading-none">Prime<span className="text-[#D99B26]">Nest</span></div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Realty Advisors</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <button onClick={() => { setListingType('All'); scrollTo('properties'); }} className="hover:text-[#D99B26]">Properties</button>
            <button onClick={() => { setListingType('Buy'); scrollTo('properties'); }} className="hover:text-[#D99B26]">Buy</button>
            <button onClick={() => { setListingType('Rent'); scrollTo('properties'); }} className="hover:text-[#D99B26]">Rent</button>
            <button onClick={() => scrollTo('agents')} className="hover:text-[#D99B26]">Agents</button>
            <button onClick={() => scrollTo('contact')} className="hover:text-[#D99B26]">Contact</button>
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full bg-slate-100 text-slate-700">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {saved.length} Saved
            </span>
            <button onClick={() => scrollTo('contact')} className="px-5 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#163661] transition">List Property</button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {mobileMenu && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2 text-sm font-semibold">
            <button onClick={() => { setListingType('All'); scrollTo('properties'); }} className="block w-full text-left py-1">All Properties</button>
            <button onClick={() => { setListingType('Buy'); scrollTo('properties'); }} className="block w-full text-left py-1">Buy</button>
            <button onClick={() => { setListingType('Rent'); scrollTo('properties'); }} className="block w-full text-left py-1">Rent</button>
            <button onClick={() => scrollTo('agents')} className="block w-full text-left py-1">Agents</button>
            <button onClick={() => scrollTo('contact')} className="block w-full text-left py-1">Contact</button>
          </div>
        )}
      </header>

      {/* Hero with Search Bar */}
      <section id="top" className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85" alt="Modern luxury home" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/85 to-[#0B1F3A]/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 space-y-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> RERA Verified Listings • Zero Hidden Fees
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight">
              Find Your Next Address With Confidence.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">Explore curated luxury villas, family apartments, plots, and commercial spaces across Jhansi &amp; Orchha.</p>
          </div>

          <div className="bg-white text-[#0B1F3A] rounded-2xl p-4 shadow-2xl max-w-4xl space-y-3">
            <div className="flex gap-2">
              {(['All', 'Buy', 'Rent'] as const).map((t) => (
                <button key={t} onClick={() => setListingType(t)} className={`px-5 py-2 rounded-lg text-xs font-bold transition ${listingType === t ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {t}
                </button>
              ))}
            </div>
            <div className="grid sm:grid-cols-12 gap-3">
              <div className="sm:col-span-6 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Civil Lines, Villa, Elite Crossing..." className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#D99B26]" />
              </div>
              <div className="sm:col-span-3">
                <select value={propType} onChange={(e) => setPropType(e.target.value as any)} className="w-full px-3 py-3 rounded-xl border border-slate-200 text-sm font-medium bg-white">
                  <option value="All">All Types</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Plot">Plot</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <button onClick={() => scrollTo('properties')} className="w-full py-3 rounded-xl bg-[#D99B26] hover:bg-[#c58a1f] text-[#0B1F3A] font-extrabold text-sm transition">
                  Search ({filtered.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Listings */}
      <section id="properties" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Trust Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 -mt-6">
          {[
            ['₹420 Cr+', 'Property Value Closed'],
            ['680+', 'Happy Families Settled'],
            ['100%', 'RERA & Title Verified'],
            ['4.9 ★', 'Client Advisory Rating'],
          ].map(([v, l]) => (
            <div key={l} className="bg-white border border-slate-200 rounded-2xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">{v}</div>
              <div className="text-xs text-slate-500 font-medium mt-1">{l}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D99B26] font-extrabold">Verified Inventory</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Available Properties ({filtered.length})</h2>
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold">
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area">Largest Area</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((p) => {
            const isSaved = saved.includes(p.id);
            return (
              <article key={p.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden cursor-pointer" onClick={() => { setActive(p); setVisitDone(false); }}>
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase ${p.listingType === 'Buy' ? 'bg-[#0B1F3A] text-white' : 'bg-[#D99B26] text-[#0B1F3A]'}`}>{p.listingType}</span>
                    {p.badge && <span className="px-2.5 py-1 rounded-md bg-white/95 text-[#0B1F3A] text-[10px] font-bold">{p.badge}</span>}
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); toggleSave(p.id); }} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow">
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`} />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-2xl font-extrabold text-[#0B1F3A]">{p.priceLabel}</div>
                    <h3 onClick={() => { setActive(p); setVisitDone(false); }} className="font-bold text-base mt-1 cursor-pointer hover:text-[#D99B26] transition">{p.title}</h3>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1"><MapPin className="w-3.5 h-3.5 text-[#D99B26]" /> {p.location}</div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 pt-3 border-t border-slate-100">
                    {p.bedrooms > 0 && <span className="flex items-center gap-1"><BedDouble className="w-4 h-4 text-slate-400" /> {p.bedrooms} BHK</span>}
                    {p.bathrooms > 0 && <span className="flex items-center gap-1"><Bath className="w-4 h-4 text-slate-400" /> {p.bathrooms} Bath</span>}
                    <span className="flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5 text-slate-400" /> {p.areaSqFt} sq.ft</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="bg-[#0B1F3A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">Advisory Team</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Speak With Local Specialists</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {AGENTS.map((a) => (
              <div key={a.name} className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-3">
                <img src={a.img} alt={a.name} className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-[#D99B26]" loading="lazy" />
                <h3 className="font-bold text-lg">{a.name}</h3>
                <p className="text-xs text-amber-300 font-semibold">{a.role}</p>
                <p className="text-xs text-slate-300">{a.exp} Market Experience</p>
                <a href={`tel:${a.phone}`} className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full bg-white text-[#0B1F3A] hover:bg-amber-300 transition">
                  <Phone className="w-3.5 h-3.5" /> {a.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Map */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-8 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="lg:col-span-6 p-8 sm:p-10 space-y-5">
            <h2 className="text-3xl font-extrabold">Schedule a Site Visit or List Your Property</h2>
            {contactDone ? (
              <div className="py-10 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-xl">Request Received!</h3>
                <p className="text-sm text-slate-600">Our property advisor will call you shortly. (Demo mode)</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setContactDone(true); }} className="space-y-4">
                <input required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm" />
                <input required placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm" />
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white">
                  <option>Looking to Buy</option>
                  <option>Looking to Rent</option>
                  <option>List My Property for Sale/Rent</option>
                </select>
                <textarea rows={3} placeholder="Preferred locality, budget, and timing..." className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm" />
                <button type="submit" className="px-7 py-3 rounded-xl bg-[#0B1F3A] text-white font-bold text-sm hover:bg-[#D99B26] hover:text-[#0B1F3A] transition">Submit Enquiry</button>
              </form>
            )}
          </div>
          <div className="lg:col-span-6 min-h-[320px] bg-slate-200">
            <iframe
              title="Jhansi Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57638.9!2d78.54!3d25.448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397776d6a5996b97%3A0x2db4e815668b556!2sJhansi%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin"
              className="w-full h-full border-0 min-h-[320px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <footer className="bg-[#081629] text-slate-400 py-8 text-center text-xs">
        <p>© {new Date().getFullYear()} PrimeNest Realty — Demo Portfolio Website. All listings &amp; prices are fictional samples.</p>
      </footer>

      {/* Property Details Modal with EMI Estimator */}
      {active && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[16/9]">
              <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
              <button onClick={() => setActive(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <span className="text-[11px] font-extrabold uppercase text-[#D99B26]">{active.listingType} • {active.propertyType}</span>
                  <h3 className="text-2xl font-extrabold">{active.title}</h3>
                  <div className="text-xs text-slate-500 flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5 text-[#D99B26]" /> {active.location}</div>
                </div>
                <div className="text-2xl font-extrabold text-[#0B1F3A]">{active.priceLabel}</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{active.description}</p>
              <div className="flex flex-wrap gap-2">
                {active.highlights.map((h) => <span key={h} className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold">{h}</span>)}
              </div>

              {active.listingType === 'Buy' && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase flex items-center gap-1.5"><Calculator className="w-4 h-4 text-[#D99B26]" /> Estimated EMI (8.5% p.a.)</span>
                    <span className="text-xl font-extrabold text-[#0B1F3A]">₹{calcEMI(active.price)}/mo</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <label>Down Payment: <strong>{downPct}%</strong>
                      <input type="range" min={10} max={60} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full mt-1" />
                    </label>
                    <label>Tenure: <strong>{years} yrs</strong>
                      <input type="range" min={5} max={30} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full mt-1" />
                    </label>
                  </div>
                </div>
              )}

              {visitDone ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold text-center">
                  ✓ Site visit scheduled with {active.agent.name}! (Demo confirmation)
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <img src={active.agent.img} alt="" className="w-11 h-11 rounded-full object-cover" />
                    <div className="text-xs"><div className="font-bold">{active.agent.name}</div><div className="text-slate-500">{active.agent.phone}</div></div>
                  </div>
                  <button onClick={() => setVisitDone(true)} className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#D99B26] hover:text-[#0B1F3A] transition">
                    Schedule Free Site Visit
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
