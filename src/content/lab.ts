/** Creative Lab — experiments, research and side projects (from the CV). */
export type LabItem = {
  id: string;
  title: string;
  kind: string;
  body: string;
  href?: string;
  shape: "arm" | "grid" | "helix" | "orb" | "page";
};

export const lab: LabItem[] = [
  {
    id: "omaf",
    title: "OMAF",
    kind: "Award · Hardware",
    body: "Órtese Microcontrolada para Auxílio Fisioterápico — a microcontrolled orthosis to support physiotherapy.",
    shape: "arm",
  },
  {
    id: "smells",
    title: "Code-smell detector",
    kind: "Research · Static analysis",
    body: "Scientific initiation work on automatic detection of code smells through static analysis.",
    shape: "grid",
  },
  {
    id: "digisifilis",
    title: "DigiSífilis",
    kind: "Award · Health tech",
    body: "A platform supporting syphilis treatment.",
    shape: "helix",
  },
  {
    id: "blog",
    title: "dev-improve",
    kind: "Writing",
    body: "A blog about getting better at the craft.",
    href: "https://dev-improve.netlify.app",
    shape: "page",
  },
  {
    id: "thats-me",
    title: "thats-me",
    kind: "Previous portfolio",
    body: "The earlier version of this journey.",
    href: "https://thats-me.netlify.app",
    shape: "orb",
  },
];
