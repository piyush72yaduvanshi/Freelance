import type { Course } from '../types';

export const COURSES_DATA: Course[] = [
  {
    id: "ssc-cgl-target",
    slug: "ssc-cgl-target-batch",
    title: "SSC CGL (Tier-I & Tier-II) Target Batch",
    category: "SSC",
    targetExams: ["SSC CGL", "CPO", "Selection Post"],
    tagline: "Comprehensive 8-month intensive program covering Math, Reasoning, English, General Studies & Computer/Typing.",
    duration: "8 Months (500+ Hours)",
    batchTiming: "Morning 07:30 AM - 11:30 AM | Evening 03:30 PM - 07:30 PM",
    mode: "Offline Classroom",
    seatCapacity: 45,
    seatsRemaining: 7,
    isPopular: true,
    badge: "Most High-Selection Batch",
    features: [
      "Daily 4 Hours Concept Class + 1 Hour Speed Test",
      "Arithmetic + Advanced Maths by Ex-Inspector Faculty",
      "Complete 5,000+ TCS Pattern PYQs Discussion",
      "Bi-Weekly All-India Level Computer Based Mock Tests (CBT)",
      "Free 200-Seat AC Library Access for enrolled students"
    ],
    highlights: [
      "Tier 1 + Tier 2 Comprehensive Coverage",
      "Special Focus on Higher-Level Maths & Comprehension",
      "Tier 2 Descriptive & Computer Proficiency Prep Included",
      "Weekly Speed Booster Drills"
    ],
    syllabusOverview: [
      {
        module: "Quantitative Aptitude",
        topics: ["Number System", "Algebra & Trigonometry", "Geometry & Mensuration", "Arithmetic Mastery", "Data Interpretation"]
      },
      {
        module: "Reasoning & Mental Ability",
        topics: ["Syllogism", "Critical & Analytical Reasoning", "Non-Verbal Logic", "Coding-Decoding", "Puzzles"]
      },
      {
        module: "English Language & Comprehension",
        topics: ["Grammar Rules & Spotting Errors", "Vocab Root Words & Idioms", "Cloze Test & Parajumbles", "Reading Comprehension"]
      },
      {
        module: "General Awareness & Science",
        topics: ["Indian Polity & Constitution", "Modern & Ancient History", "Geography & Ecology", "General Science", "Economy & Current Affairs"]
      }
    ],
    batchStartDate: "Next Monday",
    feeStructure: {
      oneTime: 14500,
      installmentPlan: "₹5,500 x 3 Installments",
      scholarshipAvailable: true
    },
    recommendedFor: "Graduates aiming for Income Tax Inspector, ASO in MEA/CSS, Excise Inspector & Central Ministries."
  },
  {
    id: "ssc-chsl-mastery",
    slug: "ssc-chsl-mastery",
    title: "SSC CHSL (10+2) Ranker Program",
    category: "SSC",
    targetExams: ["SSC CHSL", "SSC MTS", "SSC Stenographer"],
    tagline: "Focused preparation designed for 10+2 aspirants to secure LDC, JSA, and Postal Assistant posts.",
    duration: "6 Months (360+ Hours)",
    batchTiming: "Morning 09:00 AM - 01:00 PM",
    mode: "Offline Classroom",
    seatCapacity: 40,
    seatsRemaining: 9,
    features: [
      "Zero-to-Hero Level Concept Building in Maths & Reasoning",
      "Daily 100 Vocabulary words learning technique",
      "Weekly OMR & Computer Based Mock Tests with Rank Analysis",
      "Dedicated Typing Speed & Accuracy Lab sessions",
      "Updated Class Worksheets with full solutions"
    ],
    highlights: [
      "Targeted for 10+2 Candidates",
      "Bilingual Class & Study Material (Hindi + English)",
      "Daily Doubt clearing session after class"
    ],
    syllabusOverview: [
      {
        module: "General Intelligence & Reasoning",
        topics: ["Analogies", "Spatial Orientation", "Coding-Decoding", "Venn Diagrams", "Statement-Conclusion"]
      },
      {
        module: "Quantitative Aptitude",
        topics: ["Basic Arithmetic", "Percentage & Profit Loss", "Time & Work", "Basic Algebra", "Standard Mensuration"]
      },
      {
        module: "English Language",
        topics: ["Sentence Correction", "Synonyms/Antonyms", "One Word Substitution", "Active/Passive Voice", "Direct/Indirect"]
      }
    ],
    batchStartDate: "Upcoming 1st of Month",
    feeStructure: {
      oneTime: 11500,
      installmentPlan: "₹4,200 x 3 Installments",
      scholarshipAvailable: true
    },
    recommendedFor: "Intermediate (12th passed) students looking for early central government careers."
  },
  {
    id: "banking-complete-po-clerk",
    slug: "banking-po-clerk-complete",
    title: "Banking Master Batch (IBPS / SBI / RRB PO & Clerk)",
    category: "Banking",
    targetExams: ["SBI PO/Clerk", "IBPS PO/Clerk", "RRB Officer Scale-I", "RBI Assistant"],
    tagline: "Speed, Accuracy & High-Level Puzzles focused training for Public Sector Bank Officers & Clerical exams.",
    duration: "6 Months (400+ Hours)",
    batchTiming: "Morning 08:00 AM - 12:00 PM | Evening 04:00 PM - 08:00 PM",
    mode: "Hybrid (Classroom + App)",
    seatCapacity: 35,
    seatsRemaining: 5,
    isPopular: true,
    badge: "Highest Speed Training",
    features: [
      "Special Vedic Maths & Speed Calculation Drills (Save 15s per question)",
      "High-Level Seating Arrangement & Circular/Floor Puzzles (Mains Level)",
      "Daily Financial & Banking Awareness Bulletin",
      "Weekly Sectional Speed Drills with Timer",
      "Interview Guidance & Mock Interviews by Ex-Bank Chief Managers"
    ],
    highlights: [
      "Prelims + Mains Combined Preparation",
      "Banking & Economic Awareness Coverage",
      "Exclusive Test Lab with exact IBPS Interface"
    ],
    syllabusOverview: [
      {
        module: "Quantitative Aptitude & DI",
        topics: ["Calculations & Approximations", "Quadratic Equations", "Missing & Wrong Number Series", "Caselet & Radar DI", "Arithmetic Word Problems"]
      },
      {
        module: "Reasoning Ability",
        topics: ["Matrix & Box Puzzles", "Blood Relations with Direction Logic", "Machine Input-Output", "Coded Inequalities", "Logical Reasoning"]
      },
      {
        module: "English & Editorial Analysis",
        topics: ["The Hindu Editorial Breakdown", "Theme Detection & Fillers", "Error Highlighting", "Starters & Connectors"]
      },
      {
        module: "Banking & Financial Awareness",
        topics: ["RBI Monetary Policy", "NPA & Basel Norms", "Digital Banking & UPI", "Budget & Economic Survey", "Union Schemes"]
      }
    ],
    batchStartDate: "Next Monday",
    feeStructure: {
      oneTime: 13500,
      installmentPlan: "₹5,000 x 3 Installments",
      scholarshipAvailable: true
    },
    recommendedFor: "Graduates targeting SBI PO, IBPS PO, and Regional Rural Banks with 6 months dedicated focus."
  },
  {
    id: "railway-rrb-ntpc-alp",
    slug: "railway-rrb-ntpc-alp-group-d",
    title: "Railway Mahapack (RRB NTPC, ALP, Tech & Group-D)",
    category: "Railway",
    targetExams: ["RRB NTPC", "RRB ALP & Technician", "RRB JE", "Railway Group D"],
    tagline: "Proven formula for Railway recruitment with extensive General Science & Calculation mastery.",
    duration: "5 Months (300+ Hours)",
    batchTiming: "Afternoon 12:00 PM - 04:00 PM",
    mode: "Offline Classroom",
    seatCapacity: 50,
    seatsRemaining: 12,
    features: [
      "Deep General Science syllabus (Physics, Chemistry & Biology with NCERT base)",
      "Basic Science & Engineering Drawing for ALP candidates",
      "Railway PYQ Bank (10,000+ Questions solved in classroom)",
      "CBT 1 & CBT 2 Test Series matching RRB exam interface",
      "Special Bundelkhand / Regional Study Material in Hindi"
    ],
    highlights: [
      "NCERT Based Science Class",
      "Special Sunday Doubt Clinics",
      "100% Hindi Medium Friendly Material"
    ],
    syllabusOverview: [
      {
        module: "General Science (Physics/Chem/Bio)",
        topics: ["Mechanics & Optics", "Chemical Reactions & Periodic Table", "Human Physiology & Diseases", "Applied Environmental Science"]
      },
      {
        module: "Mathematics",
        topics: ["BODMAS & Simplification", "Decimals & Fractions", "LCM & HCF", "Ratio & Proportion", "Mensuration & Geometry"]
      },
      {
        module: "General Awareness",
        topics: ["Indian Railways History & Operations", "Current National Affairs", "Static GK & Awards", "Sports & Books"]
      }
    ],
    batchStartDate: "Upcoming 15th of Month",
    feeStructure: {
      oneTime: 9500,
      installmentPlan: "₹3,500 x 3 Installments",
      scholarshipAvailable: false
    },
    recommendedFor: "Aspirants targeting Indian Railways vacancies across 10th, 12th & ITI/Diploma/Graduate criteria."
  },
  {
    id: "up-police-si-constable",
    slug: "up-police-si-constable-batch",
    title: "UP Police Mahasangram (SI & Constable Special)",
    category: "UP Police",
    targetExams: ["UP Police Sub-Inspector (SI)", "UP Police Constable", "UP Jail Warder", "Fireman"],
    tagline: "Dedicated state exam preparation with Mool Vidhi (Basic Law), Hindi Sahitya, Reasoning & UP Special GK.",
    duration: "5 Months (350+ Hours)",
    batchTiming: "Morning 07:00 AM - 11:00 AM | Evening 03:00 PM - 07:00 PM",
    mode: "Offline Classroom",
    seatCapacity: 50,
    seatsRemaining: 6,
    isPopular: true,
    badge: "Jhansi's #1 UP Police Selection Center",
    features: [
      "Samanya Hindi (40/40 Marks Target) with complete grammar & literature",
      "Mool Vidhi (IPC, CrPC, Motor Vehicle Act, Cyber Crime) by Legal Experts",
      "UP Special GK & Bundelkhand History / Geography modules",
      "Physical Fitness Guidance by Ex-Army Trainers on weekends",
      "Weekly 160-Question Full Length Mock Test on OMR pattern"
    ],
    highlights: [
      "Complete Mool Vidhi & Constitution Coverage",
      "High-Scoring General Hindi Section Prep",
      "Physical Test Counseling Included"
    ],
    syllabusOverview: [
      {
        module: "Samanya Hindi (सामान्य हिंदी)",
        topics: ["हिंदी और अन्य भारतीय भाषाएं", "हिंदी व्याकरण (संधि, समास, रस, छंद, अलंकार)", "अपठित बोध", "प्रसिद्ध कवि एवं लेखक"]
      },
      {
        module: "Mool Vidhi, Constitution & General Knowledge",
        topics: ["भारतीय दंड संहिता एवं दंड प्रक्रिया संहिता", "महिला एवं बाल संरक्षण कानून", "भारत का संविधान", "उत्तर प्रदेश सामान्य ज्ञान (UP GK)"]
      },
      {
        module: "Numerical & Mental Ability Test",
        topics: ["Number System", "Simplification", "Distance & Speed", "Logical Diagrams", "Perception Test"]
      },
      {
        module: "Mental Aptitude & Reasoning",
        topics: ["Public Interest & Law Order", "Rule of Law", "Professional Attitude", "Analogies & Coding"]
      }
    ],
    batchStartDate: "Next Monday",
    feeStructure: {
      oneTime: 10500,
      installmentPlan: "₹3,800 x 3 Installments",
      scholarshipAvailable: true
    },
    recommendedFor: "UP aspirants aspiring for Khaki uniform (Daroga / Constable) with strong state exam requirements."
  },
  {
    id: "defence-cds-nda-afcat",
    slug: "defence-cds-nda-afcat",
    title: "Defence Warriors (CDS / NDA / AFCAT / CAPF)",
    category: "Defence",
    targetExams: ["CDS (IMA/OTA/AFA)", "NDA & NA", "AFCAT", "CAPF Assistant Commandant"],
    tagline: "Rigorous written exam preparation + SSB Personality & Communication training under ex-officers.",
    duration: "6 Months (420+ Hours)",
    batchTiming: "Morning 08:30 AM - 12:30 PM",
    mode: "Offline Classroom",
    seatCapacity: 30,
    seatsRemaining: 4,
    badge: "Officer Cadre Special",
    features: [
      "Deep coverage of Advanced Maths & General Knowledge for CDS/NDA",
      "Spoken English & Communication Skills Workshops for SSB Interview",
      "OIR (Officer Intelligence Rating) & PPDT Practice Sessions",
      "Current Geopolitics & Defence Tech Analysis weekly seminars",
      "Physical standards & medical fitness assessment guidance"
    ],
    highlights: [
      "SSB Interview Fundamentals Integrated",
      "English Speaking & Group Discussion Drills",
      "Defence-Specific Mock Papers"
    ],
    syllabusOverview: [
      {
        module: "Mathematics (NDA / CDS IMA)",
        topics: ["Calculus & Vectors", "Matrices & Determinants", "Trigonometry & Heights", "Probability & Statistics"]
      },
      {
        module: "General Knowledge & Geopolitics",
        topics: ["Indian Defence Formations", "World History & Indian Freedom Struggle", "Physical Geography", "International Relations"]
      },
      {
        module: "English for Officers",
        topics: ["Advanced Cloze Test", "Jumbled Sentences (S1-S6)", "Idiomatic Expressions", "Comprehension Nuances"]
      }
    ],
    batchStartDate: "Upcoming 1st of Month",
    feeStructure: {
      oneTime: 15500,
      installmentPlan: "₹5,500 x 3 Installments",
      scholarshipAvailable: true
    },
    recommendedFor: "Young leaders aspiring to join the Indian Armed Forces as Commissioned Officers."
  },
  {
    id: "all-exam-foundation-1yr",
    slug: "all-exam-foundation-1yr",
    title: "1-Year Super Foundation (All-in-One Master Program)",
    category: "Foundation",
    targetExams: ["SSC CGL/CHSL", "Bank PO/Clerk", "Railway", "UP State Exams", "Insurance (LIC/NIACL)"],
    tagline: "Build unbreakable fundamentals from ground zero. Ideal for college students and first-time aspirants.",
    duration: "12 Months (750+ Hours)",
    batchTiming: "Morning 10:00 AM - 02:00 PM | Evening 02:00 PM - 06:00 PM",
    mode: "Hybrid (Classroom + App)",
    seatCapacity: 40,
    seatsRemaining: 8,
    isPopular: true,
    badge: "Maximum Value Program",
    features: [
      "Covers complete syllabus of SSC + Banking + Railway + State Exams in a structured 3-phase methodology",
      "Phase 1: Basic Concept Building & Calculations (3 Months)",
      "Phase 2: Advanced Problem Solving & Previous Year Papers (6 Months)",
      "Phase 3: Relentless Mock Tests, Speed Building & Personal Mentorship (3 Months)",
      "Free 1-Year unlimited access to AC Study Library & High-Speed Test Lab",
      "All printed book series & monthly magazine bundles included for free"
    ],
    highlights: [
      "1 Full Year Personal Mentorship",
      "Covers 15+ Central & State Exams",
      "Free Printed Books & Test Series",
      "Unlimited Library Access Included"
    ],
    syllabusOverview: [
      {
        module: "Master Quantitative Aptitude",
        topics: ["Foundational Arithmetic", "Advanced Geometry & Algebra", "Commercial Mathematics", "Modern Higher DI"]
      },
      {
        module: "Master Reasoning",
        topics: ["Verbal Logic", "Analytical Logic", "Critical Reasoning", "High-Level Puzzles"]
      },
      {
        module: "Comprehensive English",
        topics: ["100 Rules of Grammar", "3,000 Essential Exam Vocabulary", "Descriptive Writing (Essay/Letter)"]
      },
      {
        module: "General Studies & Current Affairs",
        topics: ["Complete NCERT History/Polity/Geo/Science", "Economy & Budget", "State GK & Annual Current Affairs"]
      }
    ],
    batchStartDate: "Next Monday",
    feeStructure: {
      oneTime: 22000,
      installmentPlan: "₹6,000 x 4 Installments",
      scholarshipAvailable: true
    },
    recommendedFor: "Undergraduates (1st, 2nd, final year) and early starters who want 100% certainty in government jobs."
  }
];
