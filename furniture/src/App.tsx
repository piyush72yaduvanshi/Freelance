import React, { useMemo, useState } from 'react';
import {
  Armchair, Heart, ShoppingBag, Search, Star, X, Plus, Minus, Trash2,
  MapPin, Phone, Mail, Clock, ShieldCheck, Truck, Sparkles, CheckCircle2,
  Menu, ArrowRight, SlidersHorizontal, Instagram, MessageCircle
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, REVIEWS, formatINR, type Category, type Product } from './data/products';

interface CartItem {
  product: Product;
  qty: number;
  finish: string;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['p1', 'p8']);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeFinish, setActiveFinish] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', room: 'Full Home', message: '' });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.material.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const openProduct = (p: Product) => {
    setActiveProduct(p);
    setActiveFinish(p.finish[0]);
  };

  const addToCart = (product: Product, finish?: string) => {
    const chosen = finish || product.finish[0];
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.finish === chosen);
      if (existing) {
        return prev.map((i) => i.product.id === product.id && i.finish === chosen ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { product, qty: 1, finish: chosen }];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const has = prev.includes(id);
      showToast(has ? 'Removed from wishlist' : 'Saved to wishlist');
      return has ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartSubtotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const scrollTo = (id: string) => {
    setMobileMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.phone.trim()) {
      showToast('Please enter your name and phone number');
      return;
    }
    setContactSubmitted(true);
    showToast('Showroom consultation request received (Demo)');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#231F1D] overflow-x-hidden">
      {/* Top Demo Banner */}
      <div className="bg-[#231F1D] text-[#EFE9DF] text-[11px] tracking-wide py-2 px-4 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#D2A36C]" />
        <span>DEMO SHOWCASE: Virasat Home Studio — Handcrafted Furniture Concept | Complimentary Delivery in Jhansi</span>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E7DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#231F1D] text-[#EFE9DF] flex items-center justify-center">
              <Armchair className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif text-xl font-bold tracking-tight leading-none">VIRASAT</div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-[#9A7648] font-semibold">Home Studio</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#3B2F2A]">
            {[
              ['Categories', 'categories'],
              ['Collection', 'shop'],
              ['Gallery', 'gallery'],
              ['About', 'about'],
              ['Reviews', 'reviews'],
              ['Showroom', 'contact'],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-[#B46A3C] transition-colors">
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={() => setWishlistOpen(true)} className="relative p-2.5 rounded-full hover:bg-[#EFE9DF] transition-colors" aria-label="Wishlist">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#B46A3C] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button onClick={() => setCartOpen(true)} className="relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#231F1D] text-white text-sm font-medium hover:bg-[#3B2F2A] transition-colors">
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="px-1.5 py-0.5 text-[11px] rounded-full bg-[#B46A3C] text-white font-bold">{cartCount}</span>
            </button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2 rounded-lg hover:bg-[#EFE9DF]" aria-label="Menu">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="lg:hidden border-t border-[#E7DFD3] bg-[#FAF7F2] px-6 py-4 space-y-3 text-sm font-medium">
            {[['Categories', 'categories'], ['Collection', 'shop'], ['Gallery', 'gallery'], ['About', 'about'], ['Reviews', 'reviews'], ['Showroom', 'contact']].map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-1.5 hover:text-[#B46A3C]">{l}</button>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE9DF] text-[#9A7648] text-xs font-semibold uppercase tracking-[0.18em]">
              Handcrafted in Solid Teak & Linen
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-[#231F1D]">
              Timeless Furniture for <span className="italic font-normal text-[#B46A3C]">Warmer</span> Homes.
            </h1>
            <p className="text-base sm:text-lg text-[#5C4E46] leading-relaxed max-w-xl">
              Discover heirloom-grade Indian teak sofas, Makrana marble dining tables, and serene bedroom sanctuaries — thoughtfully curated for modern homes in Jhansi & Bundelkhand.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo('shop')} className="px-7 py-3.5 rounded-full bg-[#231F1D] text-white font-semibold text-sm hover:bg-[#3B2F2A] transition-all flex items-center gap-2 shadow-lg shadow-[#231F1D]/15">
                Explore Collection <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => scrollTo('contact')} className="px-7 py-3.5 rounded-full border border-[#C9BDAE] text-[#231F1D] font-semibold text-sm hover:bg-[#EFE9DF] transition-colors">
                Book Showroom Visit
              </button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#E7DFD3]">
              {[['18+', 'Signature Designs'], ['10 Yr', 'Frame Warranty'], ['4.9★', 'Client Rating']].map(([v, l]) => (
                <div key={l}>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-[#231F1D]">{v}</div>
                  <div className="text-xs text-[#73645B] mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl shadow-[#231F1D]/15 aspect-[4/3] sm:aspect-[5/4] bg-[#EFE9DF]">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85"
                alt="Luxury minimalist living room interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:flex items-center gap-4 bg-white/95 backdrop-blur border border-[#E7DFD3] rounded-2xl p-4 shadow-xl absolute -bottom-6 -left-6 max-w-xs">
              <img src={PRODUCTS[0].image} alt="" className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#B46A3C] font-bold">Bestseller</div>
                <div className="font-serif font-semibold text-sm leading-tight">Aarambh Teak Sofa</div>
                <div className="text-xs font-bold text-[#231F1D] mt-0.5">{formatINR(PRODUCTS[0].price)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-[#E7DFD3] bg-[#F4EFE7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          {[
            [Truck, 'Free White-Glove Delivery', 'Assembly included in Jhansi'],
            [ShieldCheck, '10-Year Teak Warranty', 'Kiln-dried termite-resistant wood'],
            [Sparkles, 'Bespoke Finishes', 'Choose wood stain & fabric swatch'],
            [CheckCircle2, 'Transparent Pricing', 'No hidden GST surprises'],
          ].map(([Icon, title, sub]: any) => (
            <div key={title} className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#E7DFD3] flex items-center justify-center shrink-0 text-[#B46A3C]">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-[#231F1D]">{title}</div>
                <div className="text-xs text-[#73645B]">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B46A3C] font-bold mb-2">Shop by Room</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Curated Categories</h2>
          </div>
          <p className="text-sm text-[#6B5D54] max-w-md">Every room tells a story. Select a space to filter our solid wood and upholstered pieces.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => { setSelectedCategory(cat.name); scrollTo('shop'); }}
                className={`group text-left rounded-2xl overflow-hidden border transition-all ${active ? 'border-[#B46A3C] ring-2 ring-[#B46A3C]/20 shadow-lg' : 'border-[#E7DFD3] bg-white hover:shadow-md'}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE9DF]">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-3">
                  <div className="font-serif font-semibold text-base">{cat.name}</div>
                  <div className="text-[11px] text-[#73645B]">{cat.count} pieces</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Shop / Product Catalogue */}
      <section id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B46A3C] font-bold mb-2">Signature Catalogue</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Handcrafted Pieces ({filteredProducts.length})</h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-[#8C7E75] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofa, teak, marble..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#DED5C8] text-sm focus:outline-none focus:border-[#B46A3C]"
              />
            </div>
            <div className="relative flex items-center">
              <SlidersHorizontal className="w-4 h-4 text-[#8C7E75] absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="pl-10 pr-8 py-2.5 rounded-full bg-white border border-[#DED5C8] text-sm font-medium focus:outline-none focus:border-[#B46A3C]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
          {(['All', ...CATEGORIES.map((c) => c.name)] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat ? 'bg-[#231F1D] text-white' : 'bg-white border border-[#DED5C8] text-[#4B3F38] hover:border-[#B46A3C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#E7DFD3]">
            <p className="font-serif text-xl mb-2">No pieces match your search.</p>
            <button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} className="text-sm font-semibold text-[#B46A3C] underline">
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((p) => {
              const wished = wishlist.includes(p.id);
              return (
                <article key={p.id} className="group bg-white rounded-3xl border border-[#EAE2D6] overflow-hidden hover:shadow-xl hover:shadow-[#231F1D]/8 transition-all flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE9DF] cursor-pointer" onClick={() => openProduct(p)}>
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                    {p.badge && (
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#231F1D]/90 text-[#F4EFE7] text-[10px] font-bold uppercase tracking-wider">
                        {p.badge}
                      </span>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                      className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur transition-colors ${wished ? 'bg-[#B46A3C] text-white' : 'bg-white/90 text-[#231F1D] hover:bg-white'}`}
                      aria-label="Toggle wishlist"
                    >
                      <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-[#8C7E75] uppercase tracking-wider font-semibold mb-1.5">
                        <span>{p.category}</span>
                        <span className="flex items-center gap-1 text-[#231F1D]"><Star className="w-3.5 h-3.5 fill-[#D99B26] text-[#D99B26]" /> {p.rating} ({p.reviews})</span>
                      </div>
                      <h3 onClick={() => openProduct(p)} className="font-serif text-lg font-semibold leading-snug cursor-pointer hover:text-[#B46A3C] transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs text-[#73645B] mt-1">{p.material}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#F0EAE0]">
                      <div>
                        <div className="text-lg font-bold text-[#231F1D]">{formatINR(p.price)}</div>
                        {p.originalPrice && <div className="text-xs text-[#9B8E85] line-through">{formatINR(p.originalPrice)}</div>}
                      </div>
                      <button
                        onClick={() => addToCart(p)}
                        className="px-4 py-2 rounded-full bg-[#231F1D] text-white text-xs font-semibold hover:bg-[#B46A3C] transition-colors flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* About Brand */}
      <section id="about" className="bg-[#231F1D] text-[#FAF7F2] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80" alt="Craftsmanship detail" className="rounded-2xl aspect-[3/4] object-cover mt-8" loading="lazy" />
            <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80" alt="Modern studio interior" className="rounded-2xl aspect-[3/4] object-cover" loading="lazy" />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D2A36C] font-bold">Our Heritage</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">Built by Artisans, Designed for Everyday Calm.</h2>
            <p className="text-[#D4CBBF] leading-relaxed">
              Founded as a family woodworking atelier in Jhansi, Virasat Home Studio blends traditional Bundelkhand mortise-and-tenon joinery with clean global silhouettes. Every sofa, bed, and dining slab is kiln-dried, hand-sanded, and finished with low-VOC matte lacquers that age gracefully for decades.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {['Sustainably sourced Burma teak & sheesham', 'In-house upholstery customization', 'Free 3D living room placement consultation', 'Direct factory-to-home honest pricing'].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#EFE9DF]">
                  <CheckCircle2 className="w-4 h-4 text-[#D2A36C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B46A3C] font-bold mb-2">Lookbook</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">Spaces Styled With Virasat</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=700&q=80',
            'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=700&q=80',
            'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=700&q=80',
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80',
          ].map((src, i) => (
            <div key={i} className={`rounded-2xl overflow-hidden bg-[#EFE9DF] ${i % 2 === 0 ? 'aspect-[4/5]' : 'aspect-square md:mt-6'}`}>
              <img src={src} alt="Styled interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-[#F4EFE7] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B46A3C] font-bold mb-2">Homeowner Stories</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Loved in Homes Across Jhansi</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <div key={r.name} className="bg-white rounded-3xl p-7 border border-[#E7DFD3] space-y-4">
                <div className="flex gap-1 text-[#D99B26]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm text-[#4B3F38] leading-relaxed italic">"{r.text}"</p>
                <div className="pt-3 border-t border-[#F0EAE0]">
                  <div className="font-serif font-semibold">{r.name}</div>
                  <div className="text-xs text-[#8C7E75]">{r.city} • {r.item}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Showroom */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-10 bg-white rounded-[2rem] border border-[#E7DFD3] overflow-hidden shadow-lg shadow-[#231F1D]/5">
          <div className="lg:col-span-5 bg-[#231F1D] text-[#FAF7F2] p-8 sm:p-10 space-y-7">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D2A36C] font-bold mb-2">Flagship Showroom</p>
              <h2 className="font-serif text-3xl font-bold">Experience Every Texture in Person.</h2>
            </div>
            <div className="space-y-4 text-sm text-[#D4CBBF]">
              <div className="flex gap-3"><MapPin className="w-5 h-5 text-[#D2A36C] shrink-0" /><span>Showroom 12, Elite Arcade, Civil Lines, Jhansi, UP 284001</span></div>
              <div className="flex gap-3"><Phone className="w-5 h-5 text-[#D2A36C] shrink-0" /><span>+91 98765 43210 (Demo)</span></div>
              <div className="flex gap-3"><Mail className="w-5 h-5 text-[#D2A36C] shrink-0" /><span>studio@virasathome.demo</span></div>
              <div className="flex gap-3"><Clock className="w-5 h-5 text-[#D2A36C] shrink-0" /><span>Tue – Sun: 10:30 AM – 8:30 PM</span></div>
            </div>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-[#111] font-bold text-sm hover:opacity-90 transition">
              <MessageCircle className="w-4 h-4" /> WhatsApp Stylist
            </a>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10">
            {contactSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold">Consultation Booked!</h3>
                <p className="text-sm text-[#6B5D54] max-w-md">Thank you, {contactForm.name}. Our interior furniture specialist will call you to confirm your showroom walkthrough. (Demo submission)</p>
                <button onClick={() => setContactSubmitted(false)} className="text-sm font-semibold text-[#B46A3C] underline">Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <h3 className="font-serif text-2xl font-bold">Request a Private Walkthrough or Quote</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Full Name *" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="px-4 py-3 rounded-xl border border-[#DED5C8] text-sm focus:outline-none focus:border-[#B46A3C]" />
                  <input required placeholder="Phone / WhatsApp *" value={contactForm.phone} onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })} className="px-4 py-3 rounded-xl border border-[#DED5C8] text-sm focus:outline-none focus:border-[#B46A3C]" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="email" placeholder="Email Address" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="px-4 py-3 rounded-xl border border-[#DED5C8] text-sm focus:outline-none focus:border-[#B46A3C]" />
                  <select value={contactForm.room} onChange={(e) => setContactForm({ ...contactForm, room: e.target.value })} className="px-4 py-3 rounded-xl border border-[#DED5C8] text-sm focus:outline-none focus:border-[#B46A3C] bg-white">
                    <option>Full Home Furnishing</option>
                    <option>Living Room</option>
                    <option>Bedroom</option>
                    <option>Dining Room</option>
                    <option>Home Office</option>
                  </select>
                </div>
                <textarea rows={4} placeholder="Tell us about your space, dimensions, or custom finish requirements..." value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#DED5C8] text-sm focus:outline-none focus:border-[#B46A3C]" />
                <button type="submit" className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#231F1D] text-white font-semibold text-sm hover:bg-[#B46A3C] transition-colors">
                  Book Free Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B1816] text-[#BFB5A8] py-12 border-t border-[#2E2925]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-white">
            <Armchair className="w-5 h-5 text-[#D2A36C]" />
            <span className="font-serif text-lg font-bold">VIRASAT HOME STUDIO</span>
          </div>
          <p>© {new Date().getFullYear()} Virasat Home Studio — Demo Portfolio Project. All data & contacts are fictional samples.</p>
          <a href="#top" className="flex items-center gap-1.5 hover:text-white"><Instagram className="w-4 h-4" /> @virasat.home</a>
        </div>
      </footer>

      {/* Product Details Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActiveProduct(null)}>
          <div className="bg-[#FAF7F2] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto grid md:grid-cols-2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative bg-[#EFE9DF] aspect-square md:aspect-auto">
              <img src={activeProduct.image} alt={activeProduct.name} className="w-full h-full object-cover" />
              <button onClick={() => setActiveProduct(null)} className="absolute top-4 left-4 md:hidden w-9 h-9 rounded-full bg-white flex items-center justify-center shadow"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6 sm:p-8 space-y-5 relative">
              <button onClick={() => setActiveProduct(null)} className="hidden md:flex absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-[#E7DFD3] items-center justify-center hover:bg-[#EFE9DF]"><X className="w-4 h-4" /></button>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#B46A3C]">{activeProduct.category}</div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">{activeProduct.name}</h3>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold">{formatINR(activeProduct.price)}</span>
                {activeProduct.originalPrice && <span className="text-sm text-[#8C7E75] line-through">{formatINR(activeProduct.originalPrice)}</span>}
              </div>
              <p className="text-sm text-[#5C4E46] leading-relaxed">{activeProduct.description}</p>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2">Finish: {activeFinish}</div>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.finish.map((f) => (
                    <button key={f} onClick={() => setActiveFinish(f)} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${activeFinish === f ? 'bg-[#231F1D] text-white border-[#231F1D]' : 'bg-white border-[#DED5C8]'}`}>{f}</button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-white p-4 rounded-2xl border border-[#E7DFD3]">
                <div><div className="text-[#8C7E75]">Dimensions</div><div className="font-semibold mt-0.5">{activeProduct.dimensions}</div></div>
                <div><div className="text-[#8C7E75]">Warranty</div><div className="font-semibold mt-0.5">{activeProduct.warranty}</div></div>
              </div>

              <ul className="space-y-1.5 text-xs text-[#4B3F38]">
                {activeProduct.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#B46A3C]" />{feat}</li>
                ))}
              </ul>

              <div className="flex gap-3 pt-2">
                <button onClick={() => { addToCart(activeProduct, activeFinish); setActiveProduct(null); setCartOpen(true); }} className="flex-1 py-3.5 rounded-full bg-[#231F1D] text-white font-semibold text-sm hover:bg-[#B46A3C] transition-colors">
                  Add to Bag
                </button>
                <button onClick={() => toggleWishlist(activeProduct.id)} className="w-12 rounded-full border border-[#DED5C8] flex items-center justify-center hover:bg-white">
                  <Heart className={`w-5 h-5 ${wishlist.includes(activeProduct.id) ? 'fill-[#B46A3C] text-[#B46A3C]' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end" onClick={() => setCartOpen(false)}>
          <div className="bg-[#FAF7F2] w-full max-w-md h-full flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#E7DFD3] flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold">Your Bag ({cartCount})</h3>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-full hover:bg-[#EFE9DF]"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {orderPlaced ? (
                <div className="text-center py-16 space-y-3">
                  <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                  <h4 className="font-serif text-2xl font-bold">Enquiry Order Confirmed!</h4>
                  <p className="text-sm text-[#6B5D54]">Demo Ref: #VR-{Math.floor(100000 + Math.random() * 900000)}. Our team will call to confirm delivery & payment.</p>
                  <button onClick={() => { setOrderPlaced(false); setCartOpen(false); }} className="mt-4 px-6 py-2.5 rounded-full bg-[#231F1D] text-white text-sm font-semibold">Continue Browsing</button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-20 text-[#73645B] space-y-3">
                  <ShoppingBag className="w-12 h-12 mx-auto opacity-30" />
                  <p className="text-sm">Your shopping bag is empty.</p>
                </div>
              ) : cart.map((item) => (
                <div key={item.product.id + item.finish} className="flex gap-4 bg-white p-3.5 rounded-2xl border border-[#E7DFD3]">
                  <img src={item.product.image} alt="" className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="font-serif font-semibold text-sm truncate">{item.product.name}</div>
                    <div className="text-[11px] text-[#8C7E75]">{item.finish}</div>
                    <div className="font-bold text-sm mt-1">{formatINR(item.product.price)}</div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 border border-[#DED5C8] rounded-full px-2 py-0.5">
                        <button onClick={() => setCart((prev) => prev.map((x) => x === item ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                        <button onClick={() => setCart((prev) => prev.map((x) => x === item ? { ...x, qty: x.qty + 1 } : x))}><Plus className="w-3 h-3" /></button>
                      </div>
                      <button onClick={() => setCart((prev) => prev.filter((x) => x !== item))} className="text-[#9B8E85] hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && !orderPlaced && (
              <div className="p-6 border-t border-[#E7DFD3] bg-white space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B5D54]">Subtotal (incl. free delivery)</span>
                  <span className="font-bold text-lg">{formatINR(cartSubtotal)}</span>
                </div>
                <button onClick={() => { setOrderPlaced(true); setCart([]); showToast('Demo order enquiry submitted!'); }} className="w-full py-3.5 rounded-full bg-[#231F1D] text-white font-semibold text-sm hover:bg-[#B46A3C] transition-colors">
                  Place Demo Order Enquiry
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end" onClick={() => setWishlistOpen(false)}>
          <div className="bg-[#FAF7F2] w-full max-w-md h-full flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#E7DFD3] flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold">Saved Pieces ({wishlistProducts.length})</h3>
              <button onClick={() => setWishlistOpen(false)} className="p-2 rounded-full hover:bg-[#EFE9DF]"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-20 text-[#73645B] text-sm">No saved pieces yet. Tap the heart icon on any item!</div>
              ) : wishlistProducts.map((p) => (
                <div key={p.id} className="flex gap-4 bg-white p-3.5 rounded-2xl border border-[#E7DFD3]">
                  <img src={p.image} alt="" className="w-20 h-20 rounded-xl object-cover cursor-pointer" onClick={() => { setWishlistOpen(false); openProduct(p); }} />
                  <div className="flex-1">
                    <div className="font-serif font-semibold text-sm">{p.name}</div>
                    <div className="text-sm font-bold mt-0.5">{formatINR(p.price)}</div>
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => addToCart(p)} className="text-xs font-semibold px-3 py-1 rounded-full bg-[#231F1D] text-white">Move to Bag</button>
                      <button onClick={() => toggleWishlist(p.id)} className="text-xs text-[#8C7E75] hover:text-red-600">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#231F1D] text-white px-5 py-3 rounded-full text-xs font-semibold shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#D2A36C]" />
          {toast}
        </div>
      )}
    </div>
  );
}
