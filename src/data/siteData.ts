export type ServiceId = 'domestic' | 'tenancy' | 'builder' | 'commercial';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  subtitle: string;
  audience: string;
  summary: string;
  longDescription: string;
  startingPrice: number;
  hourlyRate: number;
  baseHours: number;
  unitLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  includes: string[];
}

export interface RoomScope {
  id: 'kitchen' | 'bathroom' | 'living' | 'workspace';
  label: string;
  standardTitle: string;
  checklist: string[];
}

export interface AddOnOption {
  id: string;
  label: string;
  price: number;
  hours: number;
}

export interface BoroughGroup {
  id: string;
  region: string;
  postcodes: string;
  areas: string[];
  dispatchNote: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  outcome: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: { question: string; answer: string }[];
}

export const BUSINESS_CONTACT = {
  companyName: 'Overcomer Logistics Ltd',
  shortBrand: 'Overcomer Logistics Ltd',
  phoneDisplay: '+44 7735 379338',
  phoneHref: 'tel:+447735379338',
  whatsappHref: 'https://wa.me/447735379338',
  email: 'info@overcomerlogisticsltd.com',
  secondaryEmail: 'sylvesteremakumen@gmail.com',
  address: 'SE9 4TD, London, UK',
  hoursShort: 'Mon–Fri 7:30am–10pm, Sat 7:30am–6pm, Sun 9am–12pm',
  hours: [
    { days: 'Monday – Friday', time: '7:30am – 10:00pm' },
    { days: 'Saturday', time: '7:30am – 6:00pm' },
    { days: 'Sunday', time: '9:00am – 12:00pm' },
  ],
};

export const HERO_IMAGE = {
  src: '/src/assets/images/ref_hero_cleaner_1797269111650.jpg',
  alt: 'A vetted Overcomer Logistics Ltd cleaner in teal uniform and yellow gloves, ready for the day’s work',
};

export const ABOUT_IMAGES = {
  team: {
    src: '/src/assets/images/ref_about_team_1797269114562.jpg',
    alt: 'Professional Team — Four uniformed Overcomer Logistics cleaners equipped for London homes and offices',
  },
  detail: {
    src: '/src/assets/images/about_attention_detail_1797267616461.jpg',
    alt: 'Attention To Detail — Gleaming glass, chrome fixtures, and stone surfaces cleaned to specification',
  },
  eco: {
    src: '/src/assets/images/eco_standards_craft_1797266458973.jpg',
    alt: 'Eco-Friendly Cleaning Supplies — Biodegradable solutions and natural cloths',
  },
};

export const WHY_OVERCOMER_PILLARS = [
  {
    index: '01.',
    title: 'Professional Cleaning Solutions',
    description:
      'Our skilled cleaning team provides domestic, commercial and specialised cleaning services to ensure every corner of your property receives the care it deserves.',
  },
  {
    index: '02.',
    title: 'Eco-Friendly Practices',
    description:
      'We use safe and responsible cleaning approaches designed to protect your health, your property and the environment.',
  },
  {
    index: '03.',
    title: 'Tailored Cleaning Services',
    description:
      'Every property is different. We provide flexible cleaning solutions designed around your specific needs.',
  },
  {
    index: '04.',
    title: 'Satisfaction Guarantee',
    description:
      'Your satisfaction is our guarantee. We are committed to delivering excellent service and outstanding cleaning results.',
  },
];

