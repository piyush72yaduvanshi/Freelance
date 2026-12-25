import type { Program } from '../types';

export const PROGRAMS_DATA: Program[] = [
  {
    id: 'weight-training',
    title: 'Weight Training & Heavy Iron',
    slug: 'weight-training',
    tag: 'Core Strength',
    tagline: 'Master compound movements and build unshakeable structural strength.',
    description: 'A scientifically structured progressive overload program focused on barbell fundamentals: Squats, Deadlifts, Bench Press, and Overhead Presses.',
    fullDescription: 'Our Heavy Iron strength system is designed for individuals who want raw power, dense bone density, and unmatched foundational strength. Under the supervision of certified biomechanics coaches, you will learn the precise mechanics of compound lifts, leverage Olympic platforms, calibrated steel plates, and custom power cages.',
    benefits: [
      'Increases maximum muscular strength and neural recruitment',
      'Strengthens joints, ligaments, and increases bone mineral density',
      'Olympic barbells, bumper plates & calibrated power racks',
      'Weekly form analysis and 1RM progression tracking'
    ],
    targetMuscles: ['Posterior Chain', 'Quadriceps', 'Chest & Deltoids', 'Core Stability'],
    duration: '60–75 mins / session',
    intensity: 'High',
    suitableFor: 'Beginners to Advanced lifters seeking pure strength & power',
    trainerName: 'Vikram Rathore',
    trainerRole: 'Head Strength & CSCS Coach',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
    scheduleSummary: 'Mon, Wed, Fri (Strength Cycles) | Slots: 6:00 AM, 7:30 AM, 5:30 PM, 7:00 PM'
  },
  {
    id: 'fat-loss',
    title: 'Metabolic Fat Loss & Conditioning',
    slug: 'fat-loss',
    tag: 'Shred & Tone',
    tagline: 'Torch stubborn body fat while preserving lean muscle mass.',
    description: 'High-energy metabolic conditioning combined with resistance circuits and targeted heart rate zone training for maximum calorie burn.',
    fullDescription: 'Say goodbye to boring, endless treadmill sessions. Our Metabolic Fat Loss system alternates between resistance complexes, sprint intervals, assault bikes, and sled pushes to elevate your excess post-exercise oxygen consumption (EPOC), keeping your metabolism firing for up to 36 hours post-workout.',
    benefits: [
      'Rapidly drops visceral and subcutaneous body fat percentage',
      'Preserves lean muscle mass through nutrient-timed resistance work',
      'Heart-rate tracked high-intensity interval training (HIIT)',
      'Custom macro-based dietary blueprint aligned with Indian cuisine'
    ],
    targetMuscles: ['Full Body', 'Cardiovascular System', 'Core & Obliques'],
    duration: '45–55 mins / session',
    intensity: 'Extreme',
    suitableFor: 'Anyone wanting rapid fat loss, athletic stamina, and toned physique',
    trainerName: 'Ananya Sharma',
    trainerRole: 'ACE Certified Master Conditioning Coach',
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=1200&auto=format&fit=crop',
    scheduleSummary: 'Daily Batches | Morning: 6:30 AM, 8:00 AM | Evening: 6:00 PM, 7:30 PM'
  },
  {
    id: 'muscle-building',
    title: 'Hypertrophy & Muscle Building',
    slug: 'muscle-building',
    tag: 'Size & Aesthetics',
    tagline: 'Sculpt symmetry, aesthetic proportions, and maximum muscular hypertrophy.',
    description: 'Hypertrophy-specific training utilizing optimal mechanical tension, muscle damage, and metabolic stress across isolated and compound angles.',
    fullDescription: 'Engineered for individuals seeking aesthetic muscle development, broad shoulders, a tapered waist, and defined muscle striations. Utilizing premium biomechanically converging Hammer Strength and Cybex equipment, we ensure targeted muscle engagement with zero joint impingement.',
    benefits: [
      'Maximizes muscle cross-sectional area and aesthetic symmetry',
      'Targeted push-pull-legs and upper-lower periodized splits',
      'Access to pin-loaded and plate-loaded biomechanical isolation machines',
      'Detailed monthly body composition analysis (InBody 570)'
    ],
    targetMuscles: ['Lats & Back Width', 'Deltoids & Arms', 'Chest Volume', 'Leg Sweep'],
    duration: '60–70 mins / session',
    intensity: 'High',
    suitableFor: 'Intermediate to advanced fitness enthusiasts looking for muscle volume',
    trainerName: 'Rohit Verma',
    trainerRole: 'ISSA Master Hypertrophy Specialist',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop',
    scheduleSummary: 'Mon to Sat | Open gym with personalized workout card routines'
  },
  {
    id: 'personal-training',
    title: '1-on-1 Elite Personal Coaching',
    slug: 'personal-training',
    tag: 'Tailored VIP',
    tagline: 'Dedicated undivided attention, personalized bio-tracking, and guaranteed results.',
    description: 'Comprehensive 1-on-1 private coaching covering technique perfection, tailored periodization, weekly habit tracking, and custom nutrition.',
    fullDescription: 'Our flagship VIP coaching program. You are paired with a senior coach who assesses your movement screening, posture alignment, metabolic baseline, and daily schedule. Every rep, rest interval, and dietary gram is monitored to guarantee you crush your milestones within 90 days.',
    benefits: [
      'Dedicated certified coach per session — zero distractions',
      'Full postural correction, mobility testing & injury prevention protocols',
      'Daily WhatsApp accountability check-ins & meal auditing',
      'Guaranteed measurable transformation within 12 weeks'
    ],
    targetMuscles: ['Fully customized according to individual goals'],
    duration: '60 mins / private session',
    intensity: 'All Levels',
    suitableFor: 'Executives, beginners requiring direct guidance, and athletes with specific goals',
    trainerName: 'Vikram Rathore & Team',
    trainerRole: 'Elite Coaching Panel',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop',
    scheduleSummary: 'Flexible slots reserved exclusively for you from 5:30 AM to 10:00 PM'
  },
  {
    id: 'functional-training',
    title: 'Functional Conditioning & CrossFit',
    slug: 'functional-training',
    tag: 'Agility & Power',
    tagline: 'Real-world functional strength, explosive speed, and bulletproof mobility.',
    description: 'Dynamic athletic movements incorporating kettlebells, plyometrics, battle ropes, slam balls, sleds, and gymnastics rings on our 2,000 sq.ft turf.',
    fullDescription: 'Build a body that looks powerful and performs effortlessly in everyday life. Our functional conditioning blends multi-planar movement patterns that enhance coordination, joint longevity, core torque, and cardiovascular horsepower.',
    benefits: [
      'High-transfer athletic performance for real-life stamina',
      'Dedicated 2,000 sq.ft indoor sprint turf with weighted prowler sleds',
      'Kettlebell flows, plyometric boxes, gymnastics rings, and battle ropes',
      'Massive improvements in rotational power and core stability'
    ],
    targetMuscles: ['Core Trunk', 'Glutes & Hamstrings', 'Scapular Stabilizers', 'Grip'],
    duration: '50 mins / session',
    intensity: 'High',
    suitableFor: 'Athletes, martial artists, and anyone tired of standard gym routines',
    trainerName: 'Karan Singh',
    trainerRole: 'CrossFit L2 & Functional Movement Coach',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
    scheduleSummary: 'Tue, Thu, Sat | Morning: 7:00 AM | Evening: 6:30 PM'
  },
  {
    id: 'group-training',
    title: 'Iron Community Group Battles',
    slug: 'group-training',
    tag: 'High Energy',
    tagline: 'Pounding beats, electrifying group energy, and collective breakthroughs.',
    description: 'Fast-paced, team-driven circuit workouts designed to push your threshold while fostering an unbeatable brotherhood & sisterhood of discipline.',
    fullDescription: 'Experience the electric atmosphere of training alongside fellow warriors in Jhansi. Led by high-energy motivators, our group sessions combine resistance intervals with bodyweight calisthenics and competitive team relays set to thumping motivational music.',
    benefits: [
      'Incredible community camaraderie and team accountability',
      'Immersive sound system and LED energetic lighting',
      'Scalable exercises suitable for all fitness levels simultaneously',
      'Friendly weekly leaderboard challenges and spot rewards'
    ],
    targetMuscles: ['Total Body Conditioning', 'Cardiovascular Stamina'],
    duration: '45 mins / session',
    intensity: 'Moderate-High',
    suitableFor: 'Those who thrive on social motivation and energetic group environments',
    trainerName: 'Pooja Kashyap',
    trainerRole: 'Group Fitness & Rhythm Specialist',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
    scheduleSummary: 'Mon to Fri | Morning: 8:30 AM | Evening: 7:00 PM'
  }
];
