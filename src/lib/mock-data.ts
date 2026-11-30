import { images } from "./images";

export type BookingStatus = "Pending" | "Confirmed" | "In Progress" | "Completed" | "Cancelled";

export type Service = {
  id: string;
  title: string;
  short: string;
  lead: string;
  image: string;
  included: string[];
  products: string[];
  duration: string;
  bestFor: string;
  faq: { q: string; a: string }[];
};

export type Package = {
  id: string;
  title: string;
  services: string[];
  duration: string;
  popular?: boolean;
  description: string;
};

export type Aircraft = {
  id: string;
  type: string;
  makeModel: string;
  tail: string;
  size?: string;
};

export type SavedLocation = {
  id: string;
  airport: string;
  fbo: string;
  notes: string;
};

export type Booking = {
  id: string;
  reference: string;
  serviceIds: string[];
  packageId?: string;
  aircraftId: string;
  aircraftLabel: string;
  airport: string;
  fbo: string;
  date: string;
  timeSlot: string;
  status: BookingStatus;
  notes?: string;
  team?: string;
};

export type Review = {
  id: string;
  name: string;
  quote: string;
  rating: number;
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  group: "Today" | "Earlier";
  read: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  password: string;
};

export const CONTACT = {
  phone: "+(123)456-7890",
  phoneHref: "tel:+1234567890",
  email: "info@briosodetailllc.com",
  emailHref: "mailto:info@briosodetailllc.com",
  address: "ABC St, XYZ City, USA",
  mapsHref: "https://maps.google.com/?q=ABC+St,+XYZ+City,+USA",
  copyright: "© 2026 Brioso Detail LLC",
  tagline: "Perfection in Every Detail.",
};

export const AIRPORTS = [
  {
    code: "VNY",
    name: "Van Nuys Airport",
    image: images.airportVny,
  },
  {
    code: "BUR",
    name: "Hollywood Burbank Airport",
    image: images.airportBur,
  },
  {
    code: "CMA",
    name: "Camarillo Airport",
    image: images.airportCma,
  },
] as const;

export const AIRCRAFT_TYPES = [
  "Light Jet",
  "Midsize",
  "Super-Midsize",
  "Large Cabin",
  "Turboprop",
  "Helicopter",
  "Other",
] as const;

export const TIME_SLOTS = ["Morning", "Midday", "Afternoon", "Evening"] as const;

export const seedUser: User = {
  id: "u1",
  name: "Michael Carter",
  email: "michael.carter@example.com",
  phone: "+1 (310) 555-0142",
  company: "Pacific Sky Aviation",
  password: "demo1234",
};

export const seedAircraft: Aircraft[] = [
  {
    id: "a1",
    type: "Large Cabin",
    makeModel: "Gulfstream G450",
    tail: "N123AB",
    size: "Large cabin",
  },
  {
    id: "a2",
    type: "Midsize",
    makeModel: "Cessna Citation XLS",
    tail: "N456CD",
    size: "Midsize",
  },
];

export const seedLocations: SavedLocation[] = [
  {
    id: "l1",
    airport: "VNY",
    fbo: "Signature Flight Support",
    notes: "Hangar 14, north ramp",
  },
  {
    id: "l2",
    airport: "BUR",
    fbo: "Atlantic Aviation",
    notes: "Transient ramp B",
  },
];

const processFaq = (service: string) => [
  {
    q: `How long does ${service.toLowerCase()} take?`,
    a: "Duration depends on aircraft size and condition. We confirm a precise window after reviewing your aircraft details.",
  },
  {
    q: "Do you work at my hangar?",
    a: "Yes. We routinely detail at FBOs and private hangars across VNY, BUR, and CMA.",
  },
  {
    q: "Are your products aviation-approved?",
    a: "We use aviation-grade products selected for safety on high-value aircraft surfaces and finishes.",
  },
];

