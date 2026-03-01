// ─── Navigation ───────────────────────────────────────────────

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/#properties" },
  { label: "About Us", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

// ─── Mock Images (picsum.photos) ──────────────────────────────

const PICSUM = (id: number, w = 800, h = 600) =>
  `https://picsum.photos/id/${id}/${w}/${h}`;

export const heroImage = PICSUM(49, 1400, 800);

// ─── Featured Property ───────────────────────────────────────

// Featured property aligned with https://viiestates.com/
export const featuredProperty = {
  name: "Jouri Hills",
  location: "Jouri Hills, Dubai",
  description:
    "An architectural masterpiece nestled in one of Dubai's most exclusive communities. Panoramic views, private pool, and world-class finishes.",
  price: "4,091,000",
  currency: "AED",
  bedrooms: 3,
  bathrooms: 5,
  sqft: "6,833",
  status: "Off Plan" as const,
  image: "/jourihells.jpg",
};

// ─── Popular Areas ───────────────────────────────────────────

export interface Area {
  name: string;
  slug: string;
  properties: number;
  tagline: string;
  image: string;
  heroImage: string;
  description: string;
  highlights: string[];
  lat: number;
  lng: number;
}

// Areas aligned with https://viiestates.com/ – use real images in public/areas/
export const popularAreas: Area[] = [
  {
    name: "Central Park",
    slug: "central-park",
    properties: 120,
    tagline: "Urban green living",
    image: "/areas/central-park.jpg",
    heroImage: "/areas/central-park.jpg",
    description:
      "Central Park is a vibrant, master-planned community offering lush green landscapes, modern architecture, and a family-friendly lifestyle.",
    highlights: [
      "Lush parks & jogging trails",
      "Family-friendly community",
      "Modern retail and dining",
      "Close to Business Bay",
    ],
    lat: 25.2048,
    lng: 55.2708,
  },
  {
    name: "Dubai Creek Harbour",
    slug: "dubai-creek",
    properties: 85,
    tagline: "Waterfront elegance",
    image: "/areas/dubai-creek.jpg",
    heroImage: "/areas/dubai-creek.jpg",
    description:
      "Dubai Creek Harbour is a stunning waterfront destination featuring the iconic Dubai Creek Tower.",
    highlights: [
      "Dubai Creek Tower views",
      "Waterfront promenades",
      "Premium retail & dining",
      "Minutes from Downtown Dubai",
    ],
    lat: 25.1975,
    lng: 55.3454,
  },
  {
    name: "Saadiyat Island",
    slug: "saadiyat-island",
    properties: 64,
    tagline: "Cultural haven",
    image: "/areas/saadiyat-island.jpg",
    heroImage: "/areas/saadiyat-island.jpg",
    description:
      "Saadiyat Island is Abu Dhabi's cultural heart, home to the Louvre Abu Dhabi and pristine white-sand beaches.",
    highlights: [
      "Louvre Abu Dhabi",
      "Pristine beaches",
      "Exclusive villas",
      "World-class golf course",
    ],
    lat: 24.5375,
    lng: 54.4347,
  },
  {
    name: "Yas Island",
    slug: "yas-island",
    properties: 92,
    tagline: "Entertainment district",
    image: "/areas/yas-island.jpg",
    heroImage: "/areas/yas-island.jpg",
    description:
      "Yas Island is Abu Dhabi's premier entertainment destination featuring Ferrari World, Yas Waterworld, and Warner Bros. World.",
    highlights: [
      "Ferrari World & Yas Waterworld",
      "Yas Marina Circuit",
      "Warner Bros. World",
      "Waterfront residences",
    ],
    lat: 24.4892,
    lng: 54.6024,
  },
  {
    name: "Emaar Beach Front",
    slug: "emaar-beach-front",
    properties: 78,
    tagline: "Where the sea greets you every morning",
    image: "/areas/emaar-beach-front.jpg",
    heroImage: "/areas/emaar-beach-front.jpg",
    description:
      "Where the sea greets you every morning, and pristine white sand welcomes you home—on an island with a statement address in Dubai. Awaken your senses with every breath, as you redefine your premium lifestyle, overlooking the majestic Arabian Sea at Emaar Beachfront.",
    highlights: [
      "Private beach access",
      "Panoramic Arabian Sea views",
      "Between JBR & Palm Jumeirah",
      "Premium high-rise living",
    ],
    lat: 25.0787,
    lng: 55.1307,
  },
  {
    name: "Madinat Jumeirah Living",
    slug: "madinat-jumeirah-living",
    properties: 45,
    tagline: "Resort-style living",
    image: "/areas/madinat-jumeirah-living.jpg",
    heroImage: "/areas/madinat-jumeirah-living.jpg",
    description:
      "Madinat Jumeirah Living offers resort-style living in the heart of Dubai's Jumeirah, with access to world-class hotels, souks, and beachfront lifestyle.",
    highlights: [
      "Madinat Jumeirah resort access",
      "Beachfront & canals",
      "Souks and dining",
      "Family-friendly community",
    ],
    lat: 25.1124,
    lng: 55.139,
  },
  {
    name: "Port de La Mer",
    slug: "port-de-la-mer",
    properties: 60,
    tagline: "Waterfront by Meraas in Jumeirah 1",
    image: "/areas/port-de-la-mer.jpg",
    heroImage: "/areas/port-de-la-mer.jpg",
    description:
      "Port de La Mer is a prestigious residential development by Meraas, situated at the heart of Dubai's exclusive Jumeirah 1 neighborhood. The development features a collection of waterfront apartments and villas with stunning views of the sea and the skyline of Dubai. Port de La Mer is designed to provide residents with a serene and luxurious lifestyle, with easy access to world-class amenities and attractions.",
    highlights: [
      "Waterfront apartments & villas",
      "Meraas development",
      "Jumeirah 1 location",
      "Sea and Dubai skyline views",
    ],
    lat: 25.0787,
    lng: 55.1307,
  },
];

// ─── Active Listings ─────────────────────────────────────────

export type ListingCategory = "All" | "Off Plan" | "Ready" | "Apartment";

export interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  currency: string;
  bedrooms: number;
  bathrooms: number;
  sqft: string;
  category: Exclude<ListingCategory, "All">;
  featured?: boolean;
  image: string;
  description?: string;
  heroImage?: string;
  highlights?: string[];
  lat?: number;
  lng?: number;
}

