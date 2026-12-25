import type { Treatment } from '../types';

export const TREATMENTS: Treatment[] = [
  {
    id: "dental-implants",
    title: "Dental Implants",
    tagline: "Permanent, Natural-Looking Tooth Replacement",
    shortDescription: "Restore missing teeth with computer-guided titanium or zirconia implants that look, feel, and function just like natural teeth.",
    fullDescription: "Dental implants are the gold standard for replacing missing single or multiple teeth. At Careline Dental Jhansi, we use 3D digital CBCT planning for computer-guided, minimally invasive implant placement with rapid osseointegration and lifetime durability.",
    iconName: "ShieldCheck",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Permanent solution with 98%+ clinical success rate",
      "Preserves natural jawbone density & facial structure",
      "No damage to adjacent healthy teeth",
      "Eat your favorite foods with full biting strength"
    ],
    procedureSteps: [
      "Digital 3D CBCT Scan & bone assessment",
      "Painless precision implant fixture placement",
      "Healing period & natural bone integration",
      "Custom ceramic crown placement matching your smile"
    ],
    idealFor: [
      "Patients with single or multiple missing teeth",
      "Those looking to replace loose, uncomfortable dentures",
      "Individuals wanting a permanent natural tooth alternative"
    ],
    duration: "2-3 Sessions (over 3-4 months healing)",
    recoveryTime: "1-2 days mild downtime",
    startingPrice: "₹18,000",
    popular: true
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    tagline: "Gentle, Single-Sitting Tooth Preservation",
    shortDescription: "Relieve severe tooth pain and save your natural tooth with painless rotary endodontic treatment under magnification.",
    fullDescription: "Modern root canal treatment is completely painless with our motorized rotary systems and apex locators. We clean the infected inner pulp tissue, sterilize the root canals, and seal them securely, preserving your natural tooth for decades.",
    iconName: "Zap",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Instant relief from throbbing dental pain and sensitivity",
      "Single-visit completion for most uncomplicated cases",
      "Saves natural tooth from extraction",
      "Protected with high-strength Zirconia or PFM crown"
    ],
    procedureSteps: [
      "Painless local numbing & digital dental X-ray",
      "Micro-cleaning & shaping of root canals with rotary files",
      "Biocompatible gutta-percha filling & sealing",
      "Crown preparation for long-term chew strength"
    ],
    idealFor: [
      "Deep cavities reaching the nerve/pulp",
      "Severe pain during chewing or hot/cold sensitivity",
      "Pus discharge or swelling around the gum base"
    ],
    duration: "45 - 60 minutes per sitting",
    recoveryTime: "Immediate relief, normal chewing within 24h",
    startingPrice: "₹2,500",
    popular: true
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    tagline: "In-Office Laser Brightening for a Radiant Smile",
    shortDescription: "Safely remove years of stains caused by tea, coffee, smoking, and age with our enamel-safe laser whitening system.",
    fullDescription: "Our chairside laser teeth whitening safely penetrates enamel to lift stubborn extrinsic and intrinsic stains. In just 45 minutes, your teeth can become up to 6 to 8 shades lighter without damaging the enamel layer.",
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Up to 6-8 shades visibly brighter in a single 45-min visit",
      "Enamel-safe pH neutral hydrogen peroxide formulation",
      "Includes anti-sensitivity desensitizing gel",
      "Long-lasting shine with basic oral care"
    ],
    procedureSteps: [
      "Dental polishing & gum barrier protection",
      "Application of professional whitening gel",
      "Laser light activation in 15-minute cycles",
      "Enamel remineralization & shade comparison"
    ],
    idealFor: [
      "Tea, coffee, pan or tobacco discolored teeth",
      "Upcoming weddings, interviews, or special events",
      "General age-related tooth yellowing"
    ],
    duration: "45 - 60 minutes (Single Session)",
    recoveryTime: "Zero downtime (avoid dark colored beverages for 48h)",
    startingPrice: "₹4,500"
  },
  {
    id: "braces",
    title: "Braces & Orthodontics",
    tagline: "Correct Alignment & Perfect Jaw Harmony",
    shortDescription: "Traditional metal and aesthetic tooth-colored ceramic braces for kids, teens, and adults to correct crooked teeth and bite issues.",
    fullDescription: "Orthodontic braces gently guide teeth into optimal alignment, enhancing both facial aesthetics and chewing efficiency. We offer low-friction self-ligating metal braces as well as tooth-colored aesthetic ceramic brackets.",
    iconName: "Smile",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Fixes crowding, spacing, overbites, and underbites",
      "Improves chewing function and speech clarity",
      "Self-ligating technology for reduced treatment duration",
      "Ceramic tooth-colored options for discreet wear"
    ],
    procedureSteps: [
      "Full digital orthodontic evaluation & cephalometric analysis",
      "Precision bracket bonding to teeth",
      "Regular monthly wire adjustments & progress tracking",
      "Post-treatment retainers to lock permanent alignment"
    ],
    idealFor: [
      "Crooked, overlapped, or rotated teeth",
      "Gaps between front or side teeth",
      "Difficulty in biting or chewing food evenly"
    ],
    duration: "12 - 18 months average",
    recoveryTime: "2-3 days adjustment after initial placement",
    startingPrice: "₹22,000"
  },
  {
    id: "clear-aligners",
    title: "Clear Invisible Aligners",
    tagline: "Virtually Invisible, Removable Smile Correction",
    shortDescription: "Straighten your teeth discreetly with custom-made, transparent plastic trays without metal wires or food restrictions.",
    fullDescription: "Clear aligners are custom-fabricated transparent trays designed using 3D digital orthodontic software. Removable for eating, brushing, and special occasions, they offer the ultimate discreet orthodontic solution for working professionals and teens.",
    iconName: "Eye",
    image: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Almost 100% invisible to others while speaking",
      "Removable at will - eat whatever you like without brackets",
      "No painful ulcers or broken metal wires",
      "Predictable 3D digital outcome preview before starting"
    ],
    procedureSteps: [
      "3D Intraoral digital scan of your teeth",
      "Digital treatment simulation & plan approval",
      "Delivery of custom series of clear aligner trays",
      "Switch trays every 10-14 days with periodic check-ins"
    ],
    idealFor: [
      "Adults & working professionals wanting discreet correction",
      "Mild to moderate spacing, crowding, or relapse",
      "Patients unable to visit clinic every month"
    ],
    duration: "6 - 14 months",
    recoveryTime: "Zero downtime, easily adaptable in 1 day",
    startingPrice: "₹45,000",
    popular: true
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric & Kids Dentistry",
    tagline: "Gentle, Friendly Dental Care for Young Smiles",
    shortDescription: "Specialized preventive care, fluoride treatments, pit & fissure sealants, and painless cavity fillings in a child-friendly atmosphere.",
    fullDescription: "Early dental health forms the foundation for lifelong healthy permanent teeth. Our team ensures a warm, zero-fear environment with gentle child management techniques, ensuring your child looks forward to dental visits.",
    iconName: "HeartHandshake",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Warm, playful, fear-free environment for kids",
      "Preventive fluoride varnish & cavity sealants",
      "Early interception of orthodontic misalignments",
      "Habit-breaking appliances for thumb-sucking/mouth-breathing"
    ],
    procedureSteps: [
      "Friendly behavioral acclimatization & playful exam",
      "Gentle cleaning and tooth decay detection",
      "Fluoride treatment / tooth-colored pediatric restoration",
      "Interactive brushing demonstration for parents & child"
    ],
    idealFor: [
      "Children aged 1 to 14 years",
      "Early childhood bottle caries or sweet-related decay",
      "Preventive dental checkups every 6 months"
    ],
    duration: "30 - 45 minutes",
    recoveryTime: "Immediate recovery",
    startingPrice: "₹800"
  },
  {
    id: "gum-treatment",
    title: "Gum Treatment & Periodontics",
    tagline: "Advanced Ultrasonic & Laser Periodontal Care",
    shortDescription: "Treat bleeding gums, bad breath, pyorrhea, and receding gum lines with ultrasonic deep scaling and painless laser therapy.",
    fullDescription: "Healthy gums are the anchor of strong teeth. Gum disease (gingivitis & periodontitis) is the leading cause of adult tooth loss if untreated. We use painless ultrasonic scaling and diode lasers to eliminate bacterial pockets and restore firm pink gums.",
    iconName: "Activity",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Stops gum bleeding during brushing immediately",
      "Eliminates chronic bad breath (halitosis)",
      "Prevents bone loss and tooth mobility",
      "Promotes natural reattachment of gum tissues"
    ],
    procedureSteps: [
      "Periodontal pocket depth assessment & charting",
      "Ultrasonic tartar & subgingival plaque removal",
      "Laser decontamination of infected gum pockets",
      "Medicated gum astringent & home care prescription"
    ],
    idealFor: [
      "Bleeding gums while brushing or flossing",
      "Persistent bad breath despite brushing",
      "Loose teeth, swollen red gums, or food lodgement"
    ],
    duration: "30 - 45 minutes per quadrant",
    recoveryTime: "1-2 days mild sensitivity",
    startingPrice: "₹1,200"
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry & Veneers",
    tagline: "Custom Smile Makeovers & Porcelain Veneers",
    shortDescription: "Transform chipped, stained, or uneven teeth into a stunning celebrity smile with custom ultra-thin porcelain veneers and composite bonding.",
    fullDescription: "Smile designing combines artistic facial proportion analysis with high-tech dental materials. We design wafer-thin porcelain veneers, composite laminates, and aesthetic contouring to give you a natural, harmonious, confidence-boosting smile.",
    iconName: "Gem",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Closes gaps between front teeth without lengthy braces",
      "Permanently masks tetracycline/fluorosis stains",
      "Corrects chipped, worn-out, or uneven tooth shapes",
      "Stain-resistant, natural enamel-mimicking translucency"
    ],
    procedureSteps: [
      "Digital smile analysis & 2D/3D mock-up preview",
      "Minimal surface preparation of target teeth",
      "Digital scanning and custom lab fabrication",
      "Permanent resin bonding & final polish"
    ],
    idealFor: [
      "Chipped, cracked, or naturally small peg-shaped teeth",
      "Persistent dark stains that don't respond to whitening",
      "Anyone desiring a symmetrical, radiant smile"
    ],
    duration: "2 - 3 visits",
    recoveryTime: "Immediate aesthetic transformation",
    startingPrice: "₹6,000"
  }
];
