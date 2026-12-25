import React, { useMemo, useState } from 'react';
import {
  Crown, Calendar, Users, Wifi, Waves, UtensilsCrossed, Car, Dumbbell, Sparkles,
  Star, X, CheckCircle2, MapPin, Phone, Mail, Clock, Menu, ArrowRight, BedDouble, Maximize2
} from 'lucide-react';
import { DINING, GALLERY, OFFERS, ROOMS, formatINR, type Room } from './data/hotel';

export default function App() {
  const [checkIn, setCheckIn] = useState('2026-12-28');
  const [checkOut, setCheckOut] = useState('2026-12-30');
  const [guests, setGuests] = useState(2);
  const [roomFilter, setRoomFilter] = useState<'All' | Room['category']>('All');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingRoom, setBookingRoom] = useState<Room | null>(null);
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '', email: '', requests: '' });
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [contactDone, setContactDone] = useState(false);

  const nights = useMemo(() => {
    const d1 = new Date(checkIn).getTime();
    const d2 = new Date(checkOut).getTime();
    const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const filteredRooms = useMemo(
    () => ROOMS.filter((r) => (roomFilter === 'All' || r.category === roomFilter) && r.maxGuests >= guests),
    [roomFilter, guests]
  );

  const scrollTo = (id: string) => {
    setMobileMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name.trim() || !bookingForm.phone.trim()) return;
    setBookingRef(`BG-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-[#0F2421] overflow-x-hidden">
      {/* Demo Bar */}
      <div className="bg-[#0B1C19] text-[#E6D5B3] text-[11px] py-2 px-4 text-center tracking-wide">
        <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-[#C9A45C]" />
        DEMO SHOWCASE: The Bundela Grand — Luxury Heritage Hospitality Concept | Jhansi–Orchha Road
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <Crown className="w-7 h-7 text-[#C9A45C]" />
            <div>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-wide leading-none text-[#0F2421]">THE BUNDELA GRAND</div>
              <div className="text-[9px] uppercase tracking-[0.28em] text-[#9A7A3A] font-semibold mt-0.5">Heritage Hotel & Resort</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#1F3A35]">
            {[['Rooms', 'rooms'], ['Amenities', 'amenities'], ['Dining', 'dining'], ['Offers', 'offers'], ['Gallery', 'gallery'], ['Contact', 'contact']].map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-[#B08A40] transition-colors">{l}</button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => setBookingRoom(ROOMS[0])} className="px-5 py-2.5 rounded-full bg-[#0F2421] text-[#FBF9F4] text-xs font-bold uppercase tracking-wider hover:bg-[#193B36] transition">
              Reserve Stay
            </button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2 rounded-lg hover:bg-[#EFE9D8]"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {mobileMenu && (
          <div className="lg:hidden border-t border-[#E5DEC9] bg-[#FBF9F4] px-6 py-4 space-y-2.5 text-sm font-medium">
            {[['Rooms', 'rooms'], ['Amenities', 'amenities'], ['Dining', 'dining'], ['Offers', 'offers'], ['Gallery', 'gallery'], ['Contact', 'contact']].map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-1.5">{l}</button>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative min-h-[82vh] flex items-center bg-[#0F2421] text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=85"
          alt="The Bundela Grand resort courtyard"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2421] via-[#0F2421]/40 to-[#0F2421]/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full space-y-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-[#C9A45C]/40 text-[#E6D19D] text-xs font-semibold uppercase tracking-[0.22em]">
              5-Star Heritage Retreat • Jhansi & Orchha
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.03]">
              Where Royal Silence Meets Modern Grace.
            </h1>
            <p className="text-base sm:text-lg text-[#D9E0DD] max-w-xl leading-relaxed">
              Experience sandstone courtyards, private plunge-pool villas, slow-cooked Bundeli gastronomy, and intuitive butler service minutes from historic Orchha.
            </p>
          </div>

          {/* Interactive Booking Bar */}
          <div className="bg-[#FBF9F4] text-[#0F2421] rounded-3xl p-4 sm:p-5 shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end max-w-5xl">
            <div className="lg:col-span-3">
              <label className="text-[11px] uppercase tracking-wider font-bold text-[#6E7874] flex items-center gap-1.5 mb-1.5"><Calendar className="w-3.5 h-3.5 text-[#C9A45C]" /> Check-In</label>
              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD6BF] text-sm font-medium bg-white" />
            </div>
            <div className="lg:col-span-3">
              <label className="text-[11px] uppercase tracking-wider font-bold text-[#6E7874] flex items-center gap-1.5 mb-1.5"><Calendar className="w-3.5 h-3.5 text-[#C9A45C]" /> Check-Out</label>
              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD6BF] text-sm font-medium bg-white" />
            </div>
            <div className="lg:col-span-3">
              <label className="text-[11px] uppercase tracking-wider font-bold text-[#6E7874] flex items-center gap-1.5 mb-1.5"><Users className="w-3.5 h-3.5 text-[#C9A45C]" /> Guests</label>
              <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD6BF] text-sm font-medium bg-white">
                {[1, 2, 3, 4, 5].map((g) => <option key={g} value={g}>{g} Guest{g > 1 ? 's' : ''}</option>)}
              </select>
            </div>
            <div className="lg:col-span-3">
              <button onClick={() => scrollTo('rooms')} className="w-full py-3 rounded-xl bg-[#C9A45C] hover:bg-[#B89248] text-[#0F2421] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2">
                Check Availability ({nights}N) <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms & Suites */}
      <section id="rooms" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#B08A40] font-bold mb-2">Accommodations</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold">Rooms, Suites & Villas</h2>
            <p className="text-sm text-[#586864] mt-2">Showing {filteredRooms.length} rooms suitable for {guests} guest{guests > 1 ? 's' : ''} • {nights} night{nights > 1 ? 's' : ''} stay estimate</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['All', 'Classic', 'Deluxe', 'Suite', 'Villa'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setRoomFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${roomFilter === cat ? 'bg-[#0F2421] text-white' : 'bg-white border border-[#E0D7C2] text-[#354B46] hover:border-[#C9A45C]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredRooms.map((room) => (
            <article key={room.id} className="group bg-white rounded-3xl overflow-hidden border border-[#EAE2CE] hover:shadow-xl transition-all flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => setSelectedRoom(room)}>
                <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                {room.badge && <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0F2421]/90 text-[#E8D5A3] text-[10px] font-bold uppercase tracking-wider">{room.badge}</span>}
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#9A7A3A] font-bold mb-1">
                    <span>{room.category} • {room.view}</span>
                    <span className="flex items-center gap-1"><Maximize2 className="w-3 h-3" /> {room.sizeSqFt} sq.ft</span>
                  </div>
                  <h3 onClick={() => setSelectedRoom(room)} className="font-serif text-2xl font-bold cursor-pointer hover:text-[#B08A40] transition-colors">{room.name}</h3>
                  <p className="text-xs text-[#5B6B67] mt-1.5 leading-relaxed line-clamp-2">{room.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {room.amenities.slice(0, 3).map((a) => (
                      <span key={a} className="text-[10px] px-2.5 py-1 rounded-full bg-[#F5F1E6] text-[#354B46] font-medium">{a}</span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-[#F0EAE0] flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold text-[#0F2421]">{formatINR(room.pricePerNight)} <span className="text-xs font-normal text-[#6B7A76]">/ night</span></div>
                    <div className="text-[11px] text-[#9A7A3A] font-semibold">Est. {formatINR(room.pricePerNight * nights)} for {nights}N</div>
                  </div>
                  <button onClick={() => { setBookingRef(null); setBookingRoom(room); }} className="px-4 py-2.5 rounded-full bg-[#0F2421] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C9A45C] hover:text-[#0F2421] transition">
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className="bg-[#0F2421] text-[#FBF9F4] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A45C] font-bold mb-2">World-Class Comforts</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold">Curated Resort Amenities</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              [Waves, 'Temperature-Controlled Pool', 'Infinity courtyard pool framed by sandstone loungers and towel service.'],
              [Sparkles, 'Ayurveda & Wellness Spa', 'Four private therapy suites offering herbal Abhyanga & Swedish rituals.'],
              [UtensilsCrossed, '3 Signature Dining Venues', 'Royal Indian fine dining, artisanal all-day café, and rooftop grill.'],
              [Dumbbell, '24-Hour Fitness Pavilion', 'Technogym strength & cardio studio overlooking the lotus pond.'],
              [Car, 'Chauffeur & Orchha Excursions', 'Airport/railway transfers and curated heritage sightseeing tours.'],
              [Wifi, 'Banquet & Business Suites', 'Grand 600-guest lawn, pillarless ballroom & fiber Wi-Fi throughout.'],
            ].map(([Icon, title, desc]: any) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-3 hover:border-[#C9A45C]/50 transition">
                <Icon className="w-7 h-7 text-[#C9A45C]" />
                <h3 className="font-serif text-2xl font-semibold">{title}</h3>
                <p className="text-xs sm:text-sm text-[#C9D4D0] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining */}
      <section id="dining" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B08A40] font-bold mb-2">Culinary Craft</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold">Restaurant & Dining</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-7">
          {DINING.map((d) => (
            <div key={d.name} className="bg-white rounded-3xl overflow-hidden border border-[#EAE2CE] group">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              </div>
              <div className="p-6 space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-[#9A7A3A] font-bold">{d.type}</div>
                <h3 className="font-serif text-2xl font-bold">{d.name}</h3>
                <p className="text-xs text-[#5B6B67] leading-relaxed">{d.desc}</p>
                <div className="text-xs font-semibold text-[#0F2421] pt-2 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#C9A45C]" /> {d.timing}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers */}
      <section id="offers" className="bg-[#F3EDE0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B08A40] font-bold mb-2">Seasonal Privileges</p>
            <h2 className="font-serif text-4xl font-bold">Direct Booking Offers</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {OFFERS.map((o) => (
              <div key={o.code} className="bg-white rounded-3xl p-7 border border-[#E2D9C2] flex flex-col justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#0F2421] text-[#E6D19D] text-[10px] font-bold uppercase tracking-wider">{o.discount}</span>
                  <h3 className="font-serif text-2xl font-bold mt-3">{o.title}</h3>
                  <p className="text-xs text-[#5B6B67] mt-2 leading-relaxed">{o.desc}</p>
                </div>
                <div className="pt-3 border-t border-dashed border-[#D6CCB2] flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#9A7A3A]">CODE: {o.code}</span>
                  <button onClick={() => { setBookingRef(null); setBookingRoom(ROOMS[0]); }} className="font-bold text-[#0F2421] underline">Claim Offer</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B08A40] font-bold mb-2">Visual Tour</p>
          <h2 className="font-serif text-4xl font-bold">Glimpses of The Grand</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY.map((src, i) => (
            <button key={i} onClick={() => setLightbox(src)} className="rounded-2xl overflow-hidden aspect-[4/3] group">
              <img src={src} alt="Hotel view" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      {/* Guest Reviews */}
      <section className="bg-[#F3EDE0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B08A40] font-bold mb-2">Guest Voices</p>
            <h2 className="font-serif text-4xl font-bold">Cherished Stay Reviews</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Raghav & Priya Malhotra', city: 'New Delhi', text: 'The Lotus Poolside Villa felt like a serene private palace. Morning breakfast overlooking the courtyard was unforgettable.' },
              { name: 'Dr. Sandeep Saxena', city: 'Lucknow', text: 'Hosted our family anniversary weekend here. Rasoi-e-Bundel served the finest Bundeli dishes and the staff remembered every preference.' },
              { name: 'Anjali Kulkarni', city: 'Mumbai', text: 'Spotless rooms, effortless Orchha heritage day tour, and genuinely warm hospitality from check-in to farewell.' },
            ].map((rev) => (
              <div key={rev.name} className="bg-white rounded-3xl p-7 border border-[#E2D9C2] space-y-4">
                <div className="flex gap-1 text-[#C9A45C]">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
                <p className="text-sm italic text-[#3F534F] leading-relaxed">"{rev.text}"</p>
                <div className="pt-3 border-t border-[#F0EAE0]">
                  <div className="font-serif text-xl font-bold text-[#0F2421]">{rev.name}</div>
                  <div className="text-xs text-[#6B7A76]">{rev.city} • Verified Demo Review</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white border border-[#E5DEC9] shadow-lg">
          <div className="lg:col-span-5 bg-[#0F2421] text-[#FBF9F4] p-8 sm:p-10 space-y-6">
            <h2 className="font-serif text-3xl font-bold">Plan Your Stay or Grand Event</h2>
            <div className="space-y-4 text-sm text-[#D1DCD8]">
              <div className="flex gap-3"><MapPin className="w-5 h-5 text-[#C9A45C] shrink-0" /><span>NH-39 Orchha Highway, Near Jhansi Bypass, UP 284003</span></div>
              <div className="flex gap-3"><Phone className="w-5 h-5 text-[#C9A45C] shrink-0" /><span>+91 98765 43210 (Reservations Demo)</span></div>
              <div className="flex gap-3"><Mail className="w-5 h-5 text-[#C9A45C] shrink-0" /><span>reservations@bundelagrand.demo</span></div>
              <div className="flex gap-3"><Star className="w-5 h-5 text-[#C9A45C] shrink-0 fill-current" /><span>4.9 / 5 Guest Rating (Demo Showcase)</span></div>
            </div>
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10">
            {contactDone ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-2xl font-bold">Enquiry Received!</h3>
                <p className="text-sm text-[#5B6B67]">Our concierge desk will respond within 30 minutes. (Demo mode)</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setContactDone(true); }} className="space-y-4">
                <h3 className="font-serif text-2xl font-bold">Concierge Enquiry</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Full Name" className="px-4 py-3 rounded-xl border border-[#DFD6BF] text-sm" />
                  <input required placeholder="Phone Number" className="px-4 py-3 rounded-xl border border-[#DFD6BF] text-sm" />
                </div>
                <textarea rows={3} placeholder="Tell us about your stay dates, airport pickup, or event needs..." className="w-full px-4 py-3 rounded-xl border border-[#DFD6BF] text-sm" />
                <button type="submit" className="px-7 py-3 rounded-full bg-[#0F2421] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C9A45C] hover:text-[#0F2421] transition">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1C19] text-[#A8B7B2] py-10 text-center text-xs border-t border-white/10">
        <p>© {new Date().getFullYear()} The Bundela Grand — Demo Hospitality Portfolio Website. Fictional sample business & pricing.</p>
      </footer>

      {/* Room Detail Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedRoom(null)}>
          <div className="bg-[#FBF9F4] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[16/9]">
              <img src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedRoom(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7A3A]">{selectedRoom.category} • {selectedRoom.view}</span>
                  <h3 className="font-serif text-3xl font-bold">{selectedRoom.name}</h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{formatINR(selectedRoom.pricePerNight)}<span className="text-xs font-normal">/night</span></div>
                </div>
              </div>
              <p className="text-sm text-[#4B5B57] leading-relaxed">{selectedRoom.description}</p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#0F2421]">
                <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-[#C9A45C]" /> {selectedRoom.bedType}</span>
                <span className="flex items-center gap-1.5"><Maximize2 className="w-4 h-4 text-[#C9A45C]" /> {selectedRoom.sizeSqFt} sq.ft</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-[#C9A45C]" /> Up to {selectedRoom.maxGuests} Guests</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {selectedRoom.amenities.map((a) => <div key={a} className="flex items-center gap-2 text-xs text-[#354B46]"><CheckCircle2 className="w-3.5 h-3.5 text-[#C9A45C]" /> {a}</div>)}
              </div>
              <button onClick={() => { setBookingRoom(selectedRoom); setBookingRef(null); setSelectedRoom(null); }} className="w-full py-3.5 rounded-full bg-[#0F2421] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C9A45C] hover:text-[#0F2421] transition">
                Reserve This Room ({nights} Nights • {formatINR(selectedRoom.pricePerNight * nights)})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {bookingRoom && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setBookingRoom(null)}>
          <div className="bg-[#FBF9F4] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setBookingRoom(null)} className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#EFE9D8]"><X className="w-4 h-4" /></button>
            {bookingRef ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-3xl font-bold">Reservation Confirmed!</h3>
                <p className="text-sm text-[#4B5B57]">Demo Booking Ref: <strong className="font-mono text-[#0F2421]">{bookingRef}</strong></p>
                <p className="text-xs text-[#6B7A76]">{bookingRoom.name} • {checkIn} to {checkOut} ({nights}N, {guests} guests)</p>
                <p className="text-lg font-bold text-[#0F2421]">Estimated Total: {formatINR(bookingRoom.pricePerNight * nights)}</p>
                <button onClick={() => setBookingRoom(null)} className="mt-3 px-7 py-2.5 rounded-full bg-[#0F2421] text-white text-xs font-bold uppercase">Done</button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-[#9A7A3A]">Booking Enquiry</div>
                  <h3 className="font-serif text-2xl font-bold">{bookingRoom.name}</h3>
                  <div className="text-xs text-[#5B6B67] mt-1">{checkIn} → {checkOut} ({nights} night{nights > 1 ? 's' : ''}, {guests} guest{guests > 1 ? 's' : ''}) • <strong>{formatINR(bookingRoom.pricePerNight * nights)}</strong></div>
                </div>
                <input required placeholder="Guest Full Name *" value={bookingForm.name} onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#DFD6BF] text-sm bg-white" />
                <input required placeholder="Mobile / WhatsApp *" value={bookingForm.phone} onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#DFD6BF] text-sm bg-white" />
                <input type="email" placeholder="Email Address" value={bookingForm.email} onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#DFD6BF] text-sm bg-white" />
                <textarea rows={2} placeholder="Special requests (early check-in, honeymoon setup, dietary note...)" value={bookingForm.requests} onChange={(e) => setBookingForm({ ...bookingForm, requests: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#DFD6BF] text-sm bg-white" />
                <button type="submit" className="w-full py-3.5 rounded-full bg-[#0F2421] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C9A45C] hover:text-[#0F2421] transition">Confirm Demo Reservation</button>
              </form>
            )}
          </div>
        </div>
      )}

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-white"><X className="w-7 h-7" /></button>
          <img src={lightbox} alt="Full view" className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}
    </div>
  );
}