export const OUR_VALUES = [
  {
    index: '01.',
    title: 'Quality',
    description: 'We maintain high standards in every cleaning service.',
  },
  {
    index: '02.',
    title: 'Reliability',
    description: 'We deliver dependable services you can count on.',
  },
  {
    index: '03.',
    title: 'Professionalism',
    description: 'We treat every property with respect and care.',
  },
  {
    index: '04.',
    title: 'Customer Satisfaction',
    description: 'Your happiness with our service is our priority.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'domestic',
    index: '01',
    title: 'Domestic Cleaning',
    subtitle: 'Domestic Cleaning Excellence',
    audience: 'Homes, Flats & Family Residences',
    summary:
      'Regular weekly or fortnightly cleaning, or a one-off deep clean of your home. Same cleaner each visit, vetted and insured.',
    longDescription:
      'A clean home creates comfort, peace and a healthier environment. Our domestic cleaning service helps you maintain a spotless and welcoming home without the stress of doing everything yourself. From regular weekly cleaning to one-off deep cleaning, our professional team handles every area of your home with care and attention.',
    startingPrice: 48,
    hourlyRate: 19,
    baseHours: 3,
    unitLabel: 'from £16/hr',
    image: '/src/assets/images/ref_service_domestic_1797269112595.jpg',
    imageAlt: 'Domestic Cleaning by Overcomer Logistics',
    highlights: [
      'Weekly, fortnightly or one-off',
      'Same cleaner every visit',
      'All materials supplied',
    ],
    includes: [
      'Dusting and wiping surfaces',
      'Vacuuming floors',
      'Mopping floors',
      'Kitchen cleaning',
      'Bathroom cleaning',
      'Emptying bins',
      'General home cleaning',
    ],
  },
  {
    id: 'tenancy',
    index: '02',
    title: 'End of Tenancy Cleaning',
    subtitle: 'Inventory-Ready Property Handover',
    audience: 'Tenants, Landlords & Agents',
    summary:
      'A fixed price by property size — no hourly surprises. Tailored to what your inventory check or landlord actually requires.',
    longDescription:
      'Moving out can be stressful. Our end-of-tenancy cleaning service helps tenants, landlords and property managers prepare properties to a high standard. We provide detailed cleaning designed to meet property handover expectations and leave spaces fresh, clean and ready for the next occupant.',
    startingPrice: 140,
    hourlyRate: 24,
    baseHours: 5,
    unitLabel: 'from £140',
    image: '/src/assets/images/ref_service_tenancy_1797269112602.jpg',
    imageAlt: 'End of Tenancy Cleaning by Overcomer Logistics',
    highlights: [
      'Studio flat £140',
      '4-bedroom flat £450',
      'Inventory-check ready',
    ],
    includes: [
      'Full property deep cleaning',
      'Kitchen cleaning & degreasing',
      'Bathroom sanitisation & descaling',
      'Oven cleaning',
      'Appliance cleaning',
      'Floor cleaning',
      'Dust removal & final property preparation',
    ],
  },
  {
    id: 'builder',
    index: '03',
    title: 'Builder / Sparkle Cleaning',
    subtitle: 'Post-Construction & Renovation Finishing',
    audience: 'Contractors, Refurbishments & New Builds',
    summary:
      'The finishing clean after construction, renovation or decoration — dust, residue, labels and paint splatter removed properly.',
    longDescription:
      'After builders finish on site, fine plaster dust and adhesive residue settle across every ledge, window frame, and floor. Our site-safe, fully insured sparkle crew restores newly built or refurbished properties for immediate client walk-throughs and snag-free handovers.',
    startingPrice: 200,
    hourlyRate: 25,
    baseHours: 6,
    unitLabel: 'from £200/day',
    image: '/src/assets/images/ref_service_builder_1797269113030.jpg',
    imageAlt: 'Builder / Sparkle Cleaning by Overcomer Logistics',
    highlights: [
      '£20–£30 per hour',
      '£200 daily rate',
      'Site-safe, fully insured',
    ],
    includes: [
      'Fine plaster and masonry dust removal',
      'Paint splatter, silicone, and label removal',
      'Window sills, frames, and internal glass polish',
      'Joinery, skirtings, and socket detailing',
      'Floor deep clean and final sparkle sign-off',
    ],
  },
  {
    id: 'commercial',
    index: '04',
    title: 'Commercial & Office Cleaning',
    subtitle: 'Workplaces, Retail & Industrial Maintenance',
    audience: 'Offices, Retail & Industrial Spaces',
    summary:
      'Offices, retail units, workplaces and industrial spaces on a schedule that fits your operating hours.',
    longDescription:
      'A clean workplace supports staff focus and welcomes visitors cleanly. Our vetted commercial crew works early mornings, evenings, or weekends on contract or ad hoc rotas tailored around your business hours.',
    startingPrice: 95,
    hourlyRate: 18,
    baseHours: 3.5,
    unitLabel: 'from £18/hr',
    image: '/src/assets/images/ref_service_office_1797269113260.jpg',
    imageAlt: 'Commercial & Office Cleaning by Overcomer Logistics',
    highlights: [
      'Out-of-hours slots',
      'Consistent crew',
      'Contract or ad hoc',
    ],
    includes: [
      'Desk, workstation, and meeting room sanitisation',
      'Glass partition and reception upkeep',
      'Staff kitchens and breakout station cleaning',
      'Washroom sanitisation and restocking',
      'Floor vacuuming, mopping, and waste sorting',
    ],
  },
];