// Active listings from https://viiestates.com/properties/ – images in public/listings/
export const activeListings: Property[] = [
  {
    id: 1,
    title: "Jouri Hills",
    location: "Jouri Hills, Dubai",
    price: "4,091,000",
    currency: "AED",
    bedrooms: 3,
    bathrooms: 5,
    sqft: "6,833",
    category: "Off Plan",
    featured: true,
    image: "/jourihells.jpg",
    heroImage: "/jourihells.jpg",
    description:
      "An architectural masterpiece in one of Dubai's most exclusive communities. Panoramic views, private pool, world-class finishes.",
    highlights: [
      "Panoramic views",
      "Private pool",
      "World-class finishes",
      "Exclusive community",
    ],
    lat: 25.1092,
    lng: 55.3739,
  },
  {
    id: 2,
    title: "Bluewaters Bay",
    location: "Dubai Marina",
    price: "2,560,000",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "800",
    category: "Off Plan",
    image: "/listings/listing-2.jpg",
    heroImage: "/listings/listing-2.jpg",
    description:
      "Off-plan apartment at Bluewaters Bay, Dubai Marina. Completion Q3 2027.",
    highlights: ["Marina living", "Bluewaters Island", "Off-plan payment plan"],
    lat: 25.0802,
    lng: 55.1394,
  },
  {
    id: 3,
    title: "Madinat Jumeirah Living",
    location: "Madinat Jumeirah, Dubai",
    price: "1,910,000",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "796",
    category: "Off Plan",
    image: "/listings/listing-3.jpg",
    heroImage: "/listings/listing-3.jpg",
    description:
      "Resort-style living at Madinat Jumeirah. Beachfront, canals and world-class amenities. Handover 2026.",
    highlights: ["Resort access", "Beachfront & canals", "2026 handover"],
    lat: 25.1124,
    lng: 55.139,
  },
  {
    id: 4,
    title: "Port de La Mer",
    location: "Jumeira 1, Dubai",
    price: "2,150,000",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "798",
    category: "Off Plan",
    image: "/listings/listing-4.jpg",
    heroImage: "/listings/listing-4.jpg",
    description:
      "Waterfront apartments by Meraas in Jumeira 1. Sea and Dubai skyline views. Q2 2024.",
    highlights: ["Waterfront", "Meraas development", "Jumeira 1"],
    lat: 25.0787,
    lng: 55.1307,
  },
  {
    id: 5,
    title: "Mudon Al Ranim",
    location: "Mudon, Dubai",
    price: "2,000,000",
    currency: "AED",
    bedrooms: 4,
    bathrooms: 3,
    sqft: "2,217",
    category: "Off Plan",
    image: "/listings/listing-5.jpg",
    heroImage: "/listings/listing-5.jpg",
    description:
      "Villa at Mudon Al Ranim. Family community with green spaces. Handover Q2 2025.",
    highlights: ["Villa", "Family community", "Q2 2025 handover"],
    lat: 25.0442,
    lng: 55.2681,
  },
  {
    id: 6,
    title: "Central Park",
    location: "Central Park, Dubai",
    price: "1,590,000",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "973",
    category: "Off Plan",
    image: "/listings/listing-6.jpg",
    heroImage: "/listings/listing-6.jpg",
    description:
      "Apartment in Central Park, Dubai. Urban green living close to Business Bay. 2026.",
    highlights: ["Central Park", "Green living", "2026 handover"],
    lat: 25.2048,
    lng: 55.2708,
  },
  {
    id: 7,
    title: "The Bay Address",
    location: "Emaar Beachfront, Dubai",
    price: "2,600,000",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "758",
    category: "Off Plan",
    image: "/listings/listing-7.jpg",
    heroImage: "/listings/listing-7.jpg",
    description:
      "Beachfront apartment at Emaar Beachfront. Arabian Sea views. Q4 2026.",
    highlights: ["Beach access", "Sea views", "Emaar Beachfront"],
    lat: 25.0787,
    lng: 55.1307,
  },
  {
    id: 8,
    title: "Creek Beach Orchid",
    location: "Dubai Creek, Dubai",
    price: "1,150,000",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "868",
    category: "Off Plan",
    image: "/listings/listing-8.jpg",
    heroImage: "/listings/listing-8.jpg",
    description:
      "Off-plan apartment at Creek Beach, Dubai Creek. Waterfront living. Q4 2025.",
    highlights: ["Dubai Creek", "Waterfront", "Q4 2025"],
    lat: 25.1975,
    lng: 55.3454,
  },
  {
    id: 9,
    title: "Boulevard Heights",
    location: "Downtown Dubai",
    price: "4,216,888",
    currency: "AED",
    bedrooms: 3,
    bathrooms: 2,
    sqft: "2,319",
    category: "Ready",
    image: "/listings/listing-9.jpg",
    heroImage: "/listings/listing-9.jpg",
    description:
      "Completed apartment in Downtown Dubai. Burj Khalifa views. Ready to move.",
    highlights: ["Downtown", "Completed", "Burj views"],
    lat: 25.1972,
    lng: 55.2744,
  },
  {
    id: 10,
    title: "Grand Blue Tower",
    location: "Emaar Beachfront, Dubai",
    price: "1,670,000",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "788",
    category: "Off Plan",
    image: "/listings/listing-10.jpg",
    heroImage: "/listings/listing-10.jpg",
    description:
      "Beachfront apartment at Grand Blue Tower, Emaar Beachfront. Q3 2023.",
    highlights: ["Emaar Beachfront", "Beach access", "Marina living"],
    lat: 25.0787,
    lng: 55.1307,
  },
  {
    id: 11,
    title: "The Cove",
    location: "Dubai Creek, Dubai",
    price: "2,153,888",
    currency: "AED",
    bedrooms: 1,
    bathrooms: 1,
    sqft: "835",
    category: "Off Plan",
    image: "/listings/listing-11.jpg",
    heroImage: "/listings/listing-11.jpg",
    description:
      "Residence at The Cove, Dubai Creek. Dubai Creek Tower views. Q4 2026.",
    highlights: ["Dubai Creek", "Creek Tower views", "Q4 2026"],
    lat: 25.1975,
    lng: 55.3454,
  },
  {
    id: 12,
    title: "Saadiyat Lagoons",
    location: "Saadiyat Island, Abu Dhabi",
    price: "6,100,000",
    currency: "AED",
    bedrooms: 3,
    bathrooms: 3,
    sqft: "4,994",
    category: "Off Plan",
    image: "/listings/listing-12.jpg",
    heroImage: "/listings/listing-12.jpg",
    description:
      "Villas at Saadiyat Lagoons, Saadiyat Island. Beach and lagoon living. Q3 2026.",
    highlights: ["Saadiyat Island", "Villas", "Lagoon & beach"],
    lat: 24.5375,
    lng: 54.4347,
  },
];

