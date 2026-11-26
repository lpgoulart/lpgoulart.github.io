/**
 * Personal content — edit freely. Everything here comes from the CV
 * unless marked `EDIT:`; those are placeholders waiting for your words.
 */
export const profile = {
  name: "Leonardo Goulart",
  shortName: "Leonardo",
  role: "Software Engineer",
  headline: "Front-end engineer turning research, robotics roots and product thinking into calm, precise interfaces.",
  location: "Manaus, Amazonas — Brazil",
  currently: "Software Engineer at CESAR",
  email: "leonardo@roffor.com.br",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lpgoulart" },
    { label: "GitHub", href: "https://github.com/lpgoulart" },
    { label: "Blog", href: "https://dev-improve.netlify.app" },
  ],
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Full professional" },
    { name: "Spanish", level: "Elementary" },
    { name: "Italian", level: "Elementary" },
  ],
  summary: [
    "I started with circuits and servo motors — a Mechatronics Technician degree from Fundação Nokia — and moved into software through a bachelor's in Information Technology at UFRN.",
    "Since 2021 I've been a Software Engineer at CESAR, improving web applications for clients such as HP, Petrobras, LG and Jabil. Before that I built research platforms for medical education and IoT network management.",
  ],
} as const;

/** Workspace objects in the About scene — each maps to a 3D object id. */
export const aboutFacets = [
  {
    id: "arm",
    title: "Roots in mechatronics",
    body: "Robotics taught me to think in systems: inputs, feedback, failure modes. OMAF, a microcontrolled orthosis for physiotherapy, was an award-winning early project.",
  },
  {
    id: "monitor",
    title: "Interface craft",
    body: "Angular, React and Vue in production. I care about readable components, reviewed code and UIs that feel inevitable rather than clever.",
  },
  {
    id: "books",
    title: "Research mindset",
    body: "Published work on NefroAtlas, a continuing-education platform for nephrology, and research on static analysis for code-smell detection.",
  },
  {
    id: "globe",
    title: "Four languages",
    body: "Portuguese native, full-professional English, elementary Spanish and Italian — remote-first collaboration with global teams.",
  },
] as const;

export type AboutFacetId = (typeof aboutFacets)[number]["id"];

export const principles = [
  "Clarity beats cleverness.",
  "Ship small, review everything.",
  "Interfaces are systems, not screens.",
] as const;