export const TENANCY_SIZE_PRICING = [
  { propertyType: 'Studio Flat', priceRange: '£140 to £180' },
  { propertyType: '1 Bedroom Flat', priceRange: '£160 to £220' },
  { propertyType: '2 Bedroom Flat', priceRange: '£200 to £300' },
  { propertyType: '3 Bedroom Flat', priceRange: '£300 to £350' },
  { propertyType: '4 Bedroom Flat', priceRange: '£350 to £450' },
];

export const PROMISE_BADGES = [
  { label: 'Fully insured', detail: 'Public liability cover on every job' },
  { label: 'Vetted team', detail: 'Background-checked, uniformed cleaners' },
  { label: 'On time, on rota', detail: 'Flexible slots including evenings and weekends' },
  { label: 'Fixed prices', detail: 'You approve the quote before we start' },
];

export const WHY_CHOOSE_US = [
  {
    index: '01.',
    title: 'Professional Team',
    detail: 'Our experienced cleaners are committed to delivering reliable and consistent results.',
  },
  {
    index: '02.',
    title: 'Attention To Detail',
    detail: 'We focus on every area of your property to ensure nothing is overlooked.',
  },
  {
    index: '03.',
    title: 'Flexible Scheduling',
    detail: 'We provide cleaning services designed around your schedule and requirements.',
  },
  {
    index: '04.',
    title: 'Affordable Pricing',
    detail: 'Quality cleaning solutions at competitive prices.',
  },
  {
    index: '05.',
    title: 'Reliable Service',
    detail: 'You can depend on us for professional cleaning you can trust.',
  },
  {
    index: '06.',
    title: 'Quality Guaranteed',
    detail: 'Your satisfaction is our priority.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Request A Quote',
    description: 'Tell us about your property and cleaning requirements.',
  },
  {
    step: '02',
    title: 'Choose Your Service',
    description: 'Select the cleaning solution that best fits your needs.',
  },
  {
    step: '03',
    title: 'Professional Cleaning',
    description: 'Our team arrives and delivers a high-quality cleaning service.',
  },
  {
    step: '04',
    title: 'Enjoy Your Clean Space',
    description: 'Relax and enjoy a fresh, clean and comfortable environment.',
  },
];

