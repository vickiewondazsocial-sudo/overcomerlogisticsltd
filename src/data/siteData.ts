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
  address: '71-75 Shelton Street, London, England, WC2H 9JQ',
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
    region: 'South East London',
    postcodes: 'SE9 · SE3 · SE10 · SE12 · SE13 · SE18',
    areas: ['Eltham', 'Blackheath', 'Greenwich', 'Lee', 'Lewisham', 'Woolwich', 'Chislehurst'],
    dispatchNote: 'Rapid mobile team dispatch across South East London within 30 minutes',
  },
  {
    id: 'central',
    region: 'Central & City of London (Registered Office)',
    postcodes: 'WC2H 9JQ · EC1–EC4 · WC1–WC2 · SE1 · W1',
    areas: ['Covent Garden', 'London Bridge', 'Southwark', 'Bank', 'Clerkenwell', 'Soho', 'Marylebone', 'Westminster'],
    dispatchNote: 'Registered office at 71-75 Shelton Street, WC2H 9JQ — rapid central dispatch',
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
          'We are based at 71-75 Shelton Street, London, England, WC2H 9JQ and cover London and the surrounding boroughs. Send your postcode through the enquiry form and we will confirm coverage straight away.',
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

export interface LegalSection {
  index: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  hasPrivacyLink?: boolean;
}

export const TERMS_SECTIONS: LegalSection[] = [
  {
    index: '01',
    title: 'Services',
    paragraphs: [
      'Overcomer Logistics Ltd provides domestic, end of tenancy, builder/sparkle and commercial cleaning. We confirm exactly what is included when you book.',
    ],
  },
  {
    index: '02',
    title: 'Prices',
    paragraphs: [
      'Website prices are guides. We give you a clear price or estimate before work starts, and we never add charges without your agreement.',
    ],
  },
  {
    index: '03',
    title: 'Booking',
    paragraphs: [
      'Book by phone, WhatsApp or our online form. Your booking is confirmed once we agree the date, time, service and price with you in writing. Please give accurate details about the property.',
    ],
  },
  {
    index: '04',
    title: 'Payment',
    paragraphs: [
      'Payment is due on completion by bank transfer, card or cash. We may ask for a deposit on larger jobs.',
    ],
  },
  {
    index: '05',
    title: 'Cancelling or changing',
    paragraphs: [
      "Give us at least 24 hours' notice and there is no charge. After that, or if we cannot access the property, we may charge 50% of the booked price. If you booked online or by phone, you may have a 14-day legal right to cancel; if you ask us to start within that period, you pay for work already done. If we cancel, we will offer a new date or refund any deposit.",
    ],
  },
  {
    index: '06',
    title: 'Access and preparation',
    paragraphs: [
      'Make sure we can enter at the agreed time with water and electricity on, and put away valuables, cash and fragile items. For end of tenancy cleans, the property should be empty of your belongings.',
    ],
  },
  {
    index: '07',
    title: 'Supplies',
    paragraphs: [
      'We bring all products and equipment, included in the price.',
    ],
  },
  {
    index: '08',
    title: 'Not included',
    paragraphs: [
      'Unless agreed in advance, we do not move heavy furniture, clean outside windows or areas above reachable height, remove rubbish, or treat damaged surfaces. Some stains cannot be fully removed, though we will do our best.',
    ],
  },
  {
    index: '09',
    title: 'End of tenancy',
    paragraphs: [
      "We clean to a high standard, but cannot guarantee your deposit will be returned, as that is your landlord's or agent's decision. If they raise a problem with our work, tell us within 48 hours with photos or their list, and we will re-clean those areas free of charge.",
    ],
  },
  {
    index: '10',
    title: 'Builder/sparkle cleaning',
    paragraphs: [
      'Building and dust-heavy work must be finished before we start. Tell us about any site hazards. If a site is unsafe, we may refuse to start or leave, and charge for time lost.',
    ],
  },
  {
    index: '11',
    title: 'Our standard and complaints',
    paragraphs: [
      'We work with reasonable care and skill. If you are unhappy, tell us within 48 hours, with photos if possible, and we will re-clean. If we cannot put it right, we will agree a fair reduction or refund. Your legal rights are unaffected.',
    ],
  },
  {
    index: '12',
    title: 'Damage and loss',
    paragraphs: [
      'Report any damage as soon as possible with photos, and we will handle genuine claims fairly. We are not responsible for existing faults, normal wear and tear, or cash and valuables left unsecured.',
    ],
  },
  {
    index: '13',
    title: 'Liability',
    paragraphs: [
      'Nothing here limits our liability for death or personal injury caused by our negligence, for fraud, or for anything the law does not allow us to limit. We are not responsible for delays outside our control, such as severe weather, illness or travel disruption.',
    ],
  },
  {
    index: '14',
    title: 'Respect and safety',
    paragraphs: [
      'Please treat our team with respect and keep pets safely away while we clean. We may stop a job and charge for time worked if our staff face abuse, threats or unsafe conditions.',
    ],
  },
  {
    index: '15',
    title: 'Your information',
    paragraphs: [
      'We use your details only to quote, book and carry out your cleaning, and never sell them.',
    ],
    hasPrivacyLink: true,
  },
  {
    index: '16',
    title: 'Changes and law',
    paragraphs: [
      'We may update these terms; the version in place when you book applies. These terms are governed by the law of England and Wales.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    index: '01',
    title: 'Who we are',
    paragraphs: [
      'Overcomer Logistics Ltd ("we") provides domestic, end of tenancy, builder/sparkle and commercial cleaning. We are the data controller of your personal information.',
    ],
  },
  {
    index: '02',
    title: 'What we collect',
    paragraphs: [
      'Our services are for adults, and we do not knowingly collect children’s data.',
    ],
    bullets: [
      'From you: your name, phone number, email, property address and details (size, condition, access, pets, special requests), your service request and messages, and payment details when you pay us. We do not store full card details.',
      'Automatically, from our website: IP address, browser and device type, pages visited, and cookie data.',
      'From third parties: letting agents, landlords or property managers who ask us to clean on their behalf may give us your details.',
    ],
  },
  {
    index: '03',
    title: 'How and why we use it',
    paragraphs: [],
    bullets: [
      'To quote, book and carry out your cleaning: to reply to enquiries, schedule jobs and handle access. Basis: steps before a contract, performing our contract, and legitimate interests.',
      'To take payment and keep accounts: Basis: contract and legal obligation.',
      'To handle complaints, claims and disputes: Basis: legitimate interests and legal obligation.',
      'To keep our website secure and working: Basis: legitimate interests.',
      'For analytics cookies: Basis: your consent, which you can withdraw at any time.',
      'To comply with the law, including requests from tax authorities, regulators, the police or courts.',
    ],
  },
  {
    index: '04',
    title: 'Who we share it with',
    paragraphs: [
      'We never sell your information. We share it only where necessary with our cleaners and staff, website hosting and technical providers, payment providers and banks, our accountant, insurers and advisers (if there is a claim), communication services (WhatsApp, email, phone), analytics providers (if you accept cookies), letting agents or landlords who booked on your behalf, and authorities where the law requires. All must keep your information secure.',
    ],
  },
  {
    index: '05',
    title: 'Transfers outside the UK',
    paragraphs: [
      'Some providers may process data outside the UK. We ensure it is protected by lawful safeguards, such as UK-approved standard contract clauses or an adequacy decision.',
    ],
  },
  {
    index: '06',
    title: 'Security',
    paragraphs: [
      'We use SSL, strong passwords, restricted access and up-to-date software. No online system is completely secure, so please do not send full card numbers by email or WhatsApp.',
    ],
  },
  {
    index: '07',
    title: 'How long we keep it',
    paragraphs: ['We then delete or anonymise it.'],
    bullets: [
      'Enquiries that do not become bookings: 12 months',
      'Customer and job records: 6 years after the service',
      'Accounting and payment records: 6 years',
      'Website analytics data: 26 months',
    ],
  },
  {
    index: '08',
    title: 'Your rights',
    paragraphs: [
      'Under UK data protection law, you may ask to access, correct, delete or restrict the use of your information, object to our use of it based on legitimate interests, receive it in a portable format, or withdraw consent at any time. Contact us at info@overcomerlogisticsltd.com or 07735379338. We may need to verify your identity, and will normally reply within one month, free of charge.',
    ],
  },
  {
    index: '09',
    title: 'Cookies',
    paragraphs: [
      'Essential cookies keep the site working and need no consent. Analytics cookies (such as Google Analytics) are used only if you accept them. Our cookie banner lets you accept, reject or change your choices, and you can change your mind at any time through our cookie settings or your browser.',
    ],
  },
  {
    index: '10',
    title: 'Calls and messages',
    paragraphs: [
      'We keep a record of calls, WhatsApp messages and emails with you to manage your booking. WhatsApp and similar services have their own privacy policies.',
    ],
  },
  {
    index: '11',
    title: 'Other websites',
    paragraphs: [
      'We link to other sites, such as Google Maps and social media, and are not responsible for their privacy practices.',
    ],
  },
  {
    index: '12',
    title: 'Complaints',
    paragraphs: [
      "Please contact us first so we can put things right. You may also complain to the Information Commissioner's Office: ico.org.uk | 0303 123 1113.",
    ],
  },
  {
    index: '13',
    title: 'Changes',
    paragraphs: [
      'We may update this policy. The latest version is always on this page, and we will tell you of important changes by a notice on our website.',
    ],
  },
];

