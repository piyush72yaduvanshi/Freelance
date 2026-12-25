import type { FAQItem } from '../types';

export const FIRST_VISIT_STEPS = [
  {
    step: "01",
    title: "Warm Welcome & Medical History",
    description: "Our front-desk team in Civil Lines welcomes you. We document your dental concerns, past medical conditions, and any allergies in our digital health portal.",
    icon: "ClipboardCheck"
  },
  {
    step: "02",
    title: "Comprehensive Digital Exam & HD X-Rays",
    description: "Your dentist conducts an intraoral examination using high-definition digital cameras and ultra-low radiation digital X-rays (OPG/IOPA) to see what's beneath the surface.",
    icon: "Scan"
  },
  {
    step: "03",
    title: "Transparent Consultation & 3D Plan",
    description: "We show your scans on a chairside screen, explain all viable treatment options, timelines, and exact transparent costs with zero hidden surprises.",
    icon: "MessageSquareHeart"
  },
  {
    step: "04",
    title: "Gentle Care & Post-Treatment Support",
    description: "Whether you begin treatment immediately or schedule for later, you receive clear instructions, pain-management guidance, and follow-up reminders.",
    icon: "SmilePlus"
  }
];

export const AFTERCARE_GUIDELINES = [
  {
    id: "rct-aftercare",
    title: "Root Canal & Crown Post-Care",
    category: "Root Canal",
    dos: [
      "Wait until local anesthesia numbness wears off before eating solid foods.",
      "Take prescribed anti-inflammatory medicines on time as advised.",
      "Chew on the opposite side of the treated tooth until your permanent crown is fitted.",
      "Maintain gentle brushing and warm saline rinses after 24 hours."
    ],
    donts: [
      "Do not chew hard foods (like nuts, ice, or hard candies) on the temporary filling.",
      "Do not skip the scheduled crown seating appointment.",
      "Avoid smoking or alcohol consumption for 48 hours."
    ]
  },
  {
    id: "implant-extraction-aftercare",
    title: "Dental Implant & Extraction Care",
    category: "Implants & Surgery",
    dos: [
      "Keep the sterile gauze pad gently bitten for 45-60 minutes post-procedure.",
      "Apply an external ice pack for 10-minute intervals during the first 24 hours to reduce swelling.",
      "Eat soft, cool, or room-temperature foods (dalia, curd, khichdi, smoothies).",
      "Rinse gently with lukewarm salt water from the next day (3 times a day)."
    ],
    donts: [
      "Do NOT spit forcefully, use straws, or rinse vigorously for 24 hours (prevents dislodging the blood clot).",
      "Avoid hot, spicy, or crunchy foods for at least 3-4 days.",
      "Do not touch the surgical site with your tongue or fingers."
    ]
  },
  {
    id: "whitening-aligners-aftercare",
    title: "Teeth Whitening & Aligner Care",
    category: "Aesthetic & Aligners",
    dos: [
      "Follow the 'White Diet' (milk, rice, paneer, bananas) for 48 hours after whitening.",
      "Wear your clear aligner trays for 20-22 hours every day.",
      "Clean aligner trays daily with cool water and a soft brush.",
      "Store aligners in their protective case whenever removing them to eat."
    ],
    donts: [
      "Avoid dark-staining substances (turmeric curry, tea, black coffee, cola, tobacco) for 48 hours.",
      "Never clean aligners with hot water (it distorts the plastic shape).",
      "Do not eat or chew gum while wearing clear aligners."
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    category: "general",
    question: "Is dental treatment painful at Careline Dental?",
    answer: "No. Modern dentistry has advanced significantly. We utilize painless computerized local anesthesia, topical numbing gels, and ultra-quiet rotary instruments. Most of our patients report feeling virtually zero pain during procedures like root canals or dental implants."
  },
  {
    category: "implants",
    question: "How long do dental implants last?",
    answer: "With proper oral hygiene and regular 6-monthly dental checkups, dental implants have a clinical success rate exceeding 98% and can easily last a lifetime. They bond directly with your natural jawbone."
  },
  {
    category: "rct",
    question: "Can a Root Canal Treatment be completed in a single visit?",
    answer: "Yes! In approximately 80% of uncomplicated cases, we complete the entire root canal procedure in a single 45-to-60 minute sitting using advanced rotary instrumentation and digital apex locators."
  },
  {
    category: "payment",
    question: "What payment modes are accepted? Do you offer EMI?",
    answer: "We accept all standard payment methods including UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Cash, and Net Banking. For major treatments like Implants and Clear Aligners, we offer 0% interest monthly EMI payment options."
  },
  {
    category: "emergency",
    question: "What should I do in case of a severe dental emergency in Jhansi?",
    answer: "For sudden severe toothache, broken tooth, or dental trauma, call our direct emergency helpline at +91 98765 43219. We prioritize same-day emergency appointments during clinic hours and provide urgent on-call assistance."
  },
  {
    category: "general",
    question: "How often should I get my teeth cleaned and checked?",
    answer: "The Indian Dental Association and global guidelines recommend a professional dental checkup and ultrasonic cleaning (scaling) once every 6 months to prevent plaque buildup, cavities, and gum disease."
  }
];
