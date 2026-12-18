// ============================================================================
// BRIGHT MOBILE ACADEMY — EASY-TO-EDIT CONTACT, LOCATION & COURSE CONSTANTS
// Update the values below to instantly change phone numbers, WhatsApp links,
// address details, Google Maps embed URL, or course copy across the site.
// ============================================================================

export const ACADEMY_CONFIG = {
  brandName: 'BRIGHT MOBILE ACADEMY',
  shortTagline: 'Practical Mobile Repair & Business Institute',
  headline: '15 Days Practical Mobile Business Training',
  subheadline: 'Mobile Repair | Mobile Business Scrap & E-Waste Training',
  earningRange: '₹1,000 – ₹5,000',
  earningNote:
    'Estimated daily earning potential after completing practical training and setting up your mobile service & trading counter. Actual income varies by location, service volume, and effort.',

  // Contact & WhatsApp (use digits only with country code for whatsappNumber)
  whatsappNumber: '919585817729',
  displayPhone: '+91 95858 17729',
  telHref: 'tel:+919585817729',

  // Operating Hours
  timings: {
    days: 'All Days (Monday – Sunday)',
    hours: '10:00 AM – 9:00 PM',
    short: 'All Days: 10:00 AM to 9:00 PM',
    batchNote: 'Flexible morning, afternoon & evening practical slots available',
  },

  // Location & Map Embed
  location: {
    area: 'Manali, Chennai',
    cityState: 'Chennai, Tamil Nadu',
    fullAddress: 'Main Road, Near Manali Market, Manali, Chennai, Tamil Nadu – 600068',
    landmark: 'Easily accessible from Manali Bus Stand & North Chennai routes',
    // Replace with your exact Google Maps embed URL or Keep Manali, Chennai default
    mapEmbedUrl:
      'https://www.google.com/maps?q=Manali,+Chennai,+Tamil+Nadu+600068&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Manali+Chennai+Tamil+Nadu+600068',
  },

  // Easy-to-swap local images (stored in /public/images/)
  images: {
    logo: './images/bma-logo.png',
    heroLab: './images/hero-lab.jpg',
    academyWorkbench: './images/roadmap-academy.jpg',
    partsStock: './images/module-6-parts.jpg',
    diagnosticsBench: './images/module-1-basic.jpg',
    ceoPortrait: './images/ceo-founder.jpg',
  },

  // About Us & CEO / Founder Profile (Edit Name, Bio & Message Here)
  about: {
    badge: 'About Bright Mobile Academy',
    heading: 'Practical Mobile Repair & Business Training Built for Real Shop Owners',
    story:
      'Bright Mobile Academy in Manali, Chennai was created with one clear purpose: to turn complete beginners into confident, independent mobile technicians and business owners in just 15 days. Instead of months of textbook theory, every student trains hands-on with live smartphones, real fault diagnostics, wholesale spare parts suppliers, and mobile scrap & e-waste trading workflows.',
    mission:
      'From your very first tool on Day 1 to launching your own counter and scaling daily income potential, our academy stands beside you with honest supplier knowledge, practical business systems, and lifetime mentor support.',
    highlights: [
      { value: '15 Days', label: '100% Practical Training' },
      { value: '6 Modules', label: 'Repair, Scrap & Wholesale' },
      { value: 'Lifetime', label: 'Shop & Technical Support' },
    ],
  },

  ceo: {
    name: 'Peter',
    role: 'Founder, CEO & Lead Trainer',
    experience: 'Personally Trains Every Student Hands-On',
    image: './images/ceo-founder.jpg',
    imageAlt: 'Peter — Founder, CEO and Lead Practical Trainer at Bright Mobile Academy',
    quote:
      '“I personally train every student hands-on from Day 1 — until they gain real repair confidence and launch their own profitable mobile shop.”',
    focusPoints: [
      'Direct one-on-one practical bench mentoring in Manali, Chennai',
      'Real-world wholesale parts & mobile scrap trading insights',
      'Step-by-step guidance from learning skills to starting your own shop',
    ],
  },
};