export const ROOM_SCOPES: RoomScope[] = [
  {
    id: 'kitchen',
    label: 'Kitchen & Appliances',
    standardTitle: 'Food-safe degreasing & stainless finishing',
    checklist: [
      'Worktops, splashbacks, and stone islands neutral-pH sanitised',
      'Hob burners, extractor filters, and oven cavity degreased',
      'Sink basin, tapware, and limescale rings descaled',
      'Cupboard fronts, interiors (handover), and appliance seals wiped',
      'Hard floors vacuumed and damp-mopped with low-residue polish',
    ],
  },
  {
    id: 'bathroom',
    label: 'Bathrooms & En-Suites',
    standardTitle: 'Descaled glass, ceramic & chrome',
    checklist: [
      'Shower screens and mirrors polished streak-free',
      'Tiles, grout lines, and silicone trims scrubbed with non-acidic agents',
      'Toilets, cisterns, and vanity units disinfected',
      'Chrome and brushed-brass fixtures buffed dry',
      'Extractor vents dusted and heated towel rails wiped clean',
    ],
  },
  {
    id: 'living',
    label: 'Living Areas & Bedrooms',
    standardTitle: 'Dust-free joinery, glazing & soft floors',
    checklist: [
      'Skirting boards, window sills, and door architraves detailed',
      'Wardrobe interiors, shelving, and drawer runners wiped (handover)',
      'Light switches, sockets, and radiator panels dusted',
      'Carpets edge-vacuumed and hardwood floors microfibre-treated',
      'Internal window panes and frames cleaned without harsh ammonia',
    ],
  },
  {
    id: 'workspace',
    label: 'Commercial Workspaces',
    standardTitle: 'Low-disruption hygiene for London teams',
    checklist: [
      'Workstations, monitor bases, and meeting tables sanitised',
      'Full-height glass partitions buffed free of fingerprints',
      'Breakout kitchens, coffee stations, and shared fridges maintained',
      'Washroom consumables replenished and touchpoints disinfected',
      'Recycling and general waste segregated to building bin stores',
    ],
  },
];

export const PROPERTY_SIZES = [
  { id: 'studio-1', label: 'Studio / 1 Bed', multiplier: 1.0, extraHours: 0, tenancyPrice: 160 },
  { id: '2-bed', label: '2 Bed Flat / Small Office', multiplier: 1.35, extraHours: 1.5, tenancyPrice: 240 },
  { id: '3-bed', label: '3 Bed House / Medium Office', multiplier: 1.75, extraHours: 2.5, tenancyPrice: 325 },
  { id: '4-plus', label: '4-Bedroom / Multi-Floor Suite', multiplier: 2.25, extraHours: 4, tenancyPrice: 410 },
] as const;

export const FREQUENCIES = [
  { id: 'one-off', label: 'One-off clean', discount: 1.0, note: 'Standard single booking rate' },
  { id: 'fortnightly', label: 'Fortnightly (5% off)', discount: 0.95, note: '5% off with the same cleaner every two weeks' },
  { id: 'weekly', label: 'Weekly (10% off)', discount: 0.9, note: '10% off weekly schedule with the same cleaner' },
] as const;

export const ADD_ON_OPTIONS: AddOnOption[] = [
  { id: 'oven', label: 'Deep Oven Interior', price: 45, hours: 1.2 },
  { id: 'fridge', label: 'Fridge / Freezer Defrost & Clean', price: 28, hours: 0.7 },
  { id: 'windows', label: 'Interior Window Detailing', price: 35, hours: 1.0 },
  { id: 'carpet', label: 'Hot-Water Carpet Extraction', price: 65, hours: 1.5 },
];

