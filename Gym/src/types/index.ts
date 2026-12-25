export interface Program {
  id: string;
  title: string;
  slug: string;
  tag: string;
  tagline: string;
  description: string;
  fullDescription: string;
  benefits: string[];
  targetMuscles: string[];
  duration: string;
  intensity: 'High' | 'Moderate-High' | 'Extreme' | 'All Levels';
  suitableFor: string;
  trainerName: string;
  trainerRole: string;
  image: string;
  scheduleSummary: string;
}

export interface Plan {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  priceMonthly: number;
  priceQuarterly: number;
  priceAnnual: number;
  description: string;
  features: {
    included: boolean;
    text: string;
  }[];
  highlighted?: boolean;
  popular?: boolean;
  ctaText: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  experience: string;
  certifications: string[];
  bio: string;
  image: string;
  achievements: string[];
  contactNote: string;
}

export interface Transformation {
  id: string;
  name: string;
  age: number;
  occupation: string;
  duration: string;
  startWeight: string;
  endWeight: string;
  muscleGained?: string;
  bodyFatLost: string;
  story: string;
  beforeImage: string;
  afterImage: string;
  quote: string;
  trainerName: string;
  programTaken: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
  verifiedMemberSince: string;
  highlightMetric: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'iron-zone' | 'cardio' | 'functional' | 'recovery' | 'community';
  categoryLabel: string;
  image: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'membership' | 'training' | 'facility' | 'beginner';
}

export interface BusinessConfig {
  brandName: string;
  tagline: string;
  shortDescription: string;
  legalNotice: string;
  address: {
    street: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    landmark: string;
    fullFormatted: string;
  };
  contact: {
    phone: string;
    phoneFormatted: string;
    whatsappNumber: string;
    whatsappFormatted: string;
    email: string;
  };
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
    holidays: string;
  };
  stats: {
    activeMembers: string;
    certifiedCoaches: string;
    yearsOfExcellence: string;
    successfulTransformations: string;
    areaSqFt: string;
    rating: string;
    reviewsCount: string;
  };
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
    googleMaps: string;
  };
}

export interface TrialBookingFormData {
  fullName: string;
  phone: string;
  email: string;
  fitnessGoal: string;
  preferredSlot: string;
  preferredDate: string;
  preferredProgram: string;
  experienceLevel: string;
  notes?: string;
}
