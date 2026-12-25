import type { Review, TechHighlight } from '../types';

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    patientName: "Sunil Kulshrestha",
    location: "Civil Lines, Jhansi",
    rating: 5,
    treatment: "Full Mouth Dental Implants",
    comment: "I was extremely anxious about dental implants after suffering with loose dentures for years. Dr. Arvind Sharma explained everything on the 3D scan and placed 4 implants with minimal discomfort. Now I can chew foods like almonds and apples comfortably. Outstanding hygiene and friendly staff!",
    date: "August 2024",
    verified: true
  },
  {
    id: "rev-2",
    patientName: "Pooja Bundela",
    location: "Sipri Bazar, Jhansi",
    rating: 5,
    treatment: "Single-Sitting Root Canal & Zirconia Crown",
    comment: "I had excruciating tooth pain late evening. Careline Dental accommodated me on urgent basis. Dr. Ritu completed the entire root canal in 50 minutes without a single pinch of pain! The clinic feels like a premium hospital in Delhi.",
    date: "July 2024",
    verified: true
  },
  {
    id: "rev-3",
    patientName: "Ananya Saxena",
    location: "Near Medical College, Jhansi",
    rating: 5,
    treatment: "Clear Aligners",
    comment: "I work in corporate and didn't want metal braces. Dr. Siddharth designed my invisible aligners. Within 8 months, my crowded front teeth aligned perfectly. Nobody in my office even noticed I was wearing them!",
    date: "June 2024",
    verified: true
  },
  {
    id: "rev-4",
    patientName: "Rakesh Yadav",
    location: "Sadar Bazar, Jhansi",
    rating: 5,
    treatment: "Laser Teeth Whitening & Cleaning",
    comment: "Got laser teeth whitening before my cousin's wedding in Jhansi. The shade change was immediately noticeable and zero sensitivity. Very transparent about fees with digital receipts.",
    date: "May 2024",
    verified: true
  }
];

export const TECH_HIGHLIGHTS: TechHighlight[] = [
  {
    id: "cbct",
    title: "Digital OPG & 3D Imaging",
    description: "Ultra-low radiation panoramic X-rays providing sub-millimeter precision for exact diagnosis and implant placement.",
    iconName: "ScanLine",
    badge: "Diagnostic Accuracy"
  },
  {
    id: "rotary-rct",
    title: "Endodontic Rotary Motors",
    description: "Micro-controlled torque and apex locators that guarantee painless, single-visit root canal treatments.",
    iconName: "Cpu",
    badge: "Painless Tech"
  },
  {
    id: "sterilization",
    title: "Class-B Autoclave & UV Chambers",
    description: "100% sterile European Class-B vacuum autoclave protocol with individually sealed instrument pouches per patient.",
    iconName: "ShieldCheck",
    badge: "100% Infection-Free"
  },
  {
    id: "laser",
    title: "Diode Soft-Tissue Laser",
    description: "Bloodless, scalpel-free gum surgeries, instant aphthous ulcer relief, and gentle cosmetic gum contouring.",
    iconName: "Sparkles",
    badge: "Fast Healing"
  }
];
