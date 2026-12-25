export type ExamCategory = 'SSC' | 'Banking' | 'Railway' | 'UP Police' | 'Defence' | 'Foundation' | 'State Exams';

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: ExamCategory;
  targetExams: string[];
  tagline: string;
  duration: string;
  batchTiming: string;
  mode: 'Offline Classroom' | 'Hybrid (Classroom + App)' | 'Online Live';
  seatCapacity: number;
  seatsRemaining: number;
  features: string[];
  highlights: string[];
  syllabusOverview: {
    module: string;
    topics: string[];
  }[];
  batchStartDate: string;
  feeStructure: {
    oneTime: number;
    installmentPlan?: string;
    scholarshipAvailable: boolean;
  };
  recommendedFor: string;
  badge?: string;
  isPopular?: boolean;
}

export interface TopperResult {
  id: string;
  name: string;
  photoUrl: string;
  exam: string;
  post: string;
  rank?: string;
  score?: string;
  rollNoPreview?: string;
  year: number;
  category: ExamCategory;
  testimonial: string;
  homeTown: string;
  badge?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  subject: string;
  experience: string;
  qualification: string;
  achievements: string[];
  photoUrl: string;
  bio: string;
  specialization: string[];
}

export interface StudyResource {
  id: string;
  title: string;
  category: 'Notes' | 'Mock Tests' | 'Current Affairs' | 'Previous Papers' | 'Formula Sheets';
  subject: string;
  examTarget: string;
  format: 'PDF' | 'Interactive Test' | 'Zip Bundle';
  fileSize: string;
  totalPages?: number;
  downloadCount: number;
  lastUpdated: string;
  description: string;
  isFeatured?: boolean;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  examCleared: string;
  rankOrPost: string;
  photoUrl: string;
  quote: string;
  videoThumb?: string;
  rating: number;
  year: number;
  batchType: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Admissions' | 'Batches' | 'Library & Tests' | 'Study Material';
}

export interface BranchLocation {
  id: string;
  name: string;
  tagline: string;
  address: string;
  landmark: string;
  city: string;
  pincode: string;
  phone: string;
  timing: string;
  mapEmbedQuery: string;
  facilities: string[];
}

export interface LeadFormData {
  name: string;
  phone: string;
  course: string;
  preferredBatch: string;
  targetYear: string;
  message?: string;
}
