export interface Room {
  id: string;
  name: string;
  category: 'Classic' | 'Deluxe' | 'Suite' | 'Villa';
  pricePerNight: number;
  originalPrice?: number;
  sizeSqFt: number;
  maxGuests: number;
  bedType: string;
  view: string;
  image: string;
  amenities: string[];
  description: string;
  badge?: string;
}

export const ROOMS: Room[] = [
  { id: 'r1', name: 'Betwa Heritage Deluxe', category: 'Deluxe', pricePerNight: 6800, originalPrice: 8200, sizeSqFt: 380, maxGuests: 2, bedType: 'King Bed', view: 'Courtyard Garden', badge: 'Most Popular', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80', amenities: ['Free Breakfast', 'High-Speed Wi-Fi', 'Rain Shower', 'Tea & Coffee Bar'], description: 'Handcrafted sandstone accents paired with crisp Egyptian cotton linens overlooking our manicured Mughal courtyard.' },
  { id: 'r2', name: 'Orchha Premier Twin', category: 'Classic', pricePerNight: 5900, sizeSqFt: 340, maxGuests: 2, bedType: 'Twin Queen Beds', view: 'Pool Deck', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80', amenities: ['Breakfast Included', 'Smart TV', 'Work Desk', 'Mini Bar'], description: 'Bright airy sanctuary ideal for families or business travellers visiting Jhansi and Orchha.' },
  { id: 'r3', name: 'Bundela Royal Suite', category: 'Suite', pricePerNight: 12500, originalPrice: 14900, sizeSqFt: 680, maxGuests: 3, bedType: 'Four-Poster King', view: 'Fort Horizon', badge: 'Signature', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80', amenities: ['Private Living Lounge', 'Soaking Tub', 'Butler Service', 'Airport Pickup'], description: 'Expansive heritage suite adorned with brass jharokha arches, a separate parlor, and evening turndown service.' },
  { id: 'r4', name: 'Lotus Poolside Villa', category: 'Villa', pricePerNight: 21500, sizeSqFt: 1150, maxGuests: 4, bedType: 'King + Lounge Bed', view: 'Private Plunge Pool', badge: 'Exclusive', image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80', amenities: ['Private Heated Pool', 'Dedicated Butler', 'Outdoor Rain Shower', 'Complimentary Spa'], description: 'Our crowning sanctuary featuring a walled courtyard plunge pool, pergola dining deck, and complete privacy.' },
  { id: 'r5', name: 'Maharani Club Room', category: 'Deluxe', pricePerNight: 8400, sizeSqFt: 430, maxGuests: 2, bedType: 'King Bed', view: 'Lotus Pond', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80', amenities: ['Club Lounge Access', 'Evening High Tea', 'Express Check-in', 'Pillow Menu'], description: 'Refined club-level stay including complimentary sunset cocktails and quiet business lounge access.' },
  { id: 'r6', name: 'Rani Laxmibai Presidential Suite', category: 'Suite', pricePerNight: 28000, sizeSqFt: 1450, maxGuests: 4, bedType: 'Emperor King Bed', view: 'Panoramic Terrace', badge: 'Royal Tier', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80', amenities: ['Private Dining for 6', 'Jacuzzi Spa Bath', 'Chauffeur Car', '24h Butler'], description: 'Unmatched grandeur for dignitaries, bridal stays, and milestone celebrations with sweeping terrace views.' },
  { id: 'r7', name: 'Verandah Garden Cottage', category: 'Villa', pricePerNight: 15800, sizeSqFt: 760, maxGuests: 3, bedType: 'King Bed', view: 'Mango Orchard', image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80', amenities: ['Private Sit-Out', 'Hammock Deck', 'Organic Bath Oils', 'Breakfast in Bed'], description: 'Standalone sandstone cottage nestled inside a fragrant orchard, perfect for peaceful weekend retreats.' },
  { id: 'r8', name: 'Chhatri Executive Room', category: 'Classic', pricePerNight: 6200, sizeSqFt: 350, maxGuests: 2, bedType: 'Queen Bed', view: 'City Skyline', image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80', amenities: ['Ergonomic Desk', 'High-Speed Wi-Fi', 'Buffet Breakfast', 'Gym Access'], description: 'Tailored for modern corporate executives seeking tranquil rest, seamless connectivity, and crisp room service.' },
  { id: 'r9', name: 'Family Interconnecting Suite', category: 'Suite', pricePerNight: 14900, sizeSqFt: 820, maxGuests: 5, bedType: 'King + Twin Beds', view: 'Garden Lawn', image: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=900&q=80', amenities: ['2 Bathrooms', 'Kids Welcome Kit', 'Board Games Lounge', 'Breakfast for 4'], description: 'Thoughtfully connected twin chambers allowing families to gather effortlessly while keeping personal comfort.' },
  { id: 'r10', name: 'Sunset Terrace Duplex', category: 'Villa', pricePerNight: 18500, sizeSqFt: 980, maxGuests: 4, bedType: '2 King Beds', view: 'Sunset Courtyard', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80', amenities: ['Rooftop Lounge', 'Barbecue Setup', 'Marshall Speaker', 'Early Check-in'], description: 'Two-level luxury residence with private rooftop pergola curated for intimate sunset gatherings.' },
];

export const DINING = [
  { name: 'Rasoi-e-Bundel', type: 'Fine Dining • Indian & Mughlai', timing: '7:00 PM – 11:00 PM', desc: 'Slow-cooked copper-pot royal curries, smoked kebabs, and heirloom Bundelkhand recipes under chandeliered domes.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80' },
  { name: 'The Courtyard Café', type: 'All-Day Bistro & Bakery', timing: '7:00 AM – 10:30 PM', desc: 'Artisanal sourdough, single-origin Indian coffee, wood-fired flatbreads, and sunlit breakfast buffets.', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80' },
  { name: 'Darbar Rooftop Lounge', type: 'Mocktails & Grill', timing: '5:30 PM – 12:00 AM', desc: 'Signature botanical elixirs, live acoustic evenings, and charcoal tapas overlooking the lit skyline.', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80' },
];

export const OFFERS = [
  { title: 'Royal Weekend Escape', code: 'ROYAL20', discount: '20% OFF', desc: 'Stay 2+ nights Fri–Sun and enjoy complimentary hi-tea, late checkout till 3 PM, and ₹1,500 dining credit.' },
  { title: 'Orchha Heritage Package', code: 'HERITAGE', discount: 'Guided Tour', desc: 'Includes private AC sedan excursion to Orchha Fort & Chhatris, morning yoga, and traditional Bundeli thali.' },
  { title: 'Corporate Weekday Tariff', code: 'BIZSTAY', discount: '15% OFF', desc: 'Special Mon–Thu rates with laundry credits, boardroom hours, and express airport/station transfers.' },
];

export const GALLERY = [
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80',
];

export const formatINR = (n: number) => '₹' + n.toLocaleString('en-IN');
