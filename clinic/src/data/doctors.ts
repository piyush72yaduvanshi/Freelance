import type { Doctor } from '../types';

export const DOCTORS: Doctor[] = [
  {
    id: "dr-arvind-sharma",
    name: "Dr. Arvind Sharma",
    designation: "Chief Dental Surgeon & Senior Implantologist",
    department: "Implantology",
    consultationFee: 500,
    availability: "Available Today",
    qualifications: ["B.D.S. (KGMU Lucknow)", "M.D.S. (Oral Implantology & Prosthodontics)", "F.I.C.O.I. (USA)"],
    experienceYears: 15,
    specialties: [
      "Digital Guided Dental Implants",
      "Full Mouth Rehabilitation",
      "Bone Grafting & Sinus Lift",
      "Aesthetic Smile Designing"
    ],
    bio: "Dr. Arvind Sharma is one of the most respected dental practitioners in the Bundelkhand region with over 15 years of surgical and clinical experience. After completing his Master's from King George's Medical University (KGMU) and his Fellowship from the International Congress of Oral Implantologists (USA), he founded Careline Dental to bring world-class, painless dental care to the residents of Jhansi and surrounding districts.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    regNumber: "UP-DC/2009/8412",
    education: [
      "BDS - King George's Medical University (KGMU), Lucknow (2004-2009)",
      "MDS - Prosthodontics & Implantology, Banaras Hindu University (2009-2012)",
      "Fellowship in Advanced Implantology (FICOI, USA)"
    ],
    awards: [
      "Best Implantologist Award - UP Dental Conclave (2021)",
      "Excellence in Clinical Dentistry - Bundelkhand Healthcare Summit (2023)"
    ],
    consultationHours: [
      { days: "Monday to Saturday", morning: "10:00 AM - 02:00 PM", evening: "05:00 PM - 08:30 PM" },
      { days: "Sunday", morning: "10:00 AM - 01:30 PM", evening: "Emergency On-Call" }
    ]
  },
  {
    id: "dr-ritu-verma",
    name: "Dr. Ritu Verma",
    designation: "Consultant Endodontist & Cosmetic Dentist",
    department: "Endodontics",
    consultationFee: 400,
    availability: "Available Today",
    qualifications: ["B.D.S. (Subharti)", "M.D.S. (Conservative Dentistry & Endodontics)"],
    experienceYears: 9,
    specialties: [
      "Single-Sitting Root Canal Treatments",
      "Microscopic Endodontics",
      "Porcelain Veneers & Laminates",
      "Tooth-Colored Cosmetic Restorations"
    ],
    bio: "Dr. Ritu Verma specializes in saving diseased teeth with painless, microscopic root canal treatments and modern cosmetic restorations. Her gentle, reassuring chairside manner makes even the most dental-anxious patients feel relaxed and comfortable.",
    image: "https://images.unsplash.com/photo-1594824813588-4f8be434f0d7?auto=format&fit=crop&w=800&q=80",
    regNumber: "UP-DC/2015/12094",
    education: [
      "BDS - Subharti Dental College, Meerut (2010-2015)",
      "MDS - Conservative Dentistry & Endodontics (2015-2018)",
      "Certified Provider for Laser Dentistry & Micro-Endodontics"
    ],
    awards: [
      "Young Endodontist of the Year - State Dental Association (2022)"
    ],
    consultationHours: [
      { days: "Monday to Friday", morning: "10:30 AM - 01:30 PM", evening: "05:30 PM - 08:00 PM" },
      { days: "Saturday", morning: "10:30 AM - 02:00 PM", evening: "05:00 PM - 07:30 PM" }
    ]
  },
  {
    id: "dr-siddharth-mishra",
    name: "Dr. Siddharth Mishra",
    designation: "Consultant Orthodontist & Dentofacial Orthopedist",
    department: "Orthodontics",
    consultationFee: 500,
    availability: "Tue / Thu / Sat",
    qualifications: ["B.D.S.", "M.D.S. (Orthodontics)", "Certified Clear Aligner Specialist"],
    experienceYears: 11,
    specialties: [
      "Invisible Clear Aligners",
      "Self-Ligating Ceramic Braces",
      "Pediatric Jaw Growth Modification",
      "Adult Orthodontics"
    ],
    bio: "Dr. Siddharth Mishra has treated over 1,500 orthodontic cases across Uttar Pradesh. He is an expert in modern clear aligner biomechanics and low-force friction-free braces that give faster, pain-free smile alignment.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
    regNumber: "UP-DC/2013/9871",
    education: [
      "BDS - Government Dental College (2008-2013)",
      "MDS - Orthodontics & Dentofacial Orthopedics (2013-2016)"
    ],
    consultationHours: [
      { days: "Tuesday, Thursday, Saturday", morning: "11:00 AM - 02:00 PM", evening: "05:00 PM - 08:00 PM" },
      { days: "Sunday", morning: "10:00 AM - 01:00 PM", evening: "Closed" }
    ]
  },
  {
    id: "dr-neha-kulkarni",
    name: "Dr. Neha Kulkarni",
    designation: "Consultant Pediatric & Preventive Dentist",
    department: "Pedodontics",
    consultationFee: 350,
    availability: "Available Today",
    qualifications: ["B.D.S.", "M.D.S. (Pedodontics & Preventive Dentistry)"],
    experienceYears: 8,
    specialties: [
      "Child-Friendly Painless Dentistry",
      "Fluoride & Sealant Protection",
      "Habit-Breaking Appliances",
      "Emergency Dental Trauma Care"
    ],
    bio: "Dr. Neha Kulkarni creates a warm, fear-free environment for infants, children, and teenagers. She focuses on early preventive oral care, painless cavity management, and healthy jaw development.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    regNumber: "UP-DC/2017/14521",
    education: [
      "BDS - Manipal College of Dental Sciences (2011-2016)",
      "MDS - Pedodontics & Preventive Dentistry (2016-2019)"
    ],
    awards: [
      "Compassionate Pediatric Clinician Award (2023)"
    ],
    consultationHours: [
      { days: "Monday to Saturday", morning: "10:00 AM - 01:30 PM", evening: "04:30 PM - 07:30 PM" }
    ]
  },
  {
    id: "dr-rajeev-saxena",
    name: "Dr. Rajeev Saxena",
    designation: "Oral & Maxillofacial Surgeon",
    department: "Oral Surgery",
    consultationFee: 600,
    availability: "Mon / Wed / Fri",
    qualifications: ["B.D.S.", "M.D.S. (Oral & Maxillofacial Surgery)", "Fellowship in Facial Trauma"],
    experienceYears: 14,
    specialties: [
      "Impacted Wisdom Tooth Surgery",
      "Painless Micro-Surgical Extractions",
      "TMJ & Jaw Pain Disorders",
      "Minor Oral & Cyst Surgery"
    ],
    bio: "With 14+ years of hospital and clinical surgical experience, Dr. Rajeev Saxena specializes in atraumatic wisdom tooth removals, jaw alignment procedures, and complex facial trauma care with rapid recovery protocols.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
    regNumber: "UP-DC/2010/7845",
    education: [
      "BDS - Maulana Azad Institute of Dental Sciences (2005-2010)",
      "MDS - Oral & Maxillofacial Surgery, KGMU (2010-2013)"
    ],
    consultationHours: [
      { days: "Monday, Wednesday, Friday", morning: "11:00 AM - 02:00 PM", evening: "05:30 PM - 08:30 PM" }
    ]
  },
  {
    id: "dr-kavita-joshi",
    name: "Dr. Kavita Joshi",
    designation: "Consultant Periodontist & Laser Gum Specialist",
    department: "Periodontics",
    consultationFee: 450,
    availability: "Available Today",
    qualifications: ["B.D.S.", "M.D.S. (Periodontology & Oral Implantology)"],
    experienceYears: 10,
    specialties: [
      "Laser Gum Depigmentation",
      "Painless Flap & Bone Regeneration",
      "Deep Scaling & Root Planing",
      "Bad Breath & Gum Bleeding Therapy"
    ],
    bio: "Dr. Kavita Joshi specializes in modern soft-tissue laser dentistry for healthier gums and pink aesthetics. Her minimally invasive therapies help patients resolve chronic bleeding gums and save loose teeth.",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=800&q=80",
    regNumber: "UP-DC/2014/11280",
    education: [
      "BDS - Banaras Hindu University (2009-2014)",
      "MDS - Periodontology & Oral Implantology (2014-2017)"
    ],
    consultationHours: [
      { days: "Monday to Saturday", morning: "10:00 AM - 01:30 PM", evening: "05:00 PM - 08:00 PM" }
    ]
  }
];
