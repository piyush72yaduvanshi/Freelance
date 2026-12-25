import { PricingPackage } from '../types';

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'pkg-essential',
    name: 'Essential',
    tagline: 'Refined Basics for Regular Perfection',
    price: 2999,
    duration: '2.5 Hours',
    targetAudience: 'Ideal for bi-weekly maintenance & executive grooming',
    features: [
      'Master Scissor Cut & Signature Blowout',
      'Kérastase Intensive Scalp Detox & Wash',
      'Express Botanical Glow Face Clean-up',
      'Artisanal Beard Sculpt / Upper Lip & Eyebrow Threading',
      'Hydrating Hand & Cuticle Care Massage',
      'Artisanal Espresso or Herbal Infusion Service'
    ],
    servicesIncluded: [
      'Couture Haircut / Executive Cut',
      'Detox Scalp Wash',
      'Express Glow Facial',
      'Beard / Threading Styling'
    ]
  },
  {
    id: 'pkg-premium',
    name: 'Premium',
    tagline: 'The Editorial Glamour Transformation',
    price: 6499,
    duration: '4 Hours',
    targetAudience: 'Most popular for parties, celebrations & image upgrades',
    highlighted: true,
    badge: 'MOST POPULAR',
    features: [
      'Complete Hair Design & Volumizing Blowout',
      'Olaplex Molecular Bond Reconstructive Treatment',
      'Noiré Signature Diamond Hydra-Facial (75 mins)',
      'Luxury Spa Manicure & Spa Pedicure with Paraffin Dip',
      'Neck, Shoulder & Upper Back De-stress Massage',
      'Global Shine Gloss Toner or Beard Royal Treatment',
      'Complimentary Styling Product Samples'
    ],
    servicesIncluded: [
      'Master Cut & Blowout',
      'Olaplex Bond Rebuilder',
      'Diamond Hydra-Facial',
      'Full Spa Mani-Pedi'
    ]
  },
  {
    id: 'pkg-signature',
    name: 'Signature',
    tagline: 'The Haute Couture Full-Day Indulgence',
    price: 11999,
    duration: '6 Hours',
    targetAudience: 'The ultimate VIP makeover experience in private luxury suite',
    badge: 'VIP LUXURY',
    features: [
      'Custom French Balayage / Global Highlights OR Botox Smoothing',
      '24K Imperial Gold Radiance & Collagen Facial Lift',
      'Swedish Aromatherapy Full Body Spa Session (60 mins)',
      'Deluxe Gel Nail Art & Spa Manicure-Pedicure',
      'Kérastase Chronologiste Caviar Hair Ritual',
      'Private Suite Access with Champagne / Gourmet Refreshments',
      'Complimentary Full-Size Home Care Serum Gift'
    ],
    servicesIncluded: [
      'Balayage or Botox Treatment',
      '24K Gold Facial',
      '60 min Full Body Spa',
      'Caviar Ritual & Gel Nails'
    ]
  },
  {
    id: 'pkg-bridal-royal',
    name: 'Royal Bridal Suite',
    tagline: 'Complete 3-Day Wedding & Bridal Journey',
    price: 29999,
    duration: '3 Days',
    targetAudience: 'Designed exclusively for brides-to-be seeking flawless radiance',
    badge: 'ROYAL WEDDING',
    features: [
      'Full Pre-Bridal Rejuvenation (Body Hammam Polish, Waxing, De-tan)',
      '24K Gold Hydra-Facial + Under-Eye Rejuvenation',
      'Day 1: Engagement / Sangeet Soft Glam Makeup & Hair',
      'Day 2: Royal HD Airbrush Bridal Makeup with Mink Lashes & Draping',
      'Bridal Room Suite with Personal Dressing & Jewelry Concierge',
      'Luxury Gel Extensions & Intricate Bridal Nail Art',
      'Groom Grooming Voucher worth ₹3,500 Included'
    ],
    servicesIncluded: [
      'Full 3-Day Pre-Bridal Rituals',
      'Engagement Makeover',
      'Royal HD Airbrush Bridal Makeup',
      'Private VIP Vanity Suite'
    ]
  }
];

export const MEMBERSHIP_TIERS = [
  {
    tier: 'Noir Silver',
    cost: '₹15,000 Initial Wallet',
    benefit: 'Get ₹18,000 Service Credits (20% Extra) + 10% off retail products',
    validity: '12 Months'
  },
  {
    tier: 'Noir Gold',
    cost: '₹25,000 Initial Wallet',
    benefit: 'Get ₹32,500 Service Credits (30% Extra) + Priority booking + 1 Free Hydra-Facial',
    validity: '12 Months',
    popular: true
  },
  {
    tier: 'Noir Platinum VIP',
    cost: '₹50,000 Initial Wallet',
    benefit: 'Get ₹70,000 Service Credits (40% Extra) + Free VIP Suite + Family sharing enabled',
    validity: '18 Months'
  }
];