export const services: Service[] = [
  {
    id: "interior",
    title: "Interior Cleaning",
    short: "Complete cabin vacuum, wipe-down, wood shine, windows & galley.",
    lead: "A complete cabin cleaning that restores every surface your passengers see and touch — vacuum, wipe-down, wood polish, windows, and galley.",
    image: images.serviceInterior,
    included: [
      "Full cabin vacuum",
      "Wipe-down of all surfaces",
      "Shine polish of wood surfaces",
      "Window and galley cleaning",
      "Touch-point sanitizing",
    ],
    products: ["GRANITIZE XC-11 pink shine"],
    duration: "3–5 hours",
    bestFor: "Pre-flight presentation and routine cabin refresh",
    faq: processFaq("Interior Cleaning"),
  },
  {
    id: "exterior",
    title: "Exterior Cleaning",
    short: "Aviation-approved dry wash from top to bottom, belly & gear degrease.",
    lead: "Dry wash of the entire exterior using aviation-approved products, with degreasing of belly and gear areas for a showroom finish.",
    image: images.serviceExterior,
    included: [
      "Full exterior dry wash",
      "Top-to-bottom surface cleaning",
      "Belly and gear degreasing",
      "Leading edge attention",
      "Final rinse-free wipe",
    ],
    products: ["XG5 blue cleaning solution", "XE3-G exterior degreaser", "GRANITIZE cleaning line"],
    duration: "4–7 hours",
    bestFor: "Ramp-ready gloss and contaminant removal",
    faq: processFaq("Exterior Cleaning"),
  },
  {
    id: "leather",
    title: "Leather Cleaning",
    short: "Clean and condition seats to keep leather soft and protected.",
    lead: "Careful cleaning of all leather seats with conditioning that keeps leather soft, supple, and protected for the long haul.",
    image: images.serviceLeather,
    included: [
      "Leather seat cleaning",
      "Conditioning treatment",
      "Stitch and seam care",
      "Armrest and bolster attention",
    ],
    products: ["Leather conditioner"],
    duration: "2–4 hours",
    bestFor: "Preserving premium cabin leather",
    faq: processFaq("Leather Cleaning"),
  },
  {
    id: "carpet",
    title: "Carpet Cleaning",
    short: "Deep extraction removing dirt and stains from cabin carpets.",
    lead: "Carpet extraction that lifts deep dirt and stains, restoring cabin carpets to a fresh, even appearance.",
    image: images.serviceCarpet,
    included: [
      "Deep carpet extraction",
      "Stain treatment",
      "Edge and aisle attention",
      "Dry-time planning",
    ],
    products: ["Aviation carpet extraction chemistry"],
    duration: "2–3 hours",
    bestFor: "High-traffic cabin floors",
    faq: processFaq("Carpet Cleaning"),
  },
  {
    id: "brightwork",
    title: "Paint & Brightwork",
    short: "Paint polish, chrome and metal brightwork, paint protection.",
    lead: "Paint polish, brightwork polish, and protection across chrome and metal surfaces for a precise, reflective finish.",
    image: images.serviceBrightwork,
    included: [
      "Paint polish",
      "Brightwork polish",
      "Chrome and metal polishing",
      "Paint protection application",
    ],
    products: ["XZILON X20-18 brightwork polish", "XZILON X20-15 paint protection polish"],
    duration: "4–8 hours",
    bestFor: "Show-quality exterior presentation",
    faq: processFaq("Paint & Brightwork"),
  },
  {
    id: "sealant",
    title: "Sealant & Wax Applications",
    short: "Lasting gloss and weather protection for exterior paint.",
    lead: "Exterior polishing wax and sealant for lasting gloss and protection from the elements.",
    image: images.serviceSealant,
    included: [
      "Surface preparation",
      "Sealant application",
      "Wax finishing",
      "Water-beading check",
    ],
    products: ["Aviation sealant", "Finishing wax"],
    duration: "3–5 hours",
    bestFor: "Longer-lasting paint protection",
    faq: processFaq("Sealant & Wax"),
  },
  {
    id: "boot",
    title: "Boot Treatment",
    short: "De-ice boot care to restore appearance and protect rubber.",
    lead: "Treatment and care of de-ice boots to restore appearance and protect the rubber surfaces.",
    image: images.serviceBoot,
    included: [
      "Boot cleaning",
      "Protective treatment",
      "Leading-edge inspection",
      "Finish restoration",
    ],
    products: ["De-ice boot protectant"],
    duration: "1–2 hours",
    bestFor: "Maintaining de-ice boot condition",
    faq: processFaq("Boot Treatment"),
  },
];

export const packages: Package[] = [
  {
    id: "pkg-interior",
    title: "Interior Detail",
    services: ["interior", "leather", "carpet"],
    duration: "5–8 hours",
    description: "Interior, leather, and carpet — cabin presentation top to bottom.",
  },
  {
    id: "pkg-exterior",
    title: "Exterior Detail",
    services: ["exterior", "brightwork"],
    duration: "6–10 hours",
    description: "Exterior cleaning with paint and brightwork polish.",
  },
  {
    id: "pkg-full",
    title: "Full Aircraft Detail",
    services: ["interior", "exterior", "leather", "carpet", "brightwork", "sealant"],
    duration: "1–2 days",
    popular: true,
    description: "Everything top to bottom, finished with sealant and wax.",
  },
];

