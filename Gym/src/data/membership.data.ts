import type { Plan } from '../types';

export const MEMBERSHIP_PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    badge: 'Essential',
    tagline: 'Ideal for self-driven lifters looking for uncompromised gym access.',
    priceMonthly: 1499,
    priceQuarterly: 3899, // saves ~13%
    priceAnnual: 11999,   // saves ~33%
    description: 'Full uninhibited access to all heavy iron zones, cardio theater, and locker amenities during all operating hours.',
    features: [
      { included: true, text: 'Full access to Heavy Iron & Dumbbell Zone (up to 60kg)' },
      { included: true, text: 'Access to Cardio Arena & Assault Bikes' },
      { included: true, text: 'Spacious locker room & hot shower access' },
      { included: true, text: 'Initial 1-on-1 fitness assessment & orientation' },
      { included: true, text: 'Standard mobile app workout logging' },
      { included: false, text: 'Free Group Training & HIIT Sessions' },
      { included: false, text: 'Monthly InBody 570 Composition Scans' },
      { included: false, text: 'Personalized Nutrition & Diet Blueprint' },
      { included: false, text: 'Steam & Recovery Lounge Access' },
      { included: false, text: 'Monthly 1-on-1 PT Consultation Session' },
    ],
    highlighted: false,
    popular: false,
    ctaText: 'Choose Starter Plan',
  },
  {
    id: 'pro',
    name: 'Pro Athlete',
    badge: 'Most Popular',
    tagline: 'The complete performance package for serious transformations.',
    priceMonthly: 2299,
    priceQuarterly: 5899, // saves ~15%
    priceAnnual: 17999,   // saves ~35%
    description: 'Our most sought-after plan. Includes full facility access, unlimited group classes, steam recovery, and monthly bio-scans.',
    features: [
      { included: true, text: 'Full access to Heavy Iron & Strength Zones' },
      { included: true, text: 'Access to Cardio Arena & 2,000 sq.ft Turf' },
      { included: true, text: 'Unlimited Group Fitness & HIIT Classes' },
      { included: true, text: 'Monthly InBody 570 Body Composition Scans' },
      { included: true, text: 'Customized Workout Split Routine Blueprint' },
      { included: true, text: 'Steam Bath & Sauna (2x weekly)' },
      { included: true, text: 'Locker & Luxury Shower Amenities' },
      { included: true, text: 'Free 15-day membership freeze per year' },
      { included: false, text: 'Dedicated 1-on-1 Personal Coaching' },
      { included: false, text: 'Weekly Nutrition & Macro Audit' },
    ],
    highlighted: true,
    popular: true,
    ctaText: 'Join Pro Athlete',
  },
  {
    id: 'elite',
    name: 'Iron Elite VIP',
    badge: 'All-Inclusive VIP',
    tagline: 'Maximum prestige, dedicated mentorship, and guaranteed results.',
    priceMonthly: 3499,
    priceQuarterly: 8999, // saves ~14%
    priceAnnual: 26999,   // saves ~36%
    description: 'The ultimate VIP tier with included monthly personal coaching sessions, weekly nutritionist meal plans, unlimited steam, and guest passes.',
    features: [
      { included: true, text: 'All Pro Athlete Tier privileges included' },
      { included: true, text: '4x 1-on-1 Personal Training Sessions per month' },
      { included: true, text: 'Personalized Indian Diet & Macro Blueprint with weekly audits' },
      { included: true, text: 'Unlimited Steam, Sauna & Cold Water Recovery' },
      { included: true, text: 'Bi-weekly InBody 570 Scans & Coach Consultations' },
      { included: true, text: '2 Free VIP Guest Day Passes every month' },
      { included: true, text: 'Reserved Premium Locker with personalized kit storage' },
      { included: true, text: 'Exclusive Iron District merchandise kit (Shaker + Tee)' },
      { included: true, text: 'Up to 45-day membership freeze allowance' },
      { included: true, text: 'Priority access to visiting celebrity workshops & seminars' },
    ],
    highlighted: false,
    popular: false,
    ctaText: 'Get Elite VIP Pass',
  },
];