export const listingCategories: ListingCategory[] = [
  "All",
  "Off Plan",
  "Ready",
  "Apartment",
];

// ─── Partners ────────────────────────────────────────────────
// Logos and info aligned with https://viiestates.com/ (Our Partners / Trusted by Leading Developers)

export interface Partner {
  name: string;
  description?: string;
  logo?: string;
  /** Official website – partners are clickable and open in a new tab */
  url?: string;
}

export const partners: Partner[] = [
  {
    name: "EMAAR",
    description: "Leading global property developer; Dubai Mall, Burj Khalifa, Downtown Dubai.",
    logo: "/emaar.png",
    url: "https://www.emaar.com/",
  },
  {
    name: "DAMAC",
    description: "Luxury real estate developer; DAMAC Hills, Aykon City, and waterfront projects.",
    logo: "/damac.png",
    url: "https://www.damacproperties.com/",
  },
  {
    name: "SELECT GROUP",
    description: "Premium developer; Icon Tower, Marina Heights, and Dubai Marina projects.",
    logo: "/select-group.png",
    url: "https://www.selectgroup.ae/",
  },
  {
    name: "NAKHEEL",
    description: "Master developer of Palm Jumeirah, Deira Islands, and Dubai waterfront.",
    logo: "/nakheel.png",
    url: "https://www.nakheel.com/",
  },
  {
    name: "MERAAS",
    description: "Dubai holding; Bluewaters, City Walk, La Mer, Port de La Mer.",
    logo: "/meraas.png",
    url: "https://www.meraas.com/",
  },
  {
    name: "SOBHA",
    description: "Sobha Realty – luxury developer; Sobha Hartland, One Park Avenue, Creek Beach.",
    logo: "/sobha.png",
    url: "https://www.sobha.com/",
  },
  {
    name: "ALDAR",
    description: "Abu Dhabi’s leading developer; Yas Island, Saadiyat, Reem Island.",
    logo: "/aldar.png",
    url: "https://www.aldar.com/",
  },
];

