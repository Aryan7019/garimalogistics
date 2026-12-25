export type ProjectCategory = "all" | "odc-cement" | "railways" | "heavy-lift" | "fleet";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  tag: string;
  location: string;
  client?: string;
  serviceSlug: string;
  coverImage: string;
  gallery: { src: string; caption: string }[];
  description: string;
  highlights: string[];
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "odc-cement", label: "ODC & Cement" },
  { id: "railways", label: "Railways" },
  { id: "heavy-lift", label: "Heavy Lift" },
  { id: "fleet", label: "Fleet" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "agartala-cement-plant",
    title: "Cement Plant Shifting — Agartala",
    subtitle: "Over-dimensional rotary kiln cylinders moved to West Tripura",
    category: "odc-cement",
    tag: "ICORE SUPER CEMENT",
    location: "Agartala, West Tripura",
    client: "M/s Icore Super Cement Pvt. Ltd.",
    serviceSlug: "odc",
    coverImage: "/images/projects/agartala-garima-kiln.jpg",
    gallery: [
      {
        src: "/images/projects/agartala-garima-kiln.jpg",
        caption: "Branded rotary kiln shell transported by Garima Logistics to M/s Icore Super Cement, Agartala.",
      },
      {
        src: "/images/projects/agartala-icore-team.jpg",
        caption: "Team beside the M/s Icore Super Cement Pvt. Ltd. rotary kiln section headed for West Tripura.",
      },
      {
        src: "/images/projects/agartala-kiln-trailer.jpg",
        caption: "Full multi-axle trailer hauling oversized cylindrical cement plant section.",
      },
      {
        src: "/images/projects/agartala-tata-kiln.jpg",
        caption: "Tata prime mover transporting oversized cylindrical cement plant section.",
      },
      {
        src: "/images/projects/agartala-ashok-leyland.jpg",
        caption: "Heavy-duty prime mover navigating staging yard prior to North-East transit.",
      },
      {
        src: "/images/projects/cement-plant-transformer.jpg",
        caption: "Heavy cement plant transformer unit loaded on flatbed trailer.",
      },
    ],
    description:
      "Executed turnkey transportation of oversized new cement plant machinery—including giant rotary kiln cylinders—from manufacturing origin to Agartala, West Tripura through demanding North-East highway corridors.",
    highlights: [
      "Branded GARIMA Logistics kiln cylinder transit",
      "Difficult North-East terrain route coordination",
      "Multi-axle heavy trailer convoy execution",
    ],
  },
  {
    id: "anand-vihar-railway",
    title: "Anand Vihar Railway Station",
    subtitle: "Heavy steel rail track handling & crane unloading",
    category: "railways",
    tag: "RAILWAYS",
    location: "Anand Vihar, Delhi NCR",
    serviceSlug: "equipment",
    coverImage: "/images/projects/anand-vihar-ace-crane.jpg",
    gallery: [
      {
        src: "/images/projects/anand-vihar-ace-crane.jpg",
        caption: "ACE Rhino 90°C mobile crane positioning long steel railway tracks from flatbed trailer.",
      },
      {
        src: "/images/projects/anand-vihar-rail-loading.jpg",
        caption: "Side profile of flatbed trailer & crane boom handling railway steel tracks.",
      },
      {
        src: "/images/projects/anand-vihar-rails.jpg",
        caption: "Precision trackside rail unloading with safety-supervised rigging.",
      },
    ],
    description:
      "Specialized handling, flatbed trailer movement, and mobile crane unloading of heavy steel railway tracks and structural rails right inside the Anand Vihar Railway Station project zone.",
    highlights: [
      "ACE Rhino mobile crane deployment",
      "Long-length steel rail flatbed haulage",
      "Active station-perimeter safety coordination",
    ],
  },
  {
    id: "jammu-pway-railway",
    title: "Jammu P-Way Railway Project",
    subtitle: "P-Way sleepers & rail lines across riverbed & mountain terrain",
    category: "railways",
    tag: "DIFFICULT TERRAIN",
    location: "Jammu, J&K",
    serviceSlug: "odc",
    coverImage: "/images/projects/jammu-pway-sleepers.jpg",
    gallery: [
      {
        src: "/images/projects/jammu-pway-sleepers.jpg",
        caption: "Mobile crane traversing shallow mountain riverbed during P-Way rail material staging.",
      },
      {
        src: "/images/projects/jammu-riverbed-crane.jpg",
        caption: "Unloading & staging steel rail lines in rocky river basin terrain.",
      },
      {
        src: "/images/projects/jammu-truss-bridge.jpg",
        caption: "P-Way track infrastructure staged beneath steel truss railway bridge in Jammu.",
      },
    ],
    description:
      "Transported and handled critical P-Way railway sleepers and rail lines in rugged Jammu valley terrain—deploying mobile cranes directly along rocky riverbeds beneath major railway truss bridges.",
    highlights: [
      "Off-road riverbed crane & rigging execution",
      "High-gradient mountainous access coordination",
      "Zero-compromise rail infrastructure delivery",
    ],
  },
  {
    id: "heavy-transformer-odc",
    title: "Heavy Transformer & Boom ODC Hauls",
    subtitle: "10+ axle modular trailers for power & structural girders",
    category: "heavy-lift",
    tag: "MULTI-AXLE ODC",
    location: "Pan-India Corridors",
    serviceSlug: "odc",
    coverImage: "/images/projects/odc-modular-boom.jpg",
    gallery: [
      {
        src: "/images/projects/odc-modular-boom.jpg",
        caption: "Blue structural heavy boom rigged across multi-axle hydraulic modular trailer.",
      },
      {
        src: "/images/projects/odc-steel-plates-trailer.jpg",
        caption: "Heavy stacked industrial steel plates loaded on long flatbed trailer.",
      },
      {
        src: "/images/projects/odc-hydraulic-drawbar.jpg",
        caption: "Multi-axle hydraulic modular trailer staged with front drawbar assembly.",
      },
      {
        src: "/images/projects/odc-transformer-axle.jpg",
        caption: "Industrial high-voltage power transformer loaded on multi-axle bed.",
      },
      {
        src: "/images/projects/odc-volvo-transformer.jpg",
        caption: "Volvo FM12 prime mover executing long-haul power transformer transit.",
      },
      {
        src: "/images/projects/odc-volvo-highway.jpg",
        caption: "Alternate highway angle of Volvo FM12 heavy transformer haul.",
      },
      {
        src: "/images/projects/odc-girder-side.jpg",
        caption: "Long-span industrial steel girder engineered for highway clearance.",
      },
      {
        src: "/images/projects/odc-girder-top.jpg",
        caption: "Heavy beam secured across multi-axle bogies for cross-state haul.",
      },
    ],
    description:
      "End-to-end engineering haulage of giant power transformers, industrial steel girders, and structural booms using heavy-duty Volvo, Ashok Leyland, and Tata prime movers paired with multi-axle hydraulic modular trailers.",
    highlights: [
      "10+ axle hydraulic modular trailer configurations",
      "Heavy prime movers (Volvo FM12, Tata, Ashok Leyland)",
      "Precision lashing, escort & highway clearance",
    ],
  },
  {
    id: "northeast-hill-rigging",
    title: "North-East Hillside Heavy Rigging",
    subtitle: "Forested ghat-road crane lifting & cylindrical vessel loading",
    category: "heavy-lift",
    tag: "CRANE RIGGING",
    location: "North-East India",
    serviceSlug: "odc",
    coverImage: "/images/projects/hillside-crane-rigging.jpg",
    gallery: [
      {
        src: "/images/projects/hillside-kiln-site.jpg",
        caption: "Oversized cylindrical shell staged along forested mountain terrain before lift.",
      },
      {
        src: "/images/projects/hillside-crane-rigging.jpg",
        caption: "Dual-boom crane rigging oversized steel shell on forested hillside corridor.",
      },
      {
        src: "/images/projects/hillside-crane-loading.jpg",
        caption: "Mobile crane lowering heavy cylindrical section onto flatbed trailer.",
      },
      {
        src: "/images/projects/hillside-tata-loading.jpg",
        caption: "Careful trailer loading of cylindrical process shell in hilly terrain.",
      },
      {
        src: "/images/projects/odc-ashok-vessel.jpg",
        caption: "All-India Permit prime mover moving fabricated industrial process vessel.",
      },
      {
        src: "/images/projects/odc-vessel-side.jpg",
        caption: "Side profile of fabricated industrial process vessel on long trailer.",
      },
    ],
    description:
      "Complex heavy-lift recovery, loading, and transport of large cylindrical industrial shells through forested North-East hill corridors—demonstrating Garima Logistics' deep regional rigging capability.",
    highlights: [
      "Dual-crane coordinated lifting operations",
      "Forested mountain & narrow-curve staging",
      "Experienced regional rigging crew",
    ],
  },
  {
    id: "dedicated-industrial-fleet",
    title: "Dedicated Industrial & Corporate Fleet",
    subtitle: "Process equipment, machinery & LCV corporate distribution",
    category: "fleet",
    tag: "FTL & LCV",
    location: "Pan-India Industrial Hubs",
    serviceSlug: "road",
    coverImage: "/images/projects/odc-machinery-trailer.jpg",
    gallery: [
      {
        src: "/images/projects/odc-machinery-trailer.jpg",
        caption: "Heavy machined plant components secured on multi-axle flatbed.",
      },
      {
        src: "/images/projects/fleet-highway-kiln-truck.jpg",
        caption: "Heavy highway truck transporting cylindrical industrial machinery.",
      },
      {
        src: "/images/projects/fleet-machinery-crates.jpg",
        caption: "Oversized industrial plant components and wooden crates on flatbed trailer.",
      },
      {
        src: "/images/projects/heavy-indoor-rigging.jpg",
        caption: "Indoor overhead-crane loading of heavy machined rotor shaft.",
      },
      {
        src: "/images/projects/fleet-swaraj-mazda.jpg",
        caption: "Dedicated LCV fleet supporting mattress & retail chain distribution.",
      },
    ],
    description:
      "Dedicated road transportation spanning precision industrial machinery, factory-floor shaft rigging, mattress manufacturers, and leading retail chains via tailored LCV and truckload deployments.",
    highlights: [
      "Indoor plant loading & secured flatbed transit",
      "Dedicated LCV programs for retail & home brands",
      "Pan-India hub-to-hub scheduling",
    ],
  },
];
