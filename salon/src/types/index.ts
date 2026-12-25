export type ServiceCategory = 
  | 'haircut'
  | 'hair-color'
  | 'hair-treatment'
  | 'skin-care'
  | 'bridal'
  | 'groom'
  | 'beard-styling'
  | 'spa';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryName: string;
  duration: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  popular?: boolean;
  image: string;
  gender: 'unisex' | 'women' | 'men';
}

export interface PricingPackage {
  id: string;
  name: 'Essential' | 'Premium' | 'Signature' | 'Royal Bridal Suite';
  tagline: string;
  price: number;
  duration: string;
  targetAudience: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  servicesIncluded: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  certifications: string[];
  rating: number;
  availableDays: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'bridal' | 'groom' | 'skin' | 'studio';
  categoryLabel: string;
  isBeforeAfter: boolean;
  beforeImage?: string;
  afterImage?: string;
  singleImage?: string;
  description: string;
  transformationDetails?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  serviceUsed: string;
  avatar: string;
  date: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'booking' | 'bridal' | 'hygiene' | 'products';
}

export interface BookingFormData {
  name: string;
  phone: string;
  email?: string;
  service: string;
  stylist?: string;
  date: string;
  time: string;
  notes?: string;
  guests: number;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  serviceCategory: string;
  message: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