// ─── Footer ──────────────────────────────────────────────────

export const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
  ],
  services: [
    { label: "Buy Property", href: "/#properties" },
    { label: "Sell Property", href: "/sell" },
    { label: "Off-Plan Projects", href: "/off-plan" },
    { label: "Property Management", href: "/property-management" },
  ],
  support: [
    { label: "Contact Us", href: "/#contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
];

export const footerBadges = [
  { label: "RERA Registered", desc: "Licensed & Regulated" },
  { label: "DLD Certified", desc: "Trusted Partner" },
  { label: "Award Winning", desc: "Excellence in Service" },
];

// ─── Footer-linked pages content ──────────────────────────────

export const teamPage = {
  hero: {
    eyebrow: "Our Team",
    title: "Meet the people behind Vii Estates",
    subtitle:
      "Experienced advisors, negotiators, and market experts dedicated to your real estate journey in Dubai.",
  },
  intro:
    "Our team brings together decades of combined experience in Dubai real estate, from off-plan sales to resale and property management. We are RERA-licensed and committed to transparency and results.",
  members: [
    { name: "Leadership", role: "Strategy & growth", desc: "Setting the vision for exceptional client outcomes." },
    { name: "Sales & Advisory", role: "Buy, sell, invest", desc: "Your point of contact from first viewing to handover." },
    { name: "Operations", role: "Transactions & compliance", desc: "Smooth DLD processes and documentation." },
  ],
};

export const careersPage = {
  hero: {
    eyebrow: "Careers",
    title: "Build your career with Vii Estates",
    subtitle:
      "Join a team that values integrity, excellence, and growth in Dubai's leading real estate market.",
  },
  intro:
    "We are always looking for talented individuals who share our passion for premium real estate and client success. RERA certification support and ongoing training are part of the package.",
  benefits: [
    "Competitive commission structure",
    "RERA training & certification support",
    "Access to exclusive listings & developers",
    "Collaborative, results-driven culture",
  ],
  cta: "Send your CV and a short cover letter to careers@viiestates.com. We review applications regularly.",
};

export const pressPage = {
  hero: {
    eyebrow: "Press & Media",
    title: "News and media coverage",
    subtitle:
      "Latest announcements, market insights, and press mentions from Vii Estates.",
  },
  intro:
    "For media enquiries, interviews, or market commentary, please contact our team. We are happy to provide expert views on Dubai real estate, off-plan trends, and market dynamics.",
  contact: "press@viiestates.com",
};

export const sellPage = {
  hero: {
    eyebrow: "Sell Property",
    title: "Sell your Dubai property with confidence",
    subtitle:
      "From valuation to transfer at DLD, we handle every step with transparency and results in mind.",
  },
  steps: [
    { title: "Free valuation", desc: "Market-based appraisal and selling strategy." },
    { title: "Listing & marketing", desc: "Professional photos, portals, and targeted outreach." },
    { title: "Viewings & offers", desc: "We coordinate viewings and negotiate on your behalf." },
    { title: "Sale & transfer", desc: "MOU, NOC, and DLD transfer handled by our team." },
  ],
};

export const offPlanPage = {
  hero: {
    eyebrow: "Off-Plan Projects",
    title: "Invest in Dubai's finest off-plan developments",
    subtitle:
      "Early pricing, payment plans, and hand-picked projects from trusted developers.",
  },
  intro:
    "Off-plan purchases offer attractive payment plans and potential capital growth. We work with Emaar, Damac, Sobha, Aldar, and other leading developers to bring you the best options across Dubai and the UAE.",
  ctaHref: "/#properties",
  ctaLabel: "View active listings",
};

export const propertyManagementPage = {
  hero: {
    eyebrow: "Property Management",
    title: "Full-service property management in Dubai",
    subtitle:
      "Rentals, maintenance, and owner reporting—so you can enjoy your investment without the hassle.",
  },
  services: [
    "Tenant sourcing, screening & lease management",
    "Rent collection & financial reporting",
    "Maintenance & handover coordination",
    "DLD-compliant Ejari and renewals",
  ],
};

export const privacyPage = {
  title: "Privacy Policy",
  lastUpdated: "2025",
  sections: [
    {
      title: "Information we collect",
      body: "We collect information you provide when enquiring about properties, subscribing to our newsletter, or contacting us. This may include name, email, phone number, and property preferences. We use this to respond to your enquiries and improve our services.",
    },
    {
      title: "How we use your information",
      body: "Your information is used to provide property recommendations, arrange viewings, send market updates (with your consent), and comply with legal obligations. We do not sell your personal data to third parties.",
    },
    {
      title: "Cookies and analytics",
      body: "We use cookies and similar technologies to improve site performance and understand how visitors use our website. You can manage cookie preferences in your browser settings.",
    },
    {
      title: "Your rights",
      body: "You may request access to, correction of, or deletion of your personal data. Contact us at the details in the footer to exercise these rights.",
    },
  ],
};

export const termsPage = {
  title: "Terms of Service",
  lastUpdated: "2025",
  sections: [
    {
      title: "Use of our services",
      body: "By using Vii Estates' website and services, you agree to these terms. Our services are intended for individuals seeking to buy, sell, or manage property in the UAE. You must provide accurate information when making enquiries or registering interest.",
    },
    {
      title: "Property information",
      body: "We strive to ensure listing details are accurate but do not warrant that all information is complete or current. Prices, availability, and specifications are subject to change. Always confirm details with your advisor before committing.",
    },
    {
      title: "Intellectual property",
      body: "All content on this site—including text, images, and logos—is owned by Vii Estates or our licensors and may not be reproduced without our prior written consent.",
    },
    {
      title: "Contact",
      body: "For questions about these terms, please contact us via the details provided in the footer of this website.",
    },
  ],
};

// ─── About Us Page ───────────────────────────────────────────

export const aboutPage = {
  hero: {
    title: "Your trusted partner in Dubai real estate",
    subtitle:
      "We connect discerning buyers and investors with exceptional properties across the UAE.",
  },
  story: {
    title: "Our Story",
    paragraphs: [
      "Founded with a vision to redefine luxury real estate in Dubai, Vii Estates has grown from a boutique agency into a trusted name for off-plan and ready properties across the UAE.",
      "Our team combines local expertise with international standards, guiding clients through every step—from first viewing to keys in hand. We work with leading developers including Emaar, Damac, Sobha, and Aldar to bring you the best selection of villas, apartments, and penthouses.",
    ],
  },
  mission: {
    title: "Our Mission",
    text: "To make premium real estate accessible, transparent, and rewarding for every client we serve.",
  },
  values: [
    {
      title: "Integrity",
      description: "Transparent advice and honest guidance in every transaction.",
      icon: "shield",
    },
    {
      title: "Excellence",
      description: "Curated listings and service that meets the highest standards.",
      icon: "star",
    },
    {
      title: "Partnership",
      description: "We stand by our clients from search to settlement and beyond.",
      icon: "handshake",
    },
  ],
  stats: [
    { value: "12+", label: "Years Experience" },
    { value: "1,500+", label: "Happy Clients" },
    { value: "200+", label: "Properties Listed" },
    { value: "4.9", label: "Client Rating" },
  ],
};

// ─── Testimonials ────────────────────────────────────────────

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  image: string;
  featured?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Al‑Mansoori",
    role: "Property Investor",
    location: "Dubai, UAE",
    quote:
      "Vii Estates made my first off-plan investment seamless. From shortlisting properties to handling paperwork, the team was professional and transparent every step of the way. I couldn't be happier with my villa in Jouri Hills.",
    rating: 5,
    image: "https://picsum.photos/id/64/200/200",
    featured: true,
  },
  {
    id: 2,
    name: "James Richardson",
    role: "Expat Homeowner",
    location: "London, UK",
    quote:
      "Moving to Dubai was a big decision. The Vii Estates team understood exactly what I needed—a waterfront apartment close to work. They found the perfect place in Dubai Marina within two weeks.",
    rating: 5,
    image: "https://picsum.photos/id/65/200/200",
  },
  {
    id: 3,
    name: "Fatima Hassan",
    role: "First‑Time Buyer",
    location: "Abu Dhabi, UAE",
    quote:
      "As a first-time buyer I had so many questions. My agent at Vii Estates walked me through everything—mortgage options, service charges, community comparisons. I now own a beautiful apartment on Saadiyat Island.",
    rating: 5,
    image: "https://picsum.photos/id/91/200/200",
  },
  {
    id: 4,
    name: "David Chen",
    role: "International Investor",
    location: "Singapore",
    quote:
      "I've invested in real estate across Asia, but the Dubai market was new to me. Vii Estates provided detailed market analysis and guided me to high-yield properties in Business Bay. Returns have been excellent.",
    rating: 4,
    image: "https://picsum.photos/id/177/200/200",
  },
  {
    id: 5,
    name: "Amira Khalil",
    role: "Family Homeowner",
    location: "Dubai, UAE",
    quote:
      "We needed a family villa with good schools nearby. The team at Vii Estates showed us communities we hadn't even considered. We settled on a stunning home in Central Park and the kids love it.",
    rating: 5,
    image: "https://picsum.photos/id/453/200/200",
  },
  {
    id: 6,
    name: "Oliver Schmidt",
    role: "Holiday Home Buyer",
    location: "Munich, Germany",
    quote:
      "I wanted a holiday apartment on Palm Jumeirah. Vii Estates handled everything remotely—video tours, contracts, handover. The whole process was smooth and I now have a stunning beachfront retreat.",
    rating: 5,
    image: "https://picsum.photos/id/349/200/200",
    featured: true,
  },
];

