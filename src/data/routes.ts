export type RouteCategory = "all" | "odc" | "railways" | "ftl";

export interface IndiaHub {
  id: string;
  name: string;
  state: string;
  lng: number;
  lat: number;
  isHQ?: boolean;
  labelOffset?: { dx: number; dy: number; anchor?: "start" | "middle" | "end" };
  role: string;
  categories?: Exclude<RouteCategory, "all">[];
}

export interface IndiaRoute {
  id: string;
  from: string;
  to: string;
  label: string;
  mode: string;
  category?: Exclude<RouteCategory, "all">;
  highlight?: boolean;
  curve?: number;
}

export const ROUTE_FILTERS: { id: RouteCategory; label: string }[] = [
  { id: "all", label: "All Routes" },
  { id: "odc", label: "ODC Projects" },
  { id: "railways", label: "Railways" },
  { id: "ftl", label: "FTL & 3PL" },
];

export const INDIA_HUBS: IndiaHub[] = [
  {
    id: "delhi",
    name: "Delhi NCR (HQ)",
    state: "Ghaziabad, U.P. / Delhi Border",
    lng: 77.209,
    lat: 28.6139,
    isHQ: true,
    labelOffset: { dx: -14, dy: 4, anchor: "end" },
    role: "Central Headquarters & Control Hub",
    categories: ["odc", "railways", "ftl"],
  },
  {
    id: "jammu",
    name: "Jammu",
    state: "Jammu & Kashmir",
    lng: 74.857,
    lat: 32.7266,
    labelOffset: { dx: 12, dy: 2, anchor: "start" },
    role: "P-Way Sleepers & Rail Track Projects",
    categories: ["railways", "odc"],
  },
  {
    id: "guwahati",
    name: "Guwahati",
    state: "Assam",
    lng: 91.7362,
    lat: 26.1445,
    labelOffset: { dx: 0, dy: -12, anchor: "middle" },
    role: "North-East Gateway & Project Staging",
    categories: ["odc", "ftl"],
  },
  {
    id: "agartala",
    name: "Agartala",
    state: "West Tripura",
    lng: 91.2868,
    lat: 23.8315,
    labelOffset: { dx: 12, dy: 4, anchor: "start" },
    role: "Flagship Cement Plant ODC Destination",
    categories: ["odc"],
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    lng: 88.3639,
    lat: 22.5726,
    labelOffset: { dx: 0, dy: 18, anchor: "middle" },
    role: "Eastern Distribution & Port Corridor",
    categories: ["ftl", "odc"],
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    lng: 72.5714,
    lat: 23.0225,
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
    role: "Western Industrial & Pharma Hub",
    categories: ["ftl", "odc"],
  },
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    lng: 72.8777,
    lat: 19.076,
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
    role: "West Coast FTL, Container & 3PL Hub",
    categories: ["ftl", "odc"],
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    lng: 78.4867,
    lat: 17.385,
    labelOffset: { dx: 12, dy: 4, anchor: "start" },
    role: "Deccan Bulk Drugs & Telecom Hub",
    categories: ["ftl", "railways"],
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    lng: 77.5946,
    lat: 12.9716,
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
    role: "South Tech, Telecom & 3PL Hub",
    categories: ["ftl"],
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    lng: 80.2707,
    lat: 13.0827,
    labelOffset: { dx: 12, dy: 4, anchor: "start" },
    role: "Southern Automobile & Heavy Cargo Hub",
    categories: ["ftl", "railways", "odc"],
  },
  {
    id: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    lng: 80.9462,
    lat: 26.8467,
    labelOffset: { dx: 6, dy: -10, anchor: "start" },
    role: "Connected Location",
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    lng: 82.9739,
    lat: 25.3176,
    labelOffset: { dx: 0, dy: 16, anchor: "middle" },
    role: "Connected Location",
  },
  {
    id: "patna",
    name: "Patna",
    state: "Bihar",
    lng: 85.1376,
    lat: 25.5941,
    labelOffset: { dx: 8, dy: -8, anchor: "start" },
    role: "Connected Location",
  },
  {
    id: "ernakulam",
    name: "Ernakulam",
    state: "Kerala",
    lng: 76.2999,
    lat: 9.9816,
    labelOffset: { dx: -10, dy: 4, anchor: "end" },
    role: "Connected Location",
  },
];

export const INDIA_ROUTES: IndiaRoute[] = [
  {
    id: "delhi-agartala",
    from: "delhi",
    to: "agartala",
    label: "Delhi NCR → Agartala · ODC Corridor",
    mode: "Multi-Axle Cement Plant & Heavy ODC",
    category: "odc",
    highlight: true,
    curve: -52,
  },
  {
    id: "delhi-guwahati",
    from: "delhi",
    to: "guwahati",
    label: "Delhi NCR → Guwahati · North-East Link",
    mode: "Turnkey Project Cargo & Cranes",
    category: "odc",
    curve: -64,
  },
  {
    id: "delhi-jammu",
    from: "delhi",
    to: "jammu",
    label: "Delhi NCR → Jammu · Railway Corridor",
    mode: "P-Way Sleepers & Rail Track Haulage",
    category: "railways",
    curve: -28,
  },
  {
    id: "delhi-kolkata",
    from: "delhi",
    to: "kolkata",
    label: "Delhi NCR → Kolkata · East Trunk",
    mode: "FTL, Containers & East Hub Distribution",
    category: "ftl",
    curve: 30,
  },
  {
    id: "delhi-ahmedabad",
    from: "delhi",
    to: "ahmedabad",
    label: "Delhi NCR → Ahmedabad · West Belt",
    mode: "Pharma, Bulk Drugs & FTL Fleet",
    category: "ftl",
    curve: -28,
  },
  {
    id: "delhi-mumbai",
    from: "delhi",
    to: "mumbai",
    label: "Delhi NCR → Mumbai · Western Spine",
    mode: "3PL, Closed Containers & Heavy Equipment",
    category: "ftl",
    curve: -36,
  },
  {
    id: "delhi-hyderabad",
    from: "delhi",
    to: "hyderabad",
    label: "Delhi NCR → Hyderabad · Central Corridor",
    mode: "Telecom, Railways & Dedicated FTL",
    category: "railways",
    curve: 24,
  },
  {
    id: "delhi-bengaluru",
    from: "delhi",
    to: "bengaluru",
    label: "Delhi NCR → Bengaluru · South Express",
    mode: "FMCG, Retail & Closed-Body Containers",
    category: "ftl",
    curve: -26,
  },
  {
    id: "delhi-chennai",
    from: "delhi",
    to: "chennai",
    label: "Delhi NCR → Chennai · Auto & Project Line",
    mode: "Automobile, Rail Steel & ODC Trailers",
    category: "railways",
    curve: 40,
  },
  {
    id: "delhi-lucknow",
    from: "delhi",
    to: "lucknow",
    label: "Delhi NCR → Lucknow",
    mode: "Network Connectivity Link",
    curve: -16,
  },
  {
    id: "delhi-varanasi",
    from: "delhi",
    to: "varanasi",
    label: "Delhi NCR → Varanasi",
    mode: "Network Connectivity Link",
    curve: 18,
  },
  {
    id: "delhi-patna",
    from: "delhi",
    to: "patna",
    label: "Delhi NCR → Patna",
    mode: "Network Connectivity Link",
    curve: -26,
  },
  {
    id: "delhi-ernakulam",
    from: "delhi",
    to: "ernakulam",
    label: "Delhi NCR → Ernakulam",
    mode: "Network Connectivity Link",
    curve: -48,
  },
];
