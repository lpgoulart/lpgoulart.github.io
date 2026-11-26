/** Chapter data (no Three.js import, safe for the main bundle). See journey.ts for the narrative map. */
export type SectionId =
  | "hero"
  | "about"
  | "education"
  | "experience"
  | "stack"
  | "projects"
  | "lab"
  | "contact";

export type Theme = "dark" | "light";

export type V3 = [number, number, number];

export type Chapter = {
  id: SectionId;
  index: string;
  label: string;
  title: string;
  theme: Theme;
  cam: [V3, V3]; // enter, settle
  look: [V3, V3];
};

export const chapters: Chapter[] = [
  { id: "hero", index: "00", label: "The Beginning", title: "Hero", theme: "dark",
    cam: [[-1.2, 1.9, 6.2], [-0.4, 2.05, 4.9]], look: [[-1.25, 1.25, 0], [-0.7, 1.15, 0]] },
  { id: "about", index: "01", label: "The Mind Behind the Code", title: "About", theme: "dark",
    cam: [[3.6, 1.9, 3.1], [-3.0, 2.3, 2.7]], look: [[0, 1.15, 0], [0, 1.0, -0.3]] },
  { id: "education", index: "02", label: "Foundations", title: "Education", theme: "light",
    cam: [[0, 2.8, -12], [2.2, 2.4, -21]], look: [[0, 1.6, -26], [-1, 1.8, -32]] },
  { id: "experience", index: "03", label: "Evolution", title: "Experience", theme: "dark",
    cam: [[-3, 2.4, -40], [2.6, 4.6, -57]], look: [[0, 2.2, -50], [0, 4.2, -68]] },
  { id: "stack", index: "04", label: "The Toolkit", title: "Tech Stack", theme: "dark",
    cam: [[0, 3.6, -76], [3.2, 3.3, -82]], look: [[0, 3, -90], [0, 3, -90]] },
  { id: "projects", index: "05", label: "Real-World Impact", title: "Projects", theme: "light",
    cam: [[-4.5, 2.3, -105], [4.5, 2.3, -106]], look: [[-3, 2, -118], [3, 2, -118]] },
  { id: "lab", index: "06", label: "Exploration", title: "Creative Lab", theme: "dark",
    cam: [[0, 2.6, -133], [-2.4, 2.1, -139]], look: [[0, 2, -145], [0.5, 2, -148]] },
  { id: "contact", index: "07", label: "The Next Chapter", title: "Contact", theme: "dark",
    cam: [[0, 2.2, -157], [0, 1.7, -161]], look: [[0, 3, -172], [0, 3.4, -172]] },
];