// ─── Blog ────────────────────────────────────────────────────

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "off-plan-vs-ready-properties-dubai",
    title: "Off-Plan vs Ready Properties: Which Is Right for You?",
    excerpt:
      "Understanding the key differences between off-plan and ready properties can help you make a smarter investment in Dubai's fast-moving market.",
    body: [
      "Dubai's property market offers two main categories for buyers: off-plan and ready properties. Off-plan properties are purchased before or during construction, often at lower prices with flexible payment plans spread over the build period. Ready properties, on the other hand, are move-in ready and let you see exactly what you're buying.",
      "Off-plan investments tend to offer higher capital appreciation potential, especially in master-planned communities by developers like Emaar, Damac, and Sobha. Buyers benefit from lower entry prices—sometimes 10–20% below market value at launch—and payment plans that can stretch 3–5 years.",
      "Ready properties appeal to those who need immediate occupancy or rental income. You can inspect the unit, the community, and the finishes before committing. They also qualify for mortgage financing from UAE banks, which isn't always possible with off-plan purchases.",
      "The right choice depends on your goals. If you're looking for long-term capital growth and can wait for completion, off-plan is compelling. If you want rental income from day one or a home to live in immediately, ready is the way to go. Many investors hold a mix of both.",
    ],
    category: "Investment",
    date: "Feb 5, 2026",
    readTime: "5 min",
    image: PICSUM(49, 1200, 600),
    author: {
      name: "Vii Estates",
      role: "Market Insights",
      avatar: "https://picsum.photos/id/64/100/100",
    },
  },
  {
    id: 2,
    slug: "top-5-areas-invest-dubai-2026",
    title: "Top 5 Areas to Invest in Dubai in 2026",
    excerpt:
      "From waterfront communities to up-and-coming districts, these are the Dubai neighbourhoods delivering the best returns this year.",
    body: [
      "Dubai's real estate market continues to attract global investors, and 2026 is shaping up to be another strong year. Whether you're a first-time buyer or an experienced investor, choosing the right area is critical to maximising returns.",
      "Dubai Creek Harbour tops our list. With the iconic Dubai Creek Tower nearing completion and waterfront living at competitive prices, this Emaar development offers strong capital appreciation potential. Two-bedroom apartments here have seen 15–20% price growth over the past 18 months.",
      "Palm Jumeirah remains a blue-chip investment. The island's limited supply, global brand recognition, and average rental yields of 6–7% make it a perennial favourite. New ultra-luxury projects like The Royal Residences are adding further prestige.",
      "Business Bay is the dark horse. Proximity to Downtown Dubai, a growing food and nightlife scene, and relatively affordable entry points make it attractive for young professionals and short-term rental investors.",
      "Yas Island in Abu Dhabi and Emaar Beachfront round out the top five. Yas benefits from theme park tourism and the F1 circuit, while Emaar Beachfront offers a rare island lifestyle between JBR and Palm Jumeirah with direct beach access.",
    ],
    category: "Market Guide",
    date: "Jan 28, 2026",
    readTime: "6 min",
    image: PICSUM(164, 1200, 600),
    author: {
      name: "Vii Estates",
      role: "Market Insights",
      avatar: "https://picsum.photos/id/64/100/100",
    },
  },
  {
    id: 3,
    slug: "first-time-buyer-guide-uae",
    title: "First-Time Buyer's Guide to the UAE Property Market",
    excerpt:
      "Everything you need to know about buying your first property in the UAE—from freehold zones and fees to mortgage options.",
    body: [
      "Buying your first property in the UAE can feel overwhelming, but the process is straightforward once you understand the basics. The UAE allows foreign nationals to purchase freehold property in designated areas across Dubai, Abu Dhabi, and other emirates.",
      "Start by setting a clear budget. Factor in the property price, Dubai Land Department (DLD) fees (4% of the purchase price), agent commission (typically 2%), and annual service charges. For a AED 2 million apartment, expect approximately AED 120,000–150,000 in additional costs.",
      "If you need financing, UAE banks offer mortgages to residents and non-residents. Residents can typically borrow up to 80% of the property value for their first home (under AED 5 million), while non-residents can access up to 50–60%. Interest rates in 2026 range from 4.5–6% depending on the bank and your profile.",
      "Work with a RERA-registered agent (like Vii Estates) to ensure your transaction is legitimate and transparent. Your agent will guide you through the memorandum of understanding (MOU), the No Objection Certificate (NOC) from the developer, and the final transfer at the DLD trustee office.",
      "Finally, consider your long-term goals. Are you buying to live, to rent, or to hold for appreciation? Each strategy favours different locations, property types, and price points. A good agent will help you align your purchase with your financial plan.",
    ],
    category: "Buyer Guide",
    date: "Jan 15, 2026",
    readTime: "7 min",
    image: PICSUM(188, 1200, 600),
    author: {
      name: "Vii Estates",
      role: "Buyer Advisory",
      avatar: "https://picsum.photos/id/64/100/100",
    },
  },
  {
    id: 4,
    slug: "dubai-rental-yields-2026",
    title: "Dubai Rental Yields: What to Expect in 2026",
    excerpt:
      "Dubai remains one of the world's top cities for rental returns. Here's a breakdown of yields by area and property type.",
    body: [
      "Dubai consistently ranks among the top global cities for rental yields, and 2026 is no exception. Average gross yields across the emirate range from 5.5% to 8.5%, significantly outperforming London (3–4%), New York (2–3%), and Hong Kong (2–3%).",
      "Studio and one-bedroom apartments in areas like Dubai Marina, JVC, and Business Bay deliver the highest yields—often 7–8.5%. These units are in high demand from young professionals and short-term renters, and their lower price points make them accessible for first-time investors.",
      "Larger family villas in communities like Arabian Ranches, Damac Lagoons, and Tilal Al Ghaf tend to offer lower yields (4.5–6%) but benefit from stronger capital appreciation and lower tenant turnover. The trade-off is a longer void period between tenants.",
      "Short-term rental (holiday home) yields can be significantly higher—10–15% in peak seasons—particularly for properties on Palm Jumeirah, Downtown Dubai, and JBR. However, they require more active management and are subject to DTCM licensing requirements.",
    ],
    category: "Investment",
    date: "Jan 8, 2026",
    readTime: "5 min",
    image: PICSUM(237, 1200, 600),
    author: {
      name: "Vii Estates",
      role: "Market Insights",
      avatar: "https://picsum.photos/id/64/100/100",
    },
  },
];

