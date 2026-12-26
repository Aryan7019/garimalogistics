export interface TimelineMilestone {
  id: string;
  year: string;
  chapterLabel: string;
  badge: string;
  badgeVariant?: "emerald" | "gold";
  title: string;
  description: string;
  highlights: string[];
  pills?: string[];
  stats?: { value: string; label: string }[];
  locationTag?: string;
  images: { src: string; alt: string }[];
  layout: "text-left" | "media-left" | "features";
  features?: { title: string; subtitle: string; icon: "warehouse" | "network" | "layers" }[];
  /** State IDs matching src/data/india-map.ts highlighted on the sticky mini-map as you scroll */
  activeStates: string[];
  activeRegionLabel: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "y-2005",
    year: "2005",
    chapterLabel: "2005 · Foundation",
    badge: "EST. 2005 · THE FOUNDATION",
    badgeVariant: "gold",
    title: "Started as Trans India Roadlines",
    description:
      "Operations began in 2005 under Founder & Chairman Sh. Satish Kumar Gupta in North India. Built from modest beginnings as a major hub center for industrial commodities, the company focused on safety, speed, and dependable service from day one.",
    highlights: [
      "North India established as the primary hub center",
      "Reliable commodity & industrial road transport",
      "Commitment to safety, cost efficiency & timely delivery",
    ],
    pills: ["North India Hub", "Est. 2005"],
    locationTag: "North India",
    images: [
      {
        src: "/images/projects/odc-volvo-transformer.jpg",
        alt: "Heavy highway freight operations",
      },
    ],
    layout: "text-left",
    activeStates: ["delhi", "uttar-pradesh", "haryana", "punjab", "rajasthan", "uttarakhand"],
    activeRegionLabel: "North India Origin",
  },
  {
    id: "y-2008",
    year: "2008",
    chapterLabel: "2008 · North & East",
    badge: "REGIONAL EXPANSION",
    badgeVariant: "emerald",
    title: "Distribution Offices Across North & East India",
    description:
      "Expanded from northern industrial belts into East India with dedicated branches, reliable vendor partnerships, and corporate FTL contracts across telecom, pharma, FMCG, cement, and manufacturing sectors.",
    highlights: [
      "Branch network expanded into East India",
      "FTL, LCV & closed-body container solutions",
      "Serving telecom, pharma, FMCG & cement brands",
    ],
    stats: [
      { value: "North + East", label: "Corridor Expansion" },
      { value: "FTL & LCV", label: "Versatile Fleet" },
    ],
    locationTag: "Delhi NCR · Kolkata · East Belt",
    images: [
      {
        src: "/images/projects/fleet-swaraj-mazda.jpg",
        alt: "Dedicated corporate road transportation vehicle",
      },
      {
        src: "/images/projects/odc-ashok-vessel.jpg",
        alt: "All-India Permit heavy haulage",
      },
    ],
    layout: "media-left",
    activeStates: [
      "delhi",
      "uttar-pradesh",
      "haryana",
      "punjab",
      "rajasthan",
      "uttarakhand",
      "bihar",
      "jharkhand",
      "west-bengal",
      "odisha",
      "assam",
    ],
    activeRegionLabel: "North & East Corridors",
  },
  {
    id: "y-2010",
    year: "2010",
    chapterLabel: "2010 · Rebranding",
    badge: "BRAND MILESTONE · 2010",
    badgeVariant: "gold",
    title: "Renamed as Garima Logistics",
    description:
      "In 2010, the organization took on its identity as Garima Logistics — embracing the motto 'Business Beyond Boundaries' and broadening its presence to serve growing corporate supply chains across India.",
    highlights: [
      "Transitioned to the Garima Logistics brand identity",
      "Adopted the motto 'Business Beyond Boundaries'",
      "Built long-term trust with leading Indian corporates",
    ],
    pills: ["Business Beyond Boundaries"],
    images: [
      {
        src: "/images/projects/agartala-garima-kiln.jpg",
        alt: "Garima Logistics branded kiln cylinder transport",
      },
    ],
    layout: "text-left",
    activeStates: [
      "delhi",
      "uttar-pradesh",
      "haryana",
      "punjab",
      "rajasthan",
      "uttarakhand",
      "bihar",
      "jharkhand",
      "west-bengal",
      "odisha",
      "assam",
    ],
    activeRegionLabel: "Garima Logistics Identity",
  },
  {
    id: "y-2014",
    year: "2014",
    chapterLabel: "2014 · ODC & Rail",
    badge: "PROVEN EXECUTION",
    badgeVariant: "gold",
    title: "Heavy ODC, Cement Plant & Railway Projects",
    description:
      "Took on demanding project movements across India — transporting a new cement plant to Agartala (West Tripura), handling steel rails at Anand Vihar Railway Station, moving P-Way sleepers through Jammu riverbeds, and rigging heavy transformers on multi-axle trailers.",
    highlights: [
      "M/s Icore Super Cement plant transport to Agartala",
      "Anand Vihar & Jammu P-Way railway project execution",
      "Specialized project movements in North-East terrain",
    ],
    stats: [
      { value: "10+ Axle", label: "Modular Trailers" },
      { value: "North-East", label: "Terrain Experience" },
    ],
    pills: ["Agartala", "Jammu", "Anand Vihar"],
    images: [
      {
        src: "/images/projects/odc-modular-boom.jpg",
        alt: "Multi-axle modular boom ODC haul",
      },
      {
        src: "/images/projects/anand-vihar-ace-crane.jpg",
        alt: "Anand Vihar Railway Station crane unloading",
      },
      {
        src: "/images/projects/jammu-pway-sleepers.jpg",
        alt: "Jammu P-Way railway sleepers riverbed operation",
      },
      {
        src: "/images/projects/hillside-crane-rigging.jpg",
        alt: "North-East hillside heavy crane rigging",
      },
    ],
    layout: "media-left",
    activeStates: [
      "jammu-and-kashmir",
      "ladakh",
      "himachal-pradesh",
      "delhi",
      "uttar-pradesh",
      "haryana",
      "punjab",
      "rajasthan",
      "uttarakhand",
      "bihar",
      "jharkhand",
      "west-bengal",
      "odisha",
      "assam",
      "meghalaya",
      "tripura",
      "arunachal-pradesh",
      "nagaland",
      "manipur",
      "mizoram",
      "sikkim",
    ],
    activeRegionLabel: "North, J&K & North-East",
    ctaHref: "/projects",
    ctaLabel: "View Field Archive",
  },
  {
    id: "y-2020",
    year: "2020",
    chapterLabel: "2020 · 3PL & Tech",
    badge: "SYSTEMS & SUPPORT",
    badgeVariant: "emerald",
    title: "3PL Warehousing, Proprietary WMS & ERP Integration",
    description:
      "Complemented core road transportation with specialized 3PL warehousing, proprietary warehouse and inventory management software, branch-wide ERP connectivity, and flexible material handling equipment hire for telecom, oil, and industrial clients.",
    highlights: [
      "Online ERP uniting branches and central management",
      "Proprietary warehouse & inventory management software",
      "Cranes, forklifts & trailers on project lease hire",
    ],
    images: [],
    layout: "features",
    features: [
      {
        title: "Proprietary WMS",
        subtitle: "Tailor-made warehouse & inventory management software",
        icon: "warehouse",
      },
      {
        title: "Pan-India ERP",
        subtitle: "Online branch-to-management operational connectivity",
        icon: "network",
      },
      {
        title: "Equipment Hire",
        subtitle: "Cranes, forklifts & trailers leased to site needs",
        icon: "layers",
      },
    ],
    activeStates: [
      "jammu-and-kashmir",
      "ladakh",
      "himachal-pradesh",
      "delhi",
      "uttar-pradesh",
      "haryana",
      "punjab",
      "rajasthan",
      "uttarakhand",
      "bihar",
      "jharkhand",
      "west-bengal",
      "odisha",
      "assam",
      "meghalaya",
      "tripura",
      "arunachal-pradesh",
      "nagaland",
      "manipur",
      "mizoram",
      "sikkim",
      "gujarat",
      "maharashtra",
      "madhya-pradesh",
      "chhattisgarh",
      "goa",
    ],
    activeRegionLabel: "West & Central Added",
  },
  {
    id: "y-present",
    year: "Present",
    chapterLabel: "Present · Pan-India",
    badge: "PAN-INDIA NETWORK",
    badgeVariant: "emerald",
    title: "Transportation & Car Rental Across India",
    description:
      "Today, Garima Logistics connects metros, state capitals, and industrial hubs across India — led by reliable Road Transportation and our Pan-India Car Rental Service for corporates, government departments, NGOs, and educational institutions.",
    highlights: [
      "Pan-India road transportation & FTL/LCV network",
      "Car Rental Service: monthly, weekly, daily & on-demand",
      "Central customer care: 0120-425-4974",
    ],
    stats: [
      { value: "End-to-End", label: "Turnkey Logistics" },
      { value: "Pan-India", label: "Active Reach" },
    ],
    locationTag: "Across All of India",
    images: [
      {
        src: "/images/projects/odc-girder-side.jpg",
        alt: "Multi-axle girder heavy haulage",
      },
      {
        src: "/images/services/car-rental-innova.jpg",
        alt: "Corporate car rental service — white MPV outside Indian office",
      },
    ],
    layout: "text-left",
    activeStates: [
      "andaman-and-nicobar-islands",
      "andhra-pradesh",
      "arunachal-pradesh",
      "assam",
      "bihar",
      "chhattisgarh",
      "dadra-and-nagar-haveli-and-daman-and-diu",
      "delhi",
      "goa",
      "gujarat",
      "haryana",
      "himachal-pradesh",
      "jammu-and-kashmir",
      "jharkhand",
      "karnataka",
      "kerala",
      "ladakh",
      "madhya-pradesh",
      "maharashtra",
      "manipur",
      "meghalaya",
      "mizoram",
      "nagaland",
      "odisha",
      "puducherry",
      "punjab",
      "rajasthan",
      "sikkim",
      "tamil-nadu",
      "telangana",
      "tripura",
      "uttar-pradesh",
      "uttarakhand",
      "west-bengal",
    ],
    activeRegionLabel: "Full Pan-India Footprint",
    ctaHref: "/contact",
    ctaLabel: "Connect With Us",
  },
];
