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
  /** Optional link to projects page */
  ctaHref?: string;
  ctaLabel?: string;
}

/**
 * ⭐ EDIT THIS FILE ANYTIME to drop in your exact year-by-year achievements,
 * real milestone dates, custom descriptions, and final photo filenames!
 * Everything in the 3-column Timeline updates automatically.
 */
export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "y-2005",
    year: "2005",
    chapterLabel: "2005 · Foundation",
    badge: "EST. 2005 · THE FOUNDATION",
    badgeVariant: "gold",
    title: "Founded as Trans India Roadlines",
    description:
      "Started operations in North India under the vision of Chairman Sh. Satish Kumar Gupta. [Placeholder — share your exact early achievement details & milestones anytime to update this chapter.]",
    highlights: [
      "North India hub center launched",
      "Modest beginnings in commodity transport",
      "Strong customer-first foundation established",
    ],
    pills: ["North India Hub", "Est. 2005"],
    locationTag: "Delhi NCR / North India",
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
      "Expanded from northern industrial belts into East India with dedicated branches, reliable vendor partnerships, and corporate FTL contracts. [Placeholder — update exact year & milestone details later.]",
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
        alt: "Dedicated corporate LCV distribution",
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
    id: "y-2014",
    year: "2014",
    chapterLabel: "2014 · ODC & Rail",
    badge: "FLAGSHIP ERA",
    badgeVariant: "gold",
    title: "Heavy ODC, Cement Plant & Railway Projects",
    description:
      "Scaled into turnkey project logistics—hauling oversized cement plant kilns to Agartala, heavy transformers on multi-axle modular trailers, and railway steel tracks across Anand Vihar and Jammu. [Update exact project years anytime.]",
    highlights: [
      "Icore Super Cement plant move to Agartala",
      "Anand Vihar & Jammu P-Way railway execution",
    ],
    stats: [
      { value: "10+ Axle", label: "Modular Trailers" },
      { value: "North-East", label: "Terrain Experts" },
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
        src: "/images/projects/agartala-garima-kiln.jpg",
        alt: "Garima Logistics Agartala cement kiln transport",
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
    ctaLabel: "View Project Case Studies",
  },
  {
    id: "y-2020",
    year: "2020",
    chapterLabel: "2020 · 3PL & Tech",
    badge: "DIGITAL LOGISTICS",
    badgeVariant: "emerald",
    title: "3PL Warehousing, Proprietary WMS & ERP Integration",
    description:
      "Strengthened enterprise supply chains with specialized 3PL warehouses, branch-wide ERP connectivity, and proprietary WMS software. [Update exact year & milestones later.]",
    highlights: [
      "Online ERP uniting branches & leadership",
      "Proprietary warehouse & inventory software",
      "Dedicated telecom & oil sector patronage",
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
    title: "Trusted Nationwide Logistics Partner",
    description:
      "Connecting metros, state capitals, and industrial hubs from Kashmir to Kanyakumari and Gujarat to Tripura—with All-India customer care at 0120-425-4974. [Replace with your latest awards, tonnage & milestones.]",
    highlights: [
      "Full Pan-India industrial & metro coverage",
      "Central customer care: 0120-425-4974",
      "Committed to competitive, time-bound execution",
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
        src: "/images/projects/jammu-truss-bridge.jpg",
        alt: "Mountain railway infrastructure logistics",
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
    ctaLabel: "Partner With Us",
  },
];
