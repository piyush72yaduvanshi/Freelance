export interface Treatment {
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  image: string;
  benefits: string[];
  procedureSteps: string[];
  idealFor: string[];
  duration: string;
  recoveryTime: string;
  startingPrice?: string;
  popular?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  designation: string;
  department?: string;
  consultationFee?: number;
  availability?: string;
  qualifications: string[];
  experienceYears: number;
  specialties: string[];
  bio: string;
  image: string;
  regNumber: string;
  consultationHours: {
    days: string;
    morning: string;
    evening: string;
  }[];
  awards?: string[];
  education: string[];
}

export interface Review {
  id: string;
  patientName: string;
  location: string;
  rating: number;
  treatment: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'implants' | 'rct' | 'payment' | 'emergency';
}

export interface AppointmentFormData {
  fullName: string;
  phoneNumber: string;
  email?: string;
  treatmentId: string;
  preferredDoctorId?: string;
  preferredDate: string;
  preferredTimeSlot: string;
  notes?: string;
  isEmergency?: boolean;
}

export interface TechHighlight {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
}
