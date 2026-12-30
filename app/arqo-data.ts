export type StateId = "nsw" | "wa" | "qld" | "vic";
export type RangeCategory = "all" | "studio" | "granny-flat";

export interface StateOption {
  id: StateId;
  name: string;
  region: string;
  status: "active" | "coming-soon";
  rangeHeadline: string;
  rangeSubcopy: string;
  rulesIntro: string;
  approvalPathTitle: string;
  rulesNote?: string;
}

export interface DesignModel {
  id: string;
  category: Exclude<RangeCategory, "all">;
  categoryLabel: string;
  name: string;
  shortLabel: string;
  areaLabel: string;
  areaSqm: number;
  summary: string;
  state: string;
  spec: string;
  price: number;
  image: string;
  imageAlt: string;
  defaultWeeklyRent: number;
  defaultOtherCosts: number;
}

export interface StyleOption {
  id: string;
  name: string;
  description: string;
  delta: number;
  image: string;
  imageAlt: string;
}

export interface InclusionOption {
  id: string;
  name: string;
  description: string;
  delta: number;
}

export const STATES: StateOption[] = [
  {
    id: "nsw",
    name: "New South Wales",
    region: "Sydney metro & regional",
    status: "active",
    rangeHeadline: "Building now across Sydney metro and regional NSW.",
    rangeSubcopy:
      "Granny flats up to 60 m², approved through complying development where your lot qualifies.",
    rulesIntro:
      "Each state has its own fast-track path. Local controls still vary, which is why our site check is free.",
    approvalPathTitle: "NSW approval path: Sydney metro and regional NSW",
  },
  {
    id: "wa",
    name: "Western Australia",
    region: "Perth metro",
    status: "active",
    rangeHeadline: "Building now across Perth metro.",
    rangeSubcopy:
      "Our NSW catalogue is shown below as a guide. Ask for a free site check to confirm WA layouts, pricing and R-Codes approvals for your block.",
    rulesIntro:
      "Each state has its own fast-track path. Local controls still vary, which is why our site check is free.",
    approvalPathTitle: "NSW approval path shown · WA confirmed on site check",
    rulesNote:
      "NSW complying development figures are displayed as our primary reference. Perth metro eligibility and pricing are confirmed in writing after your free site check.",
  },
  {
    id: "qld",
    name: "Queensland",
    region: "Coming soon",
    status: "coming-soon",
    rangeHeadline: "Queensland — coming soon.",
    rangeSubcopy:
      "Register your address to be notified when ARQO opens in Queensland. NSW range and pricing are shown below for reference.",
    rulesIntro:
      "Each state has its own fast-track path. Local controls still vary, which is why our site check is free.",
    approvalPathTitle: "NSW approval path shown · Queensland coming soon",
    rulesNote:
      "Queensland rules and pricing will be published at launch. NSW reference details are shown below.",
  },
  {
    id: "vic",
    name: "Victoria",
    region: "Coming soon",
    status: "coming-soon",
    rangeHeadline: "Victoria — coming soon.",
    rangeSubcopy:
      "Register your address to be notified when ARQO opens in Victoria. NSW range and pricing are shown below for reference.",
    rulesIntro:
      "Each state has its own fast-track path. Local controls still vary, which is why our site check is free.",
    approvalPathTitle: "NSW approval path shown · Victoria coming soon",
    rulesNote:
      "Victoria rules and pricing will be published at launch. NSW reference details are shown below.",
  },
];

export const TRUST_ITEMS = [
  {
    metric: "06",
    unit: "yrs",
    label: "Major defects warranty",
    body: "Statutory warranties of 6 years for major defects on eligible work.",
    note: "Under the NSW Home Building Act",
  },
  {
    metric: "02",
    unit: "yrs",
    label: "Licensed & insured",
    body: "2-year warranty for other defects. Licensed builder in NSW and WA, with home warranty insurance.",
    note: "Licence [LIC. NO.] · verify on NSW Fair Trading",
  },
  {
    metric: "60",
    unit: "m²",
    label: "On-time NSW builds",
    body: "Granny flats up to 60 m² with an [X]-month completion guarantee, from approval to practical completion.",
    note: "Subject to site conditions and access",
  },
];

