import React, { useMemo, useState } from 'react';
import {
  Heart, Sparkles, Calendar, Users, MapPin, Phone, Mail, CheckCircle2,
  X, Menu, Camera, Music, Flower2, Utensils, Star, ArrowRight
} from 'lucide-react';
import { PACKAGES, PORTFOLIO, TESTIMONIALS, VENUES } from './data/weddings';

export default function App() {
  const [catFilter, setCatFilter] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES[1].name);
  const [done, setDone] = useState(false);
  const [contactDone, setContactDone] = useState(false);

  const visiblePortfolio = useMemo(
    () => (catFilter === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === catFilter)),
    [catFilter]
  );

  const scrollTo = (id: string) => { setMobileMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <div className="min-h-screen bg-[#FDF8F5] text-[#2D1418] overflow-x-hidden">
      <div className="bg-[#4A1220] text-[#F5DEC0] text-[11px] py-2 px-4 text-center tracking-wide">
        <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-[#D8B26E]" />
        DEMO SHOWCASE: Utsav Royale — Luxury Wedding Planning &amp; Events | Jhansi, Orchha &amp; Destinations
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FDF8F5]/95 backdrop-blur-md border-b border-[#EEDFD6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <Heart className="w-6 h-6 text-[#5E1928] fill-[#5E1928]/20" />
            <div>
              <div className="font-serif text-2xl font-bold tracking-wide text-[#5E1928] leading-none">UTSAV ROYALE</div>
              <div className="text-[9px] uppercase tracking-[0.26em] text-[#B88B44] font-bold mt-0.5">Weddings &amp; Celebrations</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.16em] font-bold text-[#5E1928]/80">
            {[['Services', 'services'], ['Packages', 'packages'], ['Portfolio', 'portfolio'], ['Venues', 'venues'], ['Stories', 'stories'], ['Contact', 'contact']].map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-[#B88B44] transition">{l}</button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => { setDone(false); setBookingOpen(true); }} className="px-5 py-2.5 rounded-full bg-[#5E1928] text-[#FDF8F5] text-xs font-bold uppercase tracking-wider hover:bg-[#7A2336] transition">
              Book Consultation
            </button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {mobileMenu && (
          <div className="lg:hidden border-t border-[#EEDFD6] bg-[#FDF8F5] px-6 py-4 space-y-2 text-sm font-semibold">
            {[['Services', 'services'], ['Packages', 'packages'], ['Portfolio', 'portfolio'], ['Venues', 'venues'], ['Stories', 'stories'], ['Contact', 'contact']].map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-1">{l}</button>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative min-h-[82vh] flex items-center bg-[#3C0F1A] text-white overflow-hidden">
        <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85" alt="Luxury Indian wedding celebration" className="absolute inset-0 w-full h-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3C0F1A] via-[#3C0F1A]/40 to-[#3C0F1A]/50" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-20 space-y-7">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-[#D8B26E]/50 text-[#F5DEC0] text-xs font-semibold uppercase tracking-[0.24em]">
            Bespoke Royal Weddings • Since 2016
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.04]">
            Crafting Love Stories Into <span className="italic font-normal text-[#E9CA8E]">Timeless</span> Celebrations.
          </h1>
          <p className="text-base sm:text-lg text-[#F0E3DD] max-w-2xl mx-auto leading-relaxed">
            From candlelit palace pheras in Orchha to high-energy sangeet nights in Jhansi, we orchestrate every floral stem, melody, and guest memory with quiet perfection.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button onClick={() => { setDone(false); setBookingOpen(true); }} className="px-8 py-4 rounded-full bg-[#C59B57] hover:bg-[#B48A47] text-[#2D1418] text-xs font-extrabold uppercase tracking-widest transition flex items-center gap-2">
              Plan Your Wedding <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => scrollTo('portfolio')} className="px-8 py-4 rounded-full border border-white/40 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition">
              Explore Real Weddings
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B88B44] font-bold mb-2">End-to-End Atelier</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#5E1928]">Our Wedding Services</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            [Flower2, 'Décor & Mandap Design', 'Custom floral installations, draped pavilions, and romantic candlelit tablescapes.'],
            [Music, 'Sangeet & Artists', 'Celebrity singers, Sufi bands, DJs, choreographers, and dynamic stage lighting.'],
            [Camera, 'Editorial Photography', 'Curated candid films, drone baraat coverage, and heirloom print albums.'],
            [Utensils, 'Hospitality & Catering', 'Royal multi-cuisine menus, live chaat alleys, guest RSVP & concierge desks.'],
          ].map(([Icon, title, desc]: any) => (
            <div key={title} className="bg-white rounded-3xl p-7 border border-[#EEDFD6] space-y-3 hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-2xl bg-[#FDF2EC] text-[#5E1928] flex items-center justify-center"><Icon className="w-6 h-6" /></div>
              <h3 className="font-serif text-2xl font-bold">{title}</h3>
              <p className="text-xs text-[#6B4A50] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="bg-[#5E1928] text-[#FDF8F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#E9CA8E] font-bold mb-2">Transparent Collections</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold">Wedding Planning Packages</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className={`rounded-3xl p-8 flex flex-col justify-between gap-6 border ${pkg.highlight ? 'bg-[#FDF8F5] text-[#2D1418] border-[#C59B57] shadow-2xl scale-[1.02]' : 'bg-white/5 border-white/15'}`}>
                <div className="space-y-3">
                  {pkg.highlight && <span className="inline-block px-3 py-1 rounded-full bg-[#C59B57] text-[#2D1418] text-[10px] font-extrabold uppercase tracking-wider">Most Chosen</span>}
                  <h3 className="font-serif text-3xl font-bold">{pkg.name}</h3>
                  <div className="text-3xl font-extrabold">{pkg.price}</div>
                  <div className={`text-xs font-semibold ${pkg.highlight ? 'text-[#8C5B63]' : 'text-[#E9CA8E]'}`}>{pkg.guests}</div>
                  <p className={`text-xs leading-relaxed ${pkg.highlight ? 'text-[#6B4A50]' : 'text-[#E5D5D8]'}`}>{pkg.desc}</p>
                  <ul className="space-y-2 pt-3 text-xs">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#C59B57] shrink-0" /><span>{f}</span></li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => { setSelectedPkg(pkg.name); setDone(false); setBookingOpen(true); }}
                  className={`w-full py-3.5 rounded-full text-xs font-extrabold uppercase tracking-widest transition ${pkg.highlight ? 'bg-[#5E1928] text-white hover:bg-[#7A2336]' : 'bg-[#C59B57] text-[#2D1418] hover:bg-[#d8b26e]'}`}
                >
                  Enquire {pkg.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section id="portfolio" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88B44] font-bold mb-2">Real Celebrations</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#5E1928]">Wedding Portfolio</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Royal Palace', 'Sangeet Night', 'Floral Mandap', 'Reception', 'Intimate'].map((c) => (
              <button key={c} onClick={() => setCatFilter(c)} className={`px-4 py-2 rounded-full text-xs font-bold transition ${catFilter === c ? 'bg-[#5E1928] text-white' : 'bg-white border border-[#E5D2C7] text-[#5E1928]'}`}>{c}</button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visiblePortfolio.map((item) => (
            <button key={item.title} onClick={() => setLightbox(item.image)} className="group text-left bg-white rounded-3xl overflow-hidden border border-[#EEDFD6] hover:shadow-xl transition">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              </div>
              <div className="p-4">
                <div className="text-[10px] uppercase tracking-wider font-bold text-[#B88B44]">{item.category} • {item.guests} Guests</div>
                <div className="font-serif text-xl font-bold text-[#5E1928]">{item.title}</div>
                <div className="text-xs text-[#6B4A50]">{item.location}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Venues */}
      <section id="venues" className="bg-[#F6ECE6] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88B44] font-bold mb-2">Partner Estates</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#5E1928]">Iconic Wedding Venues</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VENUES.map((v) => (
              <div key={v.name} className="bg-white rounded-3xl overflow-hidden border border-[#E8D7CC]">
                <img src={v.image} alt={v.name} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                <div className="p-5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase text-[#B88B44]">{v.city}</div>
                  <h3 className="font-serif text-xl font-bold text-[#5E1928]">{v.name}</h3>
                  <div className="text-xs text-[#6B4A50] flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {v.capacity}</div>
                  <div className="text-xs font-bold text-[#2D1418] pt-1">From {v.starting}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="stories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#5E1928]">Words From Happy Families</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.couple} className="bg-white rounded-3xl p-7 border border-[#EEDFD6] space-y-4">
              <div className="flex gap-1 text-[#C59B57]">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
              <p className="text-sm italic text-[#54363C] leading-relaxed">"{t.text}"</p>
              <div className="pt-3 border-t border-[#F4EAE4]">
                <div className="font-serif text-xl font-bold text-[#5E1928]">{t.couple}</div>
                <div className="text-xs text-[#8C686E]">{t.event}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white border border-[#EEDFD6] shadow-lg">
          <div className="lg:col-span-5 bg-[#5E1928] text-[#FDF8F5] p-8 sm:p-10 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Let's Design Your Forever Day</h2>
            <div className="space-y-4 text-sm text-[#EFE1E4]">
              <div className="flex gap-3"><MapPin className="w-5 h-5 text-[#E9CA8E] shrink-0" /><span>Atelier 7, Elite Square, Civil Lines, Jhansi, UP 284001</span></div>
              <div className="flex gap-3"><Phone className="w-5 h-5 text-[#E9CA8E] shrink-0" /><span>+91 98765 43210 (Demo)</span></div>
              <div className="flex gap-3"><Mail className="w-5 h-5 text-[#E9CA8E] shrink-0" /><span>celebrate@utsavroyale.demo</span></div>
            </div>
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10">
            {contactDone ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h3 className="font-serif text-3xl font-bold text-[#5E1928]">We Can't Wait to Meet You!</h3>
                <p className="text-sm text-[#6B4A50]">Our senior wedding planner will reach out within 24 hours. (Demo mode)</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setContactDone(true); }} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Bride / Groom / Family Name" className="px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm" />
                  <input required placeholder="Phone / WhatsApp" className="px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="date" className="px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm" />
                  <input placeholder="Preferred City / Venue" className="px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm" />
                </div>
                <textarea rows={3} placeholder="Tell us your dream aesthetic, guest count, and functions..." className="w-full px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm" />
                <button type="submit" className="px-8 py-3.5 rounded-full bg-[#5E1928] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#7A2336] transition">Request Private Proposal</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-[#3C0F1A] text-[#D8C3C7] py-10 text-center text-xs">
        <p>© {new Date().getFullYear()} Utsav Royale — Luxury Wedding Planning Demo Portfolio. Fictional sample content &amp; contacts.</p>
      </footer>

      {/* Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setBookingOpen(false)}>
          <div className="bg-[#FDF8F5] rounded-3xl max-w-md w-full p-7 shadow-2xl space-y-4 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setBookingOpen(false)} className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#EFE2DA]"><X className="w-4 h-4" /></button>
            {done ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-700 mx-auto" />
                <h3 className="font-serif text-3xl font-bold text-[#5E1928]">Consultation Booked!</h3>
                <p className="text-xs text-[#6B4A50]">Demo proposal queued for the <strong>{selectedPkg}</strong> package.</p>
                <button onClick={() => setBookingOpen(false)} className="mt-2 px-6 py-2.5 rounded-full bg-[#5E1928] text-white text-xs font-bold uppercase">Close</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#B88B44]">Complimentary Discovery Call</span>
                  <h3 className="font-serif text-3xl font-bold text-[#5E1928]">Book Consultation</h3>
                </div>
                <select value={selectedPkg} onChange={(e) => setSelectedPkg(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm bg-white font-semibold">
                  {PACKAGES.map((p) => <option key={p.name} value={p.name}>{p.name} ({p.price})</option>)}
                </select>
                <input required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm bg-white" />
                <input required placeholder="Phone / WhatsApp" className="w-full px-4 py-3 rounded-xl border border-[#E5D2C7] text-sm bg-white" />
                <div className="flex items-center gap-2 text-xs text-[#6B4A50]"><Calendar className="w-4 h-4 text-[#B88B44]" /><span>Flexible date • Jhansi, Orchha &amp; Destination</span></div>
                <button type="submit" className="w-full py-3.5 rounded-full bg-[#5E1928] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#7A2336] transition">Confirm Demo Booking</button>
              </form>
            )}
          </div>
        </div>
      )}

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-white"><X className="w-7 h-7" /></button>
          <img src={lightbox} alt="Wedding moment" className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}
    </div>
  );
}