export const seedBookings: Booking[] = [
  {
    id: "b1",
    reference: "BD-2026-0001",
    serviceIds: ["exterior", "brightwork"],
    packageId: "pkg-exterior",
    aircraftId: "a1",
    aircraftLabel: "Gulfstream G450 — N123AB",
    airport: "VNY",
    fbo: "Signature Flight Support",
    date: "2026-12-08",
    timeSlot: "Morning",
    status: "Confirmed",
    notes: "Hangar 14 access via north gate",
    team: "Crew Alpha",
  },
  {
    id: "b2",
    reference: "BD-2026-0002",
    serviceIds: ["interior", "leather"],
    aircraftId: "a2",
    aircraftLabel: "Cessna Citation XLS — N456CD",
    airport: "BUR",
    fbo: "Atlantic Aviation",
    date: "2026-12-14",
    timeSlot: "Afternoon",
    status: "Pending",
    team: "TBD",
  },
  {
    id: "b3",
    reference: "BD-2025-0148",
    serviceIds: ["interior", "exterior", "leather", "carpet", "brightwork", "sealant"],
    packageId: "pkg-full",
    aircraftId: "a1",
    aircraftLabel: "Gulfstream G450 — N123AB",
    airport: "CMA",
    fbo: "Channel Islands Aviation",
    date: "2026-10-22",
    timeSlot: "Morning",
    status: "Completed",
    team: "Crew Bravo",
  },
  {
    id: "b4",
    reference: "BD-2025-0132",
    serviceIds: ["boot"],
    aircraftId: "a2",
    aircraftLabel: "Cessna Citation XLS — N456CD",
    airport: "VNY",
    fbo: "Signature Flight Support",
    date: "2026-09-03",
    timeSlot: "Midday",
    status: "Cancelled",
    notes: "Weather delay — client cancelled",
  },
  {
    id: "b5",
    reference: "BD-2026-0003",
    serviceIds: ["sealant"],
    aircraftId: "a1",
    aircraftLabel: "Gulfstream G450 — N123AB",
    airport: "VNY",
    fbo: "Signature Flight Support",
    date: "2026-11-28",
    timeSlot: "Morning",
    status: "In Progress",
    team: "Crew Alpha",
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    name: "John Smith",
    quote:
      "Impeccable attention to every seam and surface. Our G450 looked factory-fresh before an international trip.",
    rating: 5,
  },
  {
    id: "r2",
    name: "Sarah Mitchell",
    quote:
      "Reliable, discreet, and aviation-grade. They understand how we operate around schedule changes.",
    rating: 5,
  },
  {
    id: "r3",
    name: "David Chen",
    quote:
      "The leather conditioning and brightwork polish were outstanding. Highly recommend for charter fleets.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "Where do you perform detailing?",
    a: "At your hangar or FBO across Van Nuys (VNY), Hollywood Burbank (BUR), and Camarillo (CMA).",
  },
  {
    q: "How far in advance should I book?",
    a: "We recommend 3–7 days for standard details. Full aircraft details may need additional scheduling.",
  },
  {
    q: "Do you provide fixed pricing?",
    a: "We provide custom quotes based on aircraft type, condition, and selected services.",
  },
  {
    q: "Are technicians background-checked?",
    a: "Yes. Our team follows strict safety, security, and hangar protocols for high-value aircraft.",
  },
  {
    q: "Can I request a recurring schedule?",
    a: "Absolutely. Flight departments often set monthly or pre-trip detailing cadences with us.",
  },
];

export const seedNotifications: AppNotification[] = [
  {
    id: "n1",
    title: "Booking confirmed",
    body: "BD-2026-0001 is confirmed for Dec 8 · Morning at VNY.",
    time: "9:12 AM",
    group: "Today",
    read: false,
  },
  {
    id: "n2",
    title: "Crew on site",
    body: "Crew Alpha has started sealant work on N123AB.",
    time: "8:40 AM",
    group: "Today",
    read: false,
  },
  {
    id: "n3",
    title: "Reminder",
    body: "Upcoming Citation XLS detail on Dec 14 at BUR.",
    time: "Yesterday",
    group: "Earlier",
    read: true,
  },
  {
    id: "n4",
    title: "Quote ready",
    body: "Your Full Aircraft Detail quote request was received.",
    time: "Mon",
    group: "Earlier",
    read: true,
  },
];

export const onboardingSlides = [
  {
    image: images.onboarding1,
    titleLight: "WE TAKE PRIDE IN",
    titleBold: "WHAT WE DO",
    body: "Premium interior and exterior detailing for private aircraft, delivered with precision.",
  },
  {
    image: images.onboarding2,
    titleLight: "SIX DISCIPLINES.",
    titleBold: "ONE STANDARD.",
    body: "From leather conditioning to paint protection, every surface gets expert care.",
  },
  {
    image: images.onboarding3,
    titleLight: "READY WHEN YOUR",
    titleBold: "AIRCRAFT IS.",
    body: "Book a detailing appointment at your hangar or airport in a few taps.",
  },
];

export function serviceById(id: string) {
  return services.find((s) => s.id === id);
}

export function packageById(id: string) {
  return packages.find((p) => p.id === id);
}

export function greetingForNow(name?: string) {
  const h = new Date().getHours();
  const part = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const first = name?.split(" ")[0] ?? "there";
  return `${part}, ${first}`;
}

export function nextBookingRef(existing: Booking[]) {
  const year = new Date().getFullYear();
  const nums = existing
    .map((b) => Number(b.reference.split("-").pop()))
    .filter((n) => !Number.isNaN(n));
  const next = (Math.max(0, ...nums) + 1).toString().padStart(4, "0");
  return `BD-${year}-${next}`;
}