export const BACKYARD_USES = [
  {
    id: "rent",
    num: "01",
    eyebrow: "Rent it out",
    title: "A second income",
    body: "A private entry and its own kitchen, bathroom and laundry: everything a long-term tenant looks for.",
    image: "/media/2026/10/balma-03-living-wide-1536x878.webp",
  },
  {
    id: "family",
    num: "02",
    eyebrow: "House family",
    title: "Close, not crowded",
    body: "Parents, grown-up kids or carers: their own door, same address.",
    image: "/media/2026/10/balma-10-bedroom-1536x878.webp",
  },
  {
    id: "work",
    num: "03",
    eyebrow: "Work or create",
    title: "Studio at the end of the garden",
    body: "Office, practice room or short-stay, with its own bathroom, ready to become a rental later.",
    image: "/media/2024/07/00_View03_Post-1536x877.webp",
  },
];

export const NSW_DESIGNS: DesignModel[] = [
  {
    id: "studio-24",
    category: "studio",
    categoryLabel: "Studio",
    name: "ARQO Studio 24",
    shortLabel: "Studio 24",
    areaLabel: "24 m²",
    areaSqm: 24,
    summary: "Studio, home office or teen retreat",
    state: "NSW",
    spec: "Open studio · 1 bath",
    price: 119900,
    image: "/media/2026/10/balma-08-desk-1580x2048.webp",
    imageAlt: "ARQO Studio 24 architectural render — studio, home office or teen retreat",
    defaultWeeklyRent: 360,
    defaultOtherCosts: 12000,
  },
  {
    id: "studio-36",
    category: "studio",
    categoryLabel: "Studio",
    name: "ARQO Studio 36",
    shortLabel: "Studio 36",
    areaLabel: "36 m²",
    areaSqm: 36,
    summary: "Studio with sleep nook and full kitchenette",
    state: "NSW",
    spec: "Open studio · 1 bath",
    price: 149900,
    image: "/media/2026/10/balma-06-lounge-1536x878.webp",
    imageAlt: "ARQO Studio 36 architectural render — studio with sleep nook and kitchenette",
    defaultWeeklyRent: 420,
    defaultOtherCosts: 13000,
  },
  {
    id: "one-45",
    category: "granny-flat",
    categoryLabel: "Granny flat",
    name: "ARQO One 45",
    shortLabel: "One 45",
    areaLabel: "45 m²",
    areaSqm: 45,
    summary: "1-bed granny flat",
    state: "NSW",
    spec: "1 bed · 1 bath",
    price: 169900,
    image: "/media/2026/10/balma-09-kitchen-1536x878.webp",
    imageAlt: "ARQO One 45 architectural render — 1-bed granny flat",
    defaultWeeklyRent: 470,
    defaultOtherCosts: 14000,
  },
  {
    id: "two-60",
    category: "granny-flat",
    categoryLabel: "Granny flat",
    name: "ARQO Two 60",
    shortLabel: "Two 60",
    areaLabel: "60 m²",
    areaSqm: 60,
    summary: "2-bed granny flat",
    state: "NSW",
    spec: "2 bed · 1 bath",
    price: 199900,
    image: "/media/2026/10/balma-01-living-1536x878.webp",
    imageAlt: "ARQO Two 60 architectural render — 2-bed granny flat",
    defaultWeeklyRent: 550,
    defaultOtherCosts: 15000,
  },
  {
    id: "two-60-dual",
    category: "granny-flat",
    categoryLabel: "Granny flat",
    name: "ARQO Two 60 Dual",
    shortLabel: "Two 60 Dual",
    areaLabel: "60 m²",
    areaSqm: 60,
    summary: "2-bed, 2-bath for sharers",
    state: "NSW",
    spec: "2 bed · 2 bath",
    price: 214900,
    image: "/media/2026/10/balma-10-bedroom-1536x878.webp",
    imageAlt: "ARQO Two 60 Dual architectural render — 2-bed, 2-bath for sharers",
    defaultWeeklyRent: 620,
    defaultOtherCosts: 15000,
  },
];

export const RANGE_TAGS = [
  "Up to 60 m² in NSW",
  "Design & drafting",
  "Approvals managed",
  "Fixed-price HIA contract",
];

export const TWO_60_HIGHLIGHTS = [
  "Separate entry and private decks for each bedroom",
  "Both bedrooms fit a queen bed",
  "Ensuite plus main bathroom",
  "Provision for a separate electricity sub-meter",
];