/**
 * Generates a pre-filled WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encoded}`;
}

export const VALUE_PILLARS = [
  {
    id: 'practical',
    title: '100% Practical Training',
    description:
      'Zero dry theory lectures. Train directly on live smartphones, real fault boards, precision tools, and repair workflows from Day 1.',
    metric: '15 Days',
    metricLabel: 'Hands-On Lab',
    icon: 'Wrench',
  },
  {
    id: 'shop-guidance',
    title: 'Full Guidance Until Starting Your Own Shop',
    description:
      'Step-by-step mentoring from workbench setup and tool selection to counter layout, pricing sheets, and your first paying customers.',
    metric: 'End-to-End',
    metricLabel: 'Launch Support',
    icon: 'Store',
  },
  {
    id: 'lifetime-support',
    title: 'Business Setup Support & Lifetime Support',
    description:
      'Stay connected with academy mentors even after graduation for tricky board faults, supplier updates, and shop expansion advice.',
    metric: 'Lifetime',
    metricLabel: 'Mentor Access',
    icon: 'ShieldCheck',
  },
  {
    id: 'output-ready',
    title: 'Output Ready Training',
    description:
      'Graduate confident to diagnose, repair, buy/sell mobile scrap, and source wholesale parts immediately upon finishing the 15-day batch.',
    metric: 'Day 16',
    metricLabel: 'Field Ready',
    icon: 'Zap',
  },
];

export const COURSE_MODULES = [
  {
    id: 'mobile-basic',
    number: '01',
    title: 'Mobile Basic',
    category: 'Foundation',
    icon: 'Cpu',
    image: './images/module-1-basic.jpg',
    imageAlt: 'Opened smartphone on blue anti-static ESD mat with multimeter probes and precision repair tools',
    summary:
      'Foundational smartphone components, opening/disassembly safely, multimeter basics, and core diagnostics.',
    highlights: [
      'Safe opening & reassembly across Android & iPhone',
      'Multimeter readings, continuity & voltage checks',
      'Core component identification & ESD safety',
    ],
  },
  {
    id: 'display-touch',
    number: '02',
    title: 'Display & Touch Replacement',
    category: 'High-Demand Skill',
    icon: 'Smartphone',
    image: './images/module-2-display.jpg',
    imageAlt: 'Cracked and malfunctioning smartphone display ready for combo and touch replacement',
    summary:
      'Combo/display swapping, touch calibration, adhesive/frame finishing, and quality checks.',
    highlights: [
      'LCD, OLED & AMOLED combo replacement workflow',
      'Precision frame cleaning, bonding & light-leak checks',
      'Touch calibration & pre-delivery QC checklist',
    ],
  },
  {
    id: 'hardware-software',
    number: '03',
    title: 'Hardware & Software Troubleshooting',
    category: 'Diagnostics',
    icon: 'CircuitBoard',
    image: './images/module-3-hardware.jpg',
    imageAlt: 'Close-up of precision PCB soldering joint and surface-mount circuit components',
    summary:
      'Charging, power, audio, network/IC faults, flashing, unlocking workflows, and fault-finding logic.',
    highlights: [
      'Charging, dead-phone, audio & network fault tracing',
      'Firmware flashing, OS recovery & unlocking basics',
      'Systematic step-by-step troubleshooting logic',
    ],
  },
  {
    id: 'mobile-shop-setup',
    number: '04',
    title: 'How to Run a Mobile Shop (Business Setup)',
    category: 'Entrepreneurship',
    icon: 'Store',
    image: './images/module-4-shop.jpg',
    imageAlt: 'Mobile shop business setup planning with pricing charts, inventory workflow, and device management',
    summary:
      'Counter layout, billing/inventory basics, customer trust, service pricing, and launching a local shop.',
    highlights: [
      'Low-investment counter layout & essential tool kit',
      'Service rate card, job-sheet & billing discipline',
      'Building repeat local customers & daily cashflow',
    ],
  },
  {
    id: 'scrap-ewaste',
    number: '05',
    title: 'Mobile Scrap & E-Waste Business (Buying & Selling)',
    category: 'High-Margin Trade',
    icon: 'Recycle',
    image: './images/module-5-scrap.webp',
    imageAlt: 'Close-up of gold-plated circuit board contacts for mobile scrap and e-waste grading',
    summary:
      'Identifying valuable boards, displays, batteries, and e-waste grading, buying smartly, and selling channels.',
    highlights: [
      'Grading dead motherboards, displays & batteries accurately',
      'Smart buying valuation so you protect profit margins',
      'Trusted buyers, scrap channels & bulk lot flipping',
    ],
  },
  {
    id: 'parts-accessories',
    number: '06',
    title: 'Parts Sourcing & Accessories Business (Low Price & Best Supplier)',
    category: 'Wholesale Mastery',
    icon: 'PackageSearch',
    image: './images/module-6-parts.jpg',
    imageAlt: 'Organized wholesale mobile spare parts trays with replacement screens, batteries, charging ports, and fast chargers',
    summary:
      'Finding reliable wholesale suppliers, comparing margins, fast-moving accessories selection, and stock management.',
    highlights: [
      'Direct wholesale sourcing at competitive dealer prices',
      'Fast-moving chargers, tempered glass & cables mix',
      'Smart inventory rotation with minimal dead stock',
    ],
  },
];

export const INQUIRY_TRACK_OPTIONS = [
  'Complete 15-Day Mobile Business Program (All 6 Modules)',
  ...COURSE_MODULES.map((m) => `Module ${m.number}: ${m.title}`),
];

export const BUSINESS_ROADMAP = [
  {
    step: '01',
    phase: 'Days 1 – 15',
    title: '15-Day Hands-On Practical Training',
    description:
      'Master safe disassembly, display replacement, hardware/software fault finding, and real-world repair speed directly at the Manali practical lab.',
    deliverable: 'Output-ready technical confidence',
    icon: 'Wrench',
    image: './images/hero-lab.jpg',
    imageAlt: 'Hands-on smartphone motherboard practical training at workbench',
  },
  {
    step: '02',
    phase: 'Sourcing & Valuation',
    title: 'Parts & Scrap Sourcing Mastery',
    description:
      'Learn how to buy spare parts & fast-moving accessories at wholesale prices and grade/trade mobile scrap & e-waste for strong extra margins.',
    deliverable: 'Verified supplier & scrap grading playbook',
    icon: 'PackageSearch',
    image: './images/module-6-parts.jpg',
    imageAlt: 'Wholesale spare parts and mobile accessories stock trays',
  },
  {
    step: '03',
    phase: 'Launch Phase',
    title: 'Set Up Your Own Shop / Counter',
    description:
      'Get full hands-on guidance for selecting your shop spot, tools checklist, counter setup, service pricing, and job-sheet workflow.',
    deliverable: 'Ready-to-earn mobile service & sales counter',
    icon: 'Store',
    image: './images/module-4-shop.jpg',
    imageAlt: 'Planning a local mobile shop counter and service pricing',
  },
  {
    step: '04',
    phase: 'Ongoing Growth',
    title: 'Lifetime Guidance & Business Scaling',
    description:
      'Receive continuous mentor backing for complex repairs, new phone models, supplier trends, and scaling daily income potential steadily.',
    deliverable: 'Lifetime academy mentor support',
    icon: 'TrendingUp',
    image: './images/roadmap-academy.jpg',
    imageAlt: 'Dedicated electronics repair lab workbench for ongoing technical mastery',
  },
];

export const FAQ_ITEMS = [
  {
    question:
      'What is taught in the 15 Days Practical Mobile Business Training at Bright Mobile Academy?',
    answer:
      'The 15-day course covers 6 practical modules: Mobile Basic & Diagnostics, Display & Touch Replacement, Hardware & Software Troubleshooting, How to Run a Mobile Shop, Mobile Scrap & E-Waste Buying & Selling, and Wholesale Parts & Accessories Sourcing.',
  },
  {
    question:
      'Where is Bright Mobile Academy located and what are the timings?',
    answer:
      'Bright Mobile Academy is located at Main Road, Near Manali Market, Manali, Chennai, Tamil Nadu 600068. We are open all 7 days (Monday to Sunday) from 10:00 AM to 9:00 PM with flexible morning, afternoon, and evening practical slots.',
  },
  {
    question:
      'Can complete beginners join Bright Mobile Academy and start their own mobile shop?',
    answer:
      'Yes. Founder and Lead Trainer Peter personally trains every student hands-on from Day 1 with live smartphones and real fault boards, and provides complete shop setup guidance plus lifetime technical mentor support.',
  },
  {
    question:
      'How can I book a seat or check course fees at Bright Mobile Academy?',
    answer:
      'You can call or WhatsApp Bright Mobile Academy directly at +91 95858 17729 or walk into our Manali, Chennai practical lab for a free syllabus briefing and batch booking.',
  },
];
