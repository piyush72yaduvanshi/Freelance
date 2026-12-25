export type Category = 'Living' | 'Bedroom' | 'Dining' | 'Office' | 'Outdoor' | 'Decor';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  material: string;
  finish: string[];
  dimensions: string;
  warranty: string;
  badge?: string;
  inStock: boolean;
  image: string;
  description: string;
  features: string[];
}

export const CATEGORIES: { name: Category; count: number; image: string; tagline: string }[] = [
  { name: 'Living', count: 4, tagline: 'Sofas, loungers & statement tables', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80' },
  { name: 'Bedroom', count: 3, tagline: 'Solid wood beds & serene storage', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80' },
  { name: 'Dining', count: 3, tagline: 'Gatherings crafted in solid teak', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80' },
  { name: 'Office', count: 3, tagline: 'Ergonomic desks & executive seating', image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80' },
  { name: 'Outdoor', count: 2, tagline: 'Weather-ready terrace & balcony sets', image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=800&q=80' },
  { name: 'Decor', count: 3, tagline: 'Sculptural lighting, rugs & accents', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Aarambh Teak 3-Seater Sofa',
    category: 'Living',
    price: 64990,
    originalPrice: 78000,
    rating: 4.9,
    reviews: 42,
    material: 'Solid Burma Teak & Belgian Linen',
    finish: ['Natural Teak', 'Warm Walnut', 'Smoked Oak'],
    dimensions: '215 W × 92 D × 80 H cm',
    warranty: '5 Years Frame Warranty',
    badge: 'Bestseller',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    description: 'Generously proportioned low-slung sofa upholstered in breathable ivory-sage Belgian linen over high-resilience feather-wrap cushions.',
    features: ['Kiln-dried solid teak frame', 'Stain-resistant removable covers', 'Hand-turned tapered legs', 'Zero-sag webbing suspension']
  },
  {
    id: 'p2',
    name: 'Kashi Bouclé Accent Chair',
    category: 'Living',
    price: 21500,
    originalPrice: 25900,
    rating: 4.8,
    reviews: 28,
    material: 'Ash Wood & Ivory Bouclé',
    finish: ['Ivory Bouclé', 'Sandstone', 'Terracotta'],
    dimensions: '76 W × 80 D × 74 H cm',
    warranty: '3 Years Warranty',
    badge: 'New Arrival',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
    description: 'Sculptural curved lounge chair wrapped in tactile looped bouclé, offering cozy ergonomic support for reading corners.',
    features: ['Solid ash bentwood base', 'Plush 40-density foam core', 'Compact footprint for apartments']
  },
  {
    id: 'p3',
    name: 'Narmada Travertine Coffee Table',
    category: 'Living',
    price: 28900,
    rating: 4.7,
    reviews: 19,
    material: 'Honed Travertine & Sheesham',
    finish: ['Cream Stone', 'Matte Walnut'],
    dimensions: '120 W × 65 D × 38 H cm',
    warranty: '2 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80',
    description: 'Minimalist oval center table pairing naturally veined honed travertine with sculpted solid wood pillar legs.',
    features: ['Sealed heat-resistant stone top', 'Child-safe rounded edges', 'Handcrafted joinery']
  },
  {
    id: 'p4',
    name: 'Meher Cane TV Media Console',
    category: 'Living',
    price: 34500,
    originalPrice: 41000,
    rating: 4.8,
    reviews: 31,
    material: 'Solid Sheesham & Natural Rattan',
    finish: ['Honey Oak', 'Dark Walnut'],
    dimensions: '180 W × 42 D × 52 H cm',
    warranty: '5 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80',
    description: 'Low-profile entertainment unit featuring hand-woven cane sliding shutters that conceal cables while allowing IR remote signals.',
    features: ['3 ventilated storage compartments', 'Integrated rear cable ports', 'Soft-close brass tracks']
  },
  {
    id: 'p5',
    name: 'Sukhada King Platform Bed',
    category: 'Bedroom',
    price: 58900,
    originalPrice: 69500,
    rating: 4.9,
    reviews: 54,
    material: 'Solid Teak & Upholstered Linen',
    finish: ['Walnut Brown', 'Warm Teak'],
    dimensions: '212 L × 192 W × 105 H cm (King)',
    warranty: '10 Years Structural Warranty',
    badge: 'Bestseller',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    description: 'Sanctuary king bed with a softly cushioned wing headboard and seamless hydraulic under-bed storage option.',
    features: ['Termite-resistant seasoned teak', 'Quiet hydraulic lift storage', 'Slatted breathable mattress base']
  },
  {
    id: 'p6',
    name: 'Deodar 3-Door Wardrobe',
    category: 'Bedroom',
    price: 72000,
    rating: 4.8,
    reviews: 22,
    material: 'Engineered Teak Veneer & Brass',
    finish: ['Natural Oak', 'Espresso'],
    dimensions: '150 W × 58 D × 210 H cm',
    warranty: '5 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=80',
    description: 'Floor-to-ceiling modular wardrobe with brushed brass handles, soft-close hinges, full-length inner mirror, and LED strip.',
    features: ['Built-in motion sensor LED', 'Dedicated saree/trouser racks', 'Soft-close European hinges']
  },
  {
    id: 'p7',
    name: 'Vana Fluted Bedside Nightstand',
    category: 'Bedroom',
    price: 11800,
    rating: 4.7,
    reviews: 37,
    material: 'Solid Sheesham Wood',
    finish: ['Warm Teak', 'Dark Walnut'],
    dimensions: '48 W × 40 D × 52 H cm',
    warranty: '3 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=900&q=80',
    description: 'Sculpted fluted drawer front nightstand offering compact bedside storage and warm artisanal wood grain.',
    features: ['Smooth telescopic channels', 'Water-resistant matte lacquer', 'Zero assembly needed']
  },
  {
    id: 'p8',
    name: 'Utsav 6-Seater Dining Set',
    category: 'Dining',
    price: 84500,
    originalPrice: 99000,
    rating: 4.9,
    reviews: 29,
    material: 'Solid Acacia Wood & Bouclé Pads',
    finish: ['Warm Walnut', 'Honey Teak'],
    dimensions: '180 L × 95 W × 76 H cm',
    warranty: '5 Years Warranty',
    badge: 'Showroom Favorite',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80',
    description: 'Heirloom-grade 6-seater dining table paired with contoured solid wood chairs and plush removable seat cushions.',
    features: ['Live-grain matched tabletop', 'Scratch-resistant PU coat', '6 ergonomically curved chairs']
  },
  {
    id: 'p9',
    name: 'Panchvati Marble Top Dining Table',
    category: 'Dining',
    price: 96000,
    rating: 4.8,
    reviews: 14,
    material: 'Makrana Marble & Black Ash',
    finish: ['White Marble / Noir', 'Beige / Walnut'],
    dimensions: '200 L × 100 W × 76 H cm',
    warranty: '5 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=900&q=80',
    description: 'Statement contemporary dining table anchored by fluted architectural pedestals and a polished Indian marble slab.',
    features: ['Authentic sealed Makrana marble', 'Seats 6 to 8 comfortably', 'White-glove delivery & install']
  },
  {
    id: 'p10',
    name: 'Kalash Bar & Crockery Sideboard',
    category: 'Dining',
    price: 42900,
    rating: 4.7,
    reviews: 16,
    material: 'Teak Wood, Fluted Glass & Brass',
    finish: ['Smoked Walnut', 'Natural Teak'],
    dimensions: '140 W × 45 D × 84 H cm',
    warranty: '5 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=900&q=80',
    description: 'Elegant dining sideboard with ribbed glass doors to showcase fine dinnerware and integrated wine bottle storage.',
    features: ['Fluted tempered glass shutters', 'Adjustable shelving', 'Antique brass pull knobs']
  },
  {
    id: 'p11',
    name: 'Sankalp Executive Walnut Desk',
    category: 'Office',
    price: 36500,
    originalPrice: 43000,
    rating: 4.8,
    reviews: 25,
    material: 'Walnut Veneer & Powder-Coated Steel',
    finish: ['Dark Walnut', 'Natural Oak'],
    dimensions: '150 W × 70 D × 75 H cm',
    warranty: '5 Years Warranty',
    badge: 'Work From Home',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
    description: 'Clean-lined architectural desk with dual concealed drawers, brass grommet cable tray, and spacious dual-monitor surface.',
    features: ['Hidden power-strip dock', 'Matte anti-glare finish', 'Heavy-duty steel support frame']
  },
  {
    id: 'p12',
    name: 'Pragati Ergonomic Leather Chair',
    category: 'Office',
    price: 24900,
    rating: 4.9,
    reviews: 33,
    material: 'Top-Grain Tan Leatherette & Aluminum',
    finish: ['Cognac Tan', 'Charcoal Black'],
    dimensions: '64 W × 62 D × 112–120 H cm',
    warranty: '3 Years Mechanism Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=900&q=80',
    description: 'All-day executive comfort featuring lumbar contour support, synchronized tilt-lock mechanism, and brushed aluminum base.',
    features: ['Class-4 hydraulic gas lift', '360° silent PU casters', 'Breathable ribbed stitching']
  },
  {
    id: 'p13',
    name: 'Gyan Modular Open Bookshelf',
    category: 'Office',
    price: 27400,
    rating: 4.7,
    reviews: 18,
    material: 'Solid Sheesham & Matte Iron',
    finish: ['Honey Oak', 'Walnut'],
    dimensions: '110 W × 36 D × 190 H cm',
    warranty: '5 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=80',
    description: 'Asymmetrical five-tier architectural shelving unit built for libraries, home studios, and living room styling.',
    features: ['Weight capacity 30 kg per shelf', 'Wall-anchor safety kit included', 'Powder-coated anti-rust frame']
  },
  {
    id: 'p14',
    name: 'Bahaar Balcony Lounge Duo',
    category: 'Outdoor',
    price: 26800,
    originalPrice: 32000,
    rating: 4.8,
    reviews: 21,
    material: 'All-Weather Rattan & Treated Teak',
    finish: ['Natural Cane', 'Charcoal Weave'],
    dimensions: 'Chairs: 70×70 cm | Table: 55 cm Ø',
    warranty: '3 Years Outdoor Warranty',
    badge: 'Terrace Ready',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=80',
    description: 'Hand-woven UV-resistant balcony lounge set with quick-dry Sunbrella-grade cushions built for Indian summers and monsoons.',
    features: ['100% weatherproof wicker', 'Washable waterproof cushion covers', 'Includes glass-top side table']
  },
  {
    id: 'p15',
    name: 'Orchha Teak Patio Swing',
    category: 'Outdoor',
    price: 49500,
    rating: 4.9,
    reviews: 12,
    material: 'Seasoned Teak & Brass Chains',
    finish: ['Heritage Teak', 'Dark Mahogany'],
    dimensions: '185 W × 95 D × 210 H cm',
    warranty: '5 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80',
    description: 'Classic Indian jhula reimagined with crisp contemporary slats, solid brass links, and deep monsoon-safe seating.',
    features: ['Supports up to 350 kg', 'Rust-proof solid brass hardware', 'Custom cushion fabric options']
  },
  {
    id: 'p16',
    name: 'Surya Brass Arc Floor Lamp',
    category: 'Decor',
    price: 12900,
    originalPrice: 15500,
    rating: 4.8,
    reviews: 44,
    material: 'Brushed Brass & Marble Base',
    finish: ['Antique Brass', 'Matte Black'],
    dimensions: '172 H × 95 Reach cm',
    warranty: '2 Years Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    description: 'Graceful arched floor lamp anchored by a heavy solid marble plinth, casting a warm ambient glow over sofas and reading chairs.',
    features: ['Foot pedal dimmer switch', 'Warm 2700K LED bulb included', 'Weighted natural marble base']
  },
  {
    id: 'p17',
    name: 'Bhadohi Hand-Tufted Wool Rug',
    category: 'Decor',
    price: 18500,
    rating: 4.9,
    reviews: 27,
    material: '100% New Zealand Wool & Cotton',
    finish: ['Oatmeal & Terracotta', 'Sage Ivory'],
    dimensions: '180 × 270 cm (6×9 ft)',
    warranty: '2 Years Craft Warranty',
    badge: 'Handcrafted',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=80',
    description: 'Artisan-knotted geometric wool rug crafted by master weavers in Bhadohi, delivering plush underfoot warmth and muted earth tones.',
    features: ['Ethically hand-tufted in UP', 'Naturally stain-resistant wool', 'Low-shedding dense pile']
  },
  {
    id: 'p18',
    name: 'Aaina Arched Brass Wall Mirror',
    category: 'Decor',
    price: 9400,
    rating: 4.8,
    reviews: 35,
    material: 'Solid Brass Frame & Distortion-Free Glass',
    finish: ['Champagne Brass', 'Matte Noir'],
    dimensions: '75 W × 120 H cm',
    warranty: '1 Year Warranty',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80',
    description: 'Slim-beveled arched mirror that visually expands entryways, consoles, and dressing spaces with quiet luxury.',
    features: ['Anti-fog silvered backing', 'Concealed heavy-duty mounting', 'Moisture-safe bathroom rating']
  }
];

export const REVIEWS = [
  { name: 'Priya & Rohit Agarwal', city: 'Civil Lines, Jhansi', item: 'Aarambh Teak 3-Seater Sofa', text: 'The craftsmanship and linen texture exceeded our expectations. It feels like a boutique hotel living room right at home.' },
  { name: 'Dr. Ankur Gupta', city: 'Sadar Bazar, Jhansi', item: 'Utsav 6-Seater Dining Set', text: 'Solid wood weight, flawless polish, and white-glove installation within 48 hours. Truly the finest showroom in Bundelkhand.' },
  { name: 'Meenakshi Verma', city: 'Elite Crossing, Jhansi', item: 'Sukhada King Platform Bed', text: 'Their hydraulic storage operates silently and the upholstered headboard makes our bedroom feel so serene and warm.' },
];

export const formatINR = (n: number) => '₹' + n.toLocaleString('en-IN');