export const TWO_60_AREA_SCHEDULE = [
  { label: "Bedroom 1 + ensuite", area: "20.0 m²", total: false },
  { label: "Kitchen · living", area: "20.0 m²", total: false },
  { label: "Bedroom 2 + bathroom", area: "20.0 m²", total: false },
  { label: "Internal total", area: "60.0 m²", total: true },
  { label: "Decks & porch", area: "16.8 m²", total: false },
];

export const TWO_60_STYLES: StyleOption[] = [
  {
    id: "scandinavian",
    name: "Scandinavian",
    description: "Charcoal vertical cladding, steep black gable, timber posts",
    delta: 0,
    image: "/media/2025/01/5BR_Op_A-1536x864.webp",
    imageAlt: "Scandinavian style shown on the ARQO Two 70 concept render",
  },
  {
    id: "traditional",
    name: "Traditional",
    description: "White weatherboard, hipped roof, verandah",
    delta: 6900,
    image: "/media/2025/01/Maldives_EXT02_1BR-Entrance_Carl-Williams-Visualisation_01-1536x1152.webp",
    imageAlt: "Traditional architectural elevation concept render",
  },
  {
    id: "a-frame",
    name: "A-frame",
    description: "Three steep A-frames with glazed gables",
    delta: 8900,
    image: "/media/2026/10/balma-03-living-wide-1536x878.webp",
    imageAlt: "A-frame pitched timber interior concept render",
  },
];

export const TWO_60_INCLUSIONS: InclusionOption[] = [
  {
    id: "core",
    name: "Core",
    description: "Rental-ready: vinyl plank, split AC",
    delta: 0,
  },
  {
    id: "plus",
    name: "Plus",
    description: "Stone tops, tiled to ceiling",
    delta: 12900,
  },
];

export const SITE_CHECK_STEPS = [
  {
    num: "01",
    title: "Access",
    body: "Side access and how materials and trades reach the back of the block.",
  },
  {
    num: "02",
    title: "How it will live",
    body: "Rental comparables for your street, or family access, privacy and distance between the two homes.",
  },
  {
    num: "03",
    title: "Site costs",
    body: "Foundations, drainage, sewer and services, and approvals: flagged up front, never a surprise later.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Check the backyard",
    body: "Access, privacy, drainage and shared space, free.",
  },
  {
    num: "02",
    title: "Plan how it will live",
    body: "Layout, kitchen, private entry and outdoor space for family or tenants.",
  },
  {
    num: "03",
    title: "Agree the scope",
    body: "A written, site-specific fixed price, inclusions, connections and approval path.",
  },
  {
    num: "04",
    title: "Build around your home",
    body: "Access, deliveries and trades planned around the house you live in.",
  },
  {
    num: "05",
    title: "Walk through together",
    body: "Finishes, services, keys, manuals, occupation certificate and any open items.",
  },
  {
    num: "06",
    title: "Settle in with aftercare",
    body: "Keep your handover pack; report anything through your project portal.",
  },
];

export const NSW_RULE_STATS = [
  {
    value: "450 m²",
    label: "Minimum lot size",
    body: "Minimum lot size for complying development (CDC).",
  },
  {
    value: "60 m²",
    label: "Max floor area",
    body: "Usual maximum floor area in residential zones.",
  },
  {
    value: "1 + 1",
    label: "One lot, two homes",
    body: "One main house and one granny flat per lot; it can’t be subdivided off.",
  },
  {
    value: "Anyone",
    label: "Who can live there",
    body: "Can live in it: family, tenants or you.",
  },
];

export const NSW_APPROVAL_STEPS = [
  {
    num: "01",
    title: "Site check",
    body: "Lot size, zoning, setbacks, sewer, easements, flood and bushfire maps.",
  },
  {
    num: "02",
    title: "CDC in weeks, not months",
    body: "If your lot meets the Housing SEPP standards, a private certifier or council issues a complying development certificate.",
  },
  {
    num: "03",
    title: "DA if needed",
    body: "Under 450 m², heritage, flood or bushfire lots go to council as a development application. We manage it.",
  },
  {
    num: "04",
    title: "Build & occupation certificate",
    body: "Inspections during the build, then an occupation certificate before anyone moves in.",
  },
];

export function formatAUD(amount: number): string {
  return "$" + Math.round(amount).toLocaleString("en-AU");
}
