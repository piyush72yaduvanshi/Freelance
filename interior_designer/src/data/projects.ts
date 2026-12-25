export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Villa' | 'Hospitality';
  location: string;
  areaSqFt: string;
  year: string;
  budget: string;
  duration: string;
  image: string;
  palette: string[];
  summary: string;
  scope: string[];
}

export const PROJECTS: Project[] = [
  { id: 'pr1', title: 'The Limestone Residence', category: 'Residential', location: 'Civil Lines, Jhansi', areaSqFt: '3,400 sq.ft', year: '2026', budget: '₹42 Lakh', duration: '5 Months', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80', palette: ['Travertine', 'Smoked Oak', 'Brushed Brass'], summary: 'A tranquil 4-BHK residence anchored by lime-plaster walls, fluted oak millwork, and warm indirect lighting.', scope: ['Space Planning', 'Custom Millwork', 'Lighting Design', 'Furniture Curation'] },
  { id: 'pr2', title: 'Orchha Courtyard Villa', category: 'Villa', location: 'Orchha Road, Jhansi', areaSqFt: '5,200 sq.ft', year: '2025', budget: '₹78 Lakh', duration: '8 Months', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80', palette: ['Sandstone', 'Burma Teak', 'Raw Linen'], summary: 'Indoor-outdoor modern villa wrapping around a quiet central tulsi courtyard with floor-to-ceiling teak sliders.', scope: ['Architecture', 'Landscape Integration', 'Bespoke Furniture', 'Styling'] },
  { id: 'pr3', title: 'Saffron & Stone Café', category: 'Hospitality', location: 'Elite Crossing, Jhansi', areaSqFt: '1,850 sq.ft', year: '2026', budget: '₹28 Lakh', duration: '3.5 Months', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80', palette: ['Terracotta', 'Micro-Cement', 'Rattan'], summary: 'Artisanal coffee roastery featuring arched niches, poured terrazzo counters, and tactile cane pendant lighting.', scope: ['Concept & Branding', 'Acoustic Ceiling', 'Custom Bar Counter', 'Turnkey Execution'] },
  { id: 'pr4', title: 'Apex Advocates Chambers', category: 'Commercial', location: 'Sadar Bazar, Jhansi', areaSqFt: '2,200 sq.ft', year: '2025', budget: '₹32 Lakh', duration: '4 Months', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80', palette: ['Walnut Veneer', 'Charcoal Slate', 'Aged Bronze'], summary: 'Authoritative yet serene legal advisory headquarters with acoustic walnut slat partitions and daylight-rich boardroom.', scope: ['Workplace Strategy', 'Acoustic Engineering', 'Modular Storage', 'Lighting'] },
  { id: 'pr5', title: 'Minimalist Penthouse Suite', category: 'Residential', location: 'Kanpur Road, Jhansi', areaSqFt: '2,800 sq.ft', year: '2025', budget: '₹38 Lakh', duration: '4.5 Months', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80', palette: ['Ivory Bouclé', 'Natural Ash', 'Black Steel'], summary: 'Monochrome penthouse softened by curved plaster portals, sculptural pendants, and custom wool rugs.', scope: ['Full Interior Turnkey', 'Smart Home Wiring', 'Art Curation'] },
  { id: 'pr6', title: 'Bundela Boutique Atelier', category: 'Commercial', location: 'Gwalior Road, Jhansi', areaSqFt: '1,600 sq.ft', year: '2026', budget: '₹24 Lakh', duration: '3 Months', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80', palette: ['Blush Plaster', 'Antique Brass', 'Marble'], summary: 'Bridal couture salon designed around glowing travertine display plinths and private velvet fitting suites.', scope: ['Retail Display Architecture', 'Task Lighting', 'Custom Mirrors'] },
  { id: 'pr7', title: 'Verma Family Duplex', category: 'Residential', location: 'Shivpuri Road, Jhansi', areaSqFt: '4,100 sq.ft', year: '2024', budget: '₹54 Lakh', duration: '6 Months', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80', palette: ['Warm Beige', 'Teak Wood', 'Muted Sage'], summary: 'Multi-generational duplex balancing a dramatic double-height foyer with cozy, elder-friendly private bedrooms.', scope: ['Turnkey Design', 'Modular Kitchen', 'Staircase Detailing'] },
  { id: 'pr8', title: 'Lakeview Retreat Lounge', category: 'Hospitality', location: 'Orchha Heritage Belt', areaSqFt: '3,900 sq.ft', year: '2025', budget: '₹65 Lakh', duration: '7 Months', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1000&q=80', palette: ['Deep Olive', 'Burnished Gold', 'Sheesham'], summary: 'Luxury boutique lounge blending heritage Bundelkhand motifs with crisp contemporary hotel comfort.', scope: ['Hospitality Concept', 'FF&E Procurement', 'On-Site Supervision'] },
  { id: 'pr9', title: 'Serenity Modular Kitchen', category: 'Residential', location: 'Civil Lines, Jhansi', areaSqFt: '650 sq.ft', year: '2026', budget: '₹14 Lakh', duration: '2 Months', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80', palette: ['Matte Taupe', 'Quartzite', 'Champagne Steel'], summary: 'Chef-grade island kitchen engineered with concealed pantries, quartz waterfall edges, and effortless workflow.', scope: ['Kitchen Ergonomics', 'Appliance Integration', 'Lighting'] },
  { id: 'pr10', title: 'The Glasshouse Villa', category: 'Villa', location: 'BHEL Enclave, Jhansi', areaSqFt: '4,800 sq.ft', year: '2024', budget: '₹72 Lakh', duration: '9 Months', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80', palette: ['Architectural Concrete', 'Cedar', 'Glass'], summary: 'Contemporary glass-and-timber sanctuary designed to capture golden afternoon light across every living bay.', scope: ['Architectural Shell', 'Interior Turnkey', 'Poolside Deck'] },
];

export const PROCESS_STEPS = [
  { num: '01', title: 'Discovery & Brief', desc: 'Site visit, lifestyle audit, functional mapping, and realistic budget alignment.' },
  { num: '02', title: 'Concept & Moodboards', desc: 'Material palettes, reference language, spatial zoning, and 2D layout iterations.' },
  { num: '03', title: '3D Visualization', desc: 'Photorealistic renders of every room so you experience light and textures before execution.' },
  { num: '04', title: 'Detail & Execution', desc: 'Working drawings, vetted artisans, weekly site reports, and strict quality supervision.' },
  { num: '05', title: 'Styling & Handover', desc: 'Final furniture placement, textiles, art curation, and move-in ready deep clean.' },
];

export const TEAM = [
  { name: 'Ar. Riya Deshmukh', role: 'Principal Architect & Founder', exp: '11 Years', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80' },
  { name: 'Karan Malhotra', role: 'Senior Interior Director', exp: '9 Years', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80' },
  { name: 'Sanya Kapoor', role: 'Lighting & FF&E Stylist', exp: '6 Years', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80' },
];
