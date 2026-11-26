/**
 * Featured projects. Descriptions summarise what each live site shows
 * publicly. Fields marked `EDIT:` are placeholders — replace them with
 * your own account of the work. `outcomes` stays empty until you have
 * real numbers: empty lists are simply not rendered.
 */
export type ArchNode = {
  id: string;
  label: string;
  detail: string;
  x: number; // 0..100 layout coords for the diagram
  y: number;
  kind: "client" | "core" | "data" | "edge";
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  status: "In development" | "Live";
  featured?: boolean;
  live: string;
  repo?: string;
  language: string;
  overview: string;
  role: string[];
  stack: string[];
  highlights: { title: string; body: string }[];
  challenges: { challenge: string; solution: string }[];
  outcomes: string[];
  architecture: { nodes: ArchNode[]; edges: [string, string][] };
  screens: { desktop: string; tablet: string; mobile: string; extra?: string };
  /** 3D installation motif used in the gallery */
  motif: "pace" | "stage" | "pulse" | "cliff" | "home";
};

export const projects: Project[] = [
  {
    slug: "ironpace",
    name: "IronPacer",
    tagline: "Know your finish line before race day.",
    category: "Training platform · Triathlon",
    year: "2026",
    status: "In development",
    featured: true,
    live: "https://ironpace-delta.vercel.app/",
    language: "EN · PT",
    overview:
      "A training companion for long-course triathletes. Every swim, ride and run becomes a projected finish time for any distance — from Super Sprint to the full 140.6 — alongside weekly planning, training-load tracking, crews that train together and a coach mode for building multi-week plans.",
    role: ["EDIT: Product design", "EDIT: Front-end & app architecture", "EDIT: Landing site"],
    stack: ["Next.js (landing)", "TypeScript", "PWA · offline-first", "i18n (EN/PT)"],
    highlights: [
      {
        title: "Finish-time prediction",
        body: "Sessions are projected to race distance with a per-discipline fatigue curve and compared against pro, average and cutoff splits.",
      },
      {
        title: "Training load",
        body: "Fitness, fatigue and form over the last six weeks, surfaced as a single readiness signal.",
      },
      {
        title: "Crews & coach mode",
        body: "Friends feed, rankings and shared sessions — plus coach tooling to plan for athletes.",
      },
      {
        title: "Offline-first",
        body: "Built to keep logging at the pool or on a long ride with no signal, installable on the phone.",
      },
    ],
    challenges: [
      {
        challenge: "Turning raw sessions into one honest answer: ‘am I on pace?’",
        solution: "A predictor that normalises each discipline to race distance and shows the gap to the goal split by split, instead of a single opaque number.",
      },
      {
        challenge: "Dense data on a small screen during hard training.",
        solution: "‘Calm screens for hard training’: a restrained palette, large numerals and one primary metric per card.",
      },
    ],
    outcomes: [],
    architecture: {
      nodes: [
        { id: "app", label: "Installable app", detail: "Offline-first client used at the pool, on the bike and on the run.", x: 12, y: 50, kind: "client" },
        { id: "log", label: "Session log", detail: "Swim, bike, run and strength sessions stored locally first.", x: 36, y: 22, kind: "data" },
        { id: "predict", label: "Predictor", detail: "Projects sessions to any race distance using per-discipline fatigue curves.", x: 60, y: 22, kind: "core" },
        { id: "load", label: "Training load", detail: "Fitness · fatigue · form → readiness.", x: 60, y: 50, kind: "core" },
        { id: "plan", label: "Weekly plan", detail: "Goal pacing turned into the week ahead.", x: 60, y: 78, kind: "core" },
        { id: "social", label: "Crews & coaches", detail: "Feeds, rankings, shared sessions and coach-built plans.", x: 86, y: 50, kind: "edge" },
      ],
      edges: [["app", "log"], ["log", "predict"], ["log", "load"], ["predict", "plan"], ["load", "plan"], ["plan", "social"], ["predict", "social"], ["app", "plan"]],
    },
    screens: {
      desktop: "/projects/ironpace-desktop.jpg",
      tablet: "/projects/ironpace-tablet.jpg",
      mobile: "/projects/ironpace-mobile.jpg",
      extra: "/projects/ironpace-desktop-2.jpg",
    },
    motif: "pace",
  },
  {
    slug: "primeiro-ato",
    name: "Primeiro Ato",
    tagline: "Every great story begins in the first act.",
    category: "Dance school · Website & portals",
    year: "EDIT: year",
    status: "Live",
    live: "https://lpgoulart.github.io/primeiro-ato-dance-studio/",
    language: "PT · EN",
    overview:
      "Website for a dance school with 21 years of history — ballet, jazz, contemporary, hip hop, K-pop and heels — with class schedules, events, a free trial-class flow, and entry points to a student portal and a management area.",
    role: ["EDIT: Design", "EDIT: Front-end development"],
    stack: ["Vite build", "i18n (PT/EN)", "GitHub Pages"],
    highlights: [
      { title: "Theatrical art direction", body: "Stage-light beams and an editorial serif turn the school's name into the visual concept." },
      { title: "Conversion path", body: "Trial-class CTA repeated at the moments of highest intent: hero, modalities and footer." },
      { title: "Beyond the brochure", body: "Student portal and management area linked from the same system." },
    ],
    challenges: [
      {
        challenge: "Six modalities, every age group, one page.",
        solution: "A modality marquee and age/level grouping keep the offer scannable without a dense table.",
      },
    ],
    outcomes: [],
    architecture: {
      nodes: [
        { id: "site", label: "Public site", detail: "Story, modalities, schedules, events.", x: 18, y: 50, kind: "client" },
        { id: "trial", label: "Trial class", detail: "Lead capture for the free first class.", x: 50, y: 22, kind: "core" },
        { id: "student", label: "Student portal", detail: "Area for enrolled students.", x: 50, y: 50, kind: "core" },
        { id: "admin", label: "Management", detail: "Back-office for the school.", x: 50, y: 78, kind: "core" },
        { id: "api", label: "API", detail: "Shared service behind portal and management.", x: 84, y: 50, kind: "data" },
      ],
      edges: [["site", "trial"], ["site", "student"], ["student", "api"], ["admin", "api"], ["trial", "api"]],
    },
    screens: {
      desktop: "/projects/primeiro-ato-desktop.jpg",
      tablet: "/projects/primeiro-ato-tablet.jpg",
      mobile: "/projects/primeiro-ato-mobile.jpg",
      extra: "/projects/primeiro-ato-desktop-2.jpg",
    },
    motif: "stage",
  },
  {
    slug: "ale-melo",
    name: "Dra. Alessandra Melo",
    tagline: "Hormonal balance, care that stays with you.",
    category: "Healthcare · Practice site & patient portal",
    year: "EDIT: year",
    status: "Live",
    live: "https://ale-melo-endocrino.vercel.app/",
    language: "PT",
    overview:
      "Site for an endocrinologist covering diabetes, thyroid, obesity and hormonal health — in-person and teleconsultation booking, plus a patient portal with medication reminders and guidance between appointments.",
    role: ["EDIT: Design", "EDIT: Front-end development"],
    stack: ["Vite build", "Vercel"],
    highlights: [
      { title: "Warm clinical tone", body: "Soft rosé palette and an elegant serif make a medical site feel human, not sterile." },
      { title: "Portal preview in the hero", body: "Next appointment and medication reminders shown in-context, so patients understand the portal before signing in." },
      { title: "Specialties at a glance", body: "Eight areas of care presented as a calm, scrollable index." },
    ],
    challenges: [
      {
        challenge: "Explaining a patient portal to people who may not be tech-savvy.",
        solution: "Show, don't tell: live-looking reminder cards in the hero and a ‘simple to use’ promise next to the CTA.",
      },
    ],
    outcomes: [],
    architecture: {
      nodes: [
        { id: "site", label: "Practice site", detail: "About, specialties, booking.", x: 18, y: 50, kind: "client" },
        { id: "book", label: "Booking", detail: "In-person or teleconsultation.", x: 50, y: 28, kind: "core" },
        { id: "portal", label: "Patient portal", detail: "Guidance, questions and follow-up between visits.", x: 50, y: 72, kind: "core" },
        { id: "remind", label: "Reminders", detail: "Medication schedule notifications.", x: 84, y: 72, kind: "edge" },
      ],
      edges: [["site", "book"], ["site", "portal"], ["portal", "remind"], ["book", "portal"]],
    },
    screens: {
      desktop: "/projects/ale-melo-desktop.jpg",
      tablet: "/projects/ale-melo-tablet.jpg",
      mobile: "/projects/ale-melo-mobile.jpg",
      extra: "/projects/ale-melo-desktop-2.jpg",
    },
    motif: "pulse",
  },
  {
    slug: "grotta",
    name: "Grotta Palazzese",
    tagline: "A hotel on the edge of the cliff.",
    category: "Hospitality · Immersive multilingual site",
    year: "EDIT: year",
    status: "Live",
    live: "https://grottapalazzese.vercel.app/",
    language: "EN · IT · PT",
    overview:
      "An immersive site for a cliff-top hotel in Polignano a Mare. Scrolling becomes a descent — from the sky, past the suites and the cliff face, down to the restaurant inside a sea cave — with a second beach hotel, three restaurants and events.",
    role: ["EDIT: Concept & design", "EDIT: Front-end development"],
    stack: ["Vite build", "i18n (EN/IT/PT)", "Vercel"],
    highlights: [
      { title: "Scroll as descent", body: "An altitude rail (24 m → sea level) turns navigation into a physical journey through the property." },
      { title: "Two hotels, one coastline", body: "Parallel storytelling for the cliff hotel and the beach hotel without diluting either." },
      { title: "Three languages", body: "English, Italian and Portuguese from the same content model." },
    ],
    challenges: [
      {
        challenge: "Conveying the drama of a place that is literally vertical.",
        solution: "Map scroll depth to altitude, with level labels (Sky, Suites, Cliff, Grotta) as wayfinding.",
      },
    ],
    outcomes: [],
    architecture: {
      nodes: [
        { id: "sky", label: "Sky · 24 m", detail: "Arrival and brand moment.", x: 50, y: 10, kind: "client" },
        { id: "suites", label: "Suites", detail: "Rooms above the sea.", x: 50, y: 36, kind: "core" },
        { id: "cliff", label: "Cliff", detail: "History of the cave.", x: 50, y: 62, kind: "core" },
        { id: "grotta", label: "Grotta · sea level", detail: "Dinner inside the cave.", x: 50, y: 88, kind: "data" },
        { id: "beach", label: "Beach hotel", detail: "Second property, parallel story.", x: 85, y: 50, kind: "edge" },
        { id: "book", label: "Booking", detail: "Availability and tables.", x: 15, y: 50, kind: "edge" },
      ],
      edges: [["sky", "suites"], ["suites", "cliff"], ["cliff", "grotta"], ["suites", "beach"], ["book", "suites"], ["book", "grotta"]],
    },
    screens: {
      desktop: "/projects/grotta-desktop.jpg",
      tablet: "/projects/grotta-tablet.jpg",
      mobile: "/projects/grotta-mobile.jpg",
      extra: "/projects/grotta-desktop-2.jpg",
    },
    motif: "cliff",
  },
  {
    slug: "adoggato",
    name: "adoggato",
    tagline: "A home near you.",
    category: "Social impact · Pet adoption platform",
    year: "EDIT: year",
    status: "Live",
    live: "https://adoggato.vercel.app/",
    language: "PT",
    overview:
      "A platform for animal-protection NGOs to show the dogs and cats waiting for a home. Adopters pick their state, browse pets with their stories, and tap ‘I want to adopt’ — a short form that opens WhatsApp with a ready message to the NGO. NGOs register pets from their phone in minutes.",
    role: ["EDIT: Product design", "EDIT: Front-end development"],
    stack: ["Vite build", "PWA manifest", "Vercel"],
    highlights: [
      { title: "Five steps to a hug", body: "Choose a friend → tap adopt → talk to the NGO → meet → take home." },
      { title: "WhatsApp hand-off", body: "Interest goes straight to the NGO's WhatsApp with the message pre-written." },
      { title: "Mobile-first for NGOs", body: "Pet registration designed for volunteers on their phones." },
    ],
    challenges: [
      {
        challenge: "NGOs have no time for another dashboard.",
        solution: "Meet them where they already work: leads arrive in WhatsApp, not in a new inbox.",
      },
    ],
    outcomes: [],
    architecture: {
      nodes: [
        { id: "adopter", label: "Adopter", detail: "Browses by state, saves favourites.", x: 14, y: 30, kind: "client" },
        { id: "ngo", label: "NGO volunteer", detail: "Registers pets from the phone.", x: 14, y: 74, kind: "client" },
        { id: "catalog", label: "Pet catalogue", detail: "Pets, photos and stories by region.", x: 50, y: 52, kind: "data" },
        { id: "form", label: "Adoption form", detail: "Under a minute to complete.", x: 74, y: 28, kind: "core" },
        { id: "wa", label: "WhatsApp", detail: "Pre-filled message to the NGO.", x: 88, y: 60, kind: "edge" },
      ],
      edges: [["adopter", "catalog"], ["ngo", "catalog"], ["catalog", "form"], ["form", "wa"], ["wa", "ngo"]],
    },
    screens: {
      desktop: "/projects/adoggato-desktop.jpg",
      tablet: "/projects/adoggato-tablet.jpg",
      mobile: "/projects/adoggato-mobile.jpg",
      extra: "/projects/adoggato-desktop-2.jpg",
    },
    motif: "home",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