// ─── FAQ ─────────────────────────────────────────────────────

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const faqCategories = [
  "All",
  "Buying",
  "Selling",
  "Off-Plan",
  "Finance",
  "Legal",
] as const;

export type FaqCategory = (typeof faqCategories)[number];

export const faqItems: FaqItem[] = [
  {
    id: 1,
    question: "What are the steps to buying property in Dubai as a foreigner?",
    answer:
      "Foreign nationals can purchase freehold property in designated areas across Dubai. The process typically involves selecting a property, agreeing on a price, signing a Memorandum of Understanding (MOU), paying a 10% deposit, and completing the transfer at the Dubai Land Department. Vii Estates handles every step, from shortlisting to post-handover support.",
    category: "Buying",
  },
  {
    id: 2,
    question: "Do I need a residency visa to buy property in Dubai?",
    answer:
      "No, a residency visa is not required to purchase property in Dubai. However, property investments above AED 750,000 can qualify you for a renewable 2-year Golden Visa, and investments above AED 2 million may qualify you for a 10-year Golden Visa, giving you additional benefits including UAE residency.",
    category: "Buying",
  },
  {
    id: 3,
    question: "What is off-plan property and is it a good investment?",
    answer:
      "Off-plan refers to properties that are purchased before construction is completed—often directly from the developer at launch prices. Off-plan buying offers flexible payment plans (typically 60/40 or 70/30), lower entry prices, and strong capital appreciation potential. Dubai's robust escrow regulations protect buyers, and developers like Emaar, DAMAC, and Sobha have excellent track records.",
    category: "Off-Plan",
  },
  {
    id: 4,
    question: "What fees should I expect when purchasing property in Dubai?",
    answer:
      "The main costs include the Dubai Land Department (DLD) registration fee of 4% of the purchase price, an admin fee of approximately AED 4,000, real estate agency commission (typically 2%), and potential mortgage processing fees if financing. There is no annual property tax in Dubai, making it one of the most attractive markets globally.",
    category: "Finance",
  },
  {
    id: 5,
    question: "Can I get a mortgage as a non-resident?",
    answer:
      "Yes, several UAE banks offer mortgages to non-residents. Typically, non-residents can finance up to 50–75% of the property value depending on the bank, with repayment terms of up to 25 years. You will need a valid passport, proof of income, bank statements, and a credit report from your home country. Vii Estates works with preferred banking partners to secure competitive rates.",
    category: "Finance",
  },
  {
    id: 6,
    question: "How do I sell my property through Vii Estates?",
    answer:
      "Our selling process begins with a free market valuation, followed by professional photography and listing across 40+ portals. We handle viewings, negotiations, the sales agreement, and coordination with the Dubai Land Department for transfer. Our average time-to-sell is 30–45 days for correctly priced properties.",
    category: "Selling",
  },
  {
    id: 7,
    question: "What are service charges and who pays them?",
    answer:
      "Service charges are annual fees paid by property owners to cover maintenance of communal areas, facilities, and building management. They vary by community and developer—typically ranging from AED 10 to AED 30 per square foot. Before purchasing, we provide a full breakdown of historical service charges for every property we list.",
    category: "Finance",
  },
  {
    id: 8,
    question: "Is rental income in Dubai taxed?",
    answer:
      "No. The UAE does not impose income tax on rental earnings, capital gains tax, or property tax. This zero-tax environment makes Dubai one of the highest net-yield property markets in the world. Rental returns typically range from 5–9% depending on the area and property type.",
    category: "Finance",
  },
  {
    id: 9,
    question: "What is the Oqood registration for off-plan properties?",
    answer:
      "Oqood is the interim registration system managed by the Dubai Land Department for off-plan properties. When you purchase an off-plan unit, an Oqood certificate is issued confirming your ownership interest. Upon project completion, this converts into a full Title Deed. The registration fee is 4% of the property value plus an admin fee.",
    category: "Legal",
  },
  {
    id: 10,
    question: "Can I rent out my property if I live abroad?",
    answer:
      "Absolutely. Many of our clients are international investors who rent out their Dubai properties remotely. Vii Estates offers full property management services including tenant sourcing, contract management, rent collection, and maintenance coordination. We also handle DTCM licensing if you prefer short-term holiday-home rentals.",
    category: "Selling",
  },
  {
    id: 11,
    question: "What payment plans are available for off-plan properties?",
    answer:
      "Payment plans vary by developer and project. Common structures include 60/40 (60% during construction, 40% on handover), 70/30, and even post-handover plans where 30–50% can be paid over 2–5 years after completion. Some developers also offer 1% monthly payment plans. We help you find the plan that best suits your financial goals.",
    category: "Off-Plan",
  },
  {
    id: 12,
    question: "How long does the property transfer process take?",
    answer:
      "A standard property transfer in Dubai takes approximately 2–4 weeks from signed MOU to completed registration at the Dubai Land Department. Cash transactions are faster, while mortgage-backed purchases may take 4–6 weeks due to bank processing. Our dedicated transaction team ensures a smooth, timely process.",
    category: "Legal",
  },
];