export const BOROUGH_GROUPS: BoroughGroup[] = [
  {
    id: 'se',
    region: 'South East London (Base)',
    postcodes: 'SE9 · SE3 · SE10 · SE12 · SE13 · SE18',
    areas: ['Eltham', 'Blackheath', 'Greenwich', 'Lee', 'Lewisham', 'Woolwich', 'Chislehurst'],
    dispatchNote: 'Rapid local dispatch from SE9 4TD within 30 minutes',
  },
  {
    id: 'central',
    region: 'Central & City of London',
    postcodes: 'EC1–EC4 · WC1–WC2 · SE1 · W1',
    areas: ['London Bridge', 'Southwark', 'Bank', 'Clerkenwell', 'Soho', 'Marylebone', 'Westminster'],
    dispatchNote: 'Early morning (7:30 AM) and evening commercial rounds',
  },
  {
    id: 'east',
    region: 'Canary Wharf & Docklands',
    postcodes: 'E14 · E16 · E1 · E3',
    areas: ['Canary Wharf', 'Isle of Dogs', 'Royal Docks', 'Stratford', 'Shoreditch', 'Wapping'],
    dispatchNote: 'High-rise apartment handovers & corporate office care',
  },
  {
    id: 'sw-north',
    region: 'South West & North London',
    postcodes: 'SW1–SW18 · N1 · NW1 · NW3',
    areas: ['Clapham', 'Wandsworth', 'Battersea', 'Chelsea', 'Islington', 'Camden', 'Hampstead'],
    dispatchNote: 'Full team coverage 7 days a week for deep & builder cleans',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Booked an end-of-tenancy clean with two days' notice. The deposit came back in full — the place looked better than when we moved in.",
    author: 'Tenant, SE9',
    role: 'End of tenancy',
    outcome: '5.0 · Deposit returned in full',
  },
  {
    quote:
      "We use Overcomer on every refurb handover. Same crew, same checklist, always finished before the snag list. They've never missed a date.",
    author: 'Property developer, South London',
    role: 'Builder cleans',
    outcome: '5.0 · Refurbishment handover partner',
  },
  {
    quote:
      'Office cleaned twice a week outside our working hours. Reliable, discreet and the price has never moved without a conversation first.',
    author: 'Operations manager',
    role: 'Commercial',
    outcome: '5.0 · Recurring twice-weekly rota',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'booking',
    title: 'Booking & Availability',
    items: [
      {
        question: 'How quickly can you start?',
        answer:
          'Domestic and end-of-tenancy cleans can often be booked within 48 hours. Builder and commercial work is scheduled around your project timeline — tell us your deadline and we will confirm a date with the quote.',
      },
      {
        question: 'Do I need to be home during the clean?',
        answer:
          'No. Many clients leave a key with a concierge or use a key safe. For end-of-tenancy and builder cleans we will agree access arrangements with you or your agent in advance.',
      },
      {
        question: 'Which areas do you cover?',
        answer:
          'We are based in SE9 4TD and cover London and the surrounding boroughs. Send your postcode through the enquiry form and we will confirm coverage straight away.',
      },
    ],
  },
  {
    id: 'prices',
    title: 'Prices & Payment',
    items: [
      {
        question: 'How much does cleaning cost?',
        answer:
          'Our cleaning prices depend on the size of the property, type of service required and level of cleaning needed. We provide clear pricing before every job.',
      },
      {
        question: 'What cleaning services do you offer?',
        answer:
          'Domestic cleaning, end-of-tenancy cleaning, builder sparkle cleaning and commercial cleaning.',
      },
      {
        question: 'Do you provide cleaning supplies?',
        answer:
          'Cleaning arrangements can be discussed based on your specific service requirements.',
      },
      {
        question: 'How do I book a cleaning service?',
        answer:
          'You can contact Overcomer Logistics Ltd through phone, WhatsApp or our online enquiry form.',
      },
      {
        question: 'Do you offer regular cleaning appointments?',
        answer:
          'Yes. We offer flexible cleaning options including weekly, fortnightly and one-off cleaning services.',
      },
    ],
  },
  {
    id: 'clean',
    title: 'The Clean Itself',
    items: [
      {
        question: 'How long does cleaning take?',
        answer:
          'The cleaning time depends on the property size, condition and type of cleaning service selected.',
      },
      {
        question: 'Do I need to be home during cleaning?',
        answer:
          'No. Access arrangements can be discussed before your appointment.',
      },
      {
        question: 'Do you clean offices and commercial properties?',
        answer:
          'Yes. We provide professional cleaning solutions for offices, businesses and commercial environments.',
      },
    ],
  },
];

export const FAQ_ITEMS = [
  FAQ_CATEGORIES[1].items[0],
  FAQ_CATEGORIES[1].items[1],
  FAQ_CATEGORIES[1].items[2],
  FAQ_CATEGORIES[1].items[3],
  FAQ_CATEGORIES[2].items[2],
];
