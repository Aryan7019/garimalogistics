export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline?: string;
  summary: string;
  description: string;
  badge?: string;
  featured?: boolean;
  highlights: string[];
  sectors: string[];
  equipment: string[];
  image: string;
  secondaryImage?: string;
  subServices?: string[];
  whyChooseUs?: string[];
  commitment?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "road-transportation",
    slug: "road",
    title: "Road Transportation",
    shortTitle: "Road Transportation",
    eyebrow: "Primary Business · Pan-India",
    summary:
      "Reliable truckload transportation across India — FTL, LCV, open-body trucks, closed-body containers, and select-route parcel services linking major industrial hubs.",
    description:
      "Road transportation is the core of Garima Logistics. We transport raw materials, finished goods, and industrial cargo by truck across metros, state capitals, and industrial belts throughout India—tailoring vehicle weights and body configurations from agile LCVs to full truckloads and specialized closed-body containers.",
    badge: "Core Business · Pan-India",
    featured: true,
    highlights: [
      "Full Truck Load (FTL) across Pan-India hubs",
      "LCV & custom truckload weight/size combinations",
      "Weather-protected closed-body container vehicles",
      "Parcel services on select high-demand corridors",
    ],
    sectors: ["Telecom", "Automobile", "Pharmaceuticals", "Bulk Drugs", "FMCG", "Yarn", "Cement", "Plywood"],
    equipment: ["Closed-Body Containers", "Open-Body Trucks", "LCVs (Light Commercial Vehicles)"],
    image: "/images/projects/fleet-swaraj-mazda.jpg",
  },
  {
    id: "car-rental",
    slug: "car-rental",
    title: "Car Rental Service",
    shortTitle: "Car Rental Service",
    eyebrow: "Key Service · Pan-India",
    tagline: "Reliable Vehicles. Comfortable Journeys. Professional Service.",
    summary:
      "Dependable monthly, weekly, daily & on-demand car rental solutions for corporates, government departments, NGOs, educational institutions & businesses across India.",
    description:
      "We provide dependable, convenient and cost-effective car rental service for corporate organisations, government departments, NGOs, educational institutions and businesses at Pan-India level. With a focus on service quality and operational efficiency, we offer flexible monthly, weekly, daily and on-demand vehicle hiring solutions for local travel, outstation journeys, official visits, field operations, project implementation and institutional requirements.",
    badge: "Pan-India Service",
    highlights: [
      "Flexible monthly, weekly, daily & on-demand hiring",
      "Experienced, verified & professional drivers",
      "Well-maintained, roadworthy sedans, SUVs & mini buses",
      "Transparent pricing with dedicated Pan-India coordination",
    ],
    subServices: [
      "Corporate Car Rental Service",
      "Government & Institutional Hiring",
      "NGO & Project Vehicle Hiring",
      "Outstation & Intercity Travel",
      "Monthly & Long-Term Vehicle Hiring",
    ],
    whyChooseUs: [
      "Cost-effective, reliable and timely car rental service",
      "Experienced and professional drivers",
      "Well-maintained and roadworthy vehicles",
      "Flexible daily, monthly and long-term hiring options",
      "Competitive and transparent pricing",
      "Dedicated coordination and customer support",
      "Services tailored to organisational and project requirements",
    ],
    commitment:
      "We are committed to delivering safe, reliable and efficient car rental service through professional coordination, quality vehicles and customer-focused operations. Whether you require a single vehicle or multiple vehicles across different locations, we strive to provide solutions that meet your requirements.",
    sectors: ["Corporates", "Government Depts", "NGOs", "Educational Institutions", "Project Teams"],
    equipment: ["Sedans & MPVs (Innova style)", "Tempo Traveller / Mini Bus", "Monthly / Long-Term Fleet"],
    image: "/images/services/car-rental-mini-bus.jpg",
  },
  {
    id: "odc-projects",
    slug: "odc",
    title: "ODC & Heavy Industries Projects",
    shortTitle: "ODC & Heavy Projects",
    eyebrow: "Specialized Project Movements",
    summary:
      "Project cargo & heavy-lift hauls we have executed using multi-axle trailers and cranes — including demanding North-East India terrains.",
    description:
      "Alongside our core road transportation business, we undertake specialized Over-Dimensional Cargo (ODC) movements and turnkey project hauls—using multi-axle trailers and mobile cranes for industrial plants, transformers, railways, and difficult North-East India terrains.",
    highlights: [
      "Turnkey project movement & route planning",
      "Specialized hydraulic multi-axle ODC trailers",
      "High-capacity mobile crane rigging & site placement",
      "Experience executing North-East & J&K terrain hauls",
    ],
    sectors: ["PSUs", "Oil Exploration", "Power Sector", "Cement Plants", "Railways"],
    equipment: ["10+ Axle Modular Trailers", "Low-Bed & Semi-Low-Bed Trailers", "Heavy-Duty Mobile Cranes"],
    image: "/images/projects/odc-modular-boom.jpg",
  },
  {
    id: "three-pl",
    slug: "3pl",
    title: "Third-Party Logistics (3PL) & WMS",
    shortTitle: "3PL & Proprietary WMS",
    eyebrow: "Tech-Driven Warehousing",
    summary:
      "Tailor-made supply chain management, specialized warehouses & proprietary warehouse management software powered by our group tech arm.",
    description:
      "We deliver customized 3PL and inventory management solutions designed around client workflows. Our specialized warehousing infrastructure runs on proprietary, client-appreciated WMS software for smooth inventory visibility and control.",
    highlights: [
      "Tailor-made SCM & inventory management programs",
      "Specialized warehousing for industrial & telecom assets",
      "Proprietary & comprehensive WMS platform",
      "Branch-to-management online ERP connectivity",
    ],
    sectors: ["Telecommunications", "Oil Companies", "Retail Chains", "FMCG"],
    equipment: ["Racked Storage Bays", "WMS Barcode & Inventory Systems", "Dedicated Operations Teams"],
    image: "/images/projects/heavy-indoor-rigging.jpg",
  },
  {
    id: "equipment-hire",
    slug: "equipment",
    title: "Material Handling Equipment Hire",
    shortTitle: "Equipment Hire",
    eyebrow: "Flexible Lease Solutions",
    summary:
      "Cranes, forklifts, hydraulic trailers & specialized site handling equipment available on flexible project-specific lease hire.",
    description:
      "Keep capital flexible during plant shutdowns, infrastructure builds, or peak dispatch cycles. We supply well-maintained cranes, forklifts, trailers, and rigging equipment on lease hire tailored strictly to site schedules and load specifications.",
    highlights: [
      "High-capacity mobile & Hydra cranes on hire",
      "Industrial forklifts for plant & warehouse operations",
      "Specialized flatbed & heavy-duty trailers on lease",
      "Short-term project or long-term contract options",
    ],
    sectors: ["Railways", "Cement & Steel", "Power & Energy", "Manufacturing Plants"],
    equipment: ["ACE Rhino Mobile Cranes", "Forklifts", "Flatbed & Modular Trailers"],
    image: "/images/projects/anand-vihar-ace-crane.jpg",
  },
];

export const FLEET_SPECS = [
  {
    name: "Closed-Body Containers",
    category: "Road Transport",
    use: "Telecom gear, pharmaceuticals, FMCG, retail & weather-sensitive cargo",
  },
  {
    name: "Open-Body Heavy Trucks",
    category: "Road Transport",
    use: "Steel rails, P-Way sleepers, cement, yarn, plywood & bulk goods",
  },
  {
    name: "Sedans, MPVs & Mini Buses",
    category: "Car Rental & Travel",
    use: "Everyday Indian rental fleet — Innova-style MPVs, sedans & Tempo Traveller mini buses",
  },
  {
    name: "Light Commercial Vehicles (LCV)",
    category: "Regional & Last-Mile",
    use: "Agile city/hub dispatch, mattress & retail chain distribution",
  },
  {
    name: "Multi-Axle Hydraulic Trailers",
    category: "ODC & Projects",
    use: "Rotary kilns, power transformers, bridge girders & plant machinery",
  },
  {
    name: "Mobile Cranes & Forklifts",
    category: "Rigging & Hire",
    use: "Railway unloading, warehouse staging & industrial plant erection",
  },
] as const;
