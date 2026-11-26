/**
 * Technology constellation. `links` connect a technology to real
 * roles (journey ids) or projects (project slugs) where it was used.
 * Project stacks list only what was detectable from the live builds —
 * add the rest as you confirm them.
 */
export type TechGroup = "core" | "frameworks" | "platform" | "craft";

export type Tech = {
  id: string;
  name: string;
  group: TechGroup;
  level: 1 | 2 | 3; // 3 = daily driver, 1 = working knowledge
  links: string[];
};

export const groups: Record<TechGroup, { label: string; blurb: string }> = {
  core: { label: "Core web", blurb: "The languages everything else stands on." },
  frameworks: { label: "Frameworks", blurb: "Production UI at scale." },
  platform: { label: "Platform & back-end", blurb: "Growing towards robust full-stack work." },
  craft: { label: "Craft & process", blurb: "How the work gets shipped." },
};

export const stack: Tech[] = [
  { id: "ts", name: "TypeScript", group: "core", level: 3, links: ["cesar", "ironpace"] },
  { id: "js", name: "JavaScript", group: "core", level: 3, links: ["nefroatlas", "freelance", "adoggato"] },
  { id: "html", name: "HTML", group: "core", level: 3, links: ["nefroatlas", "primeiro-ato", "grotta"] },
  { id: "css", name: "CSS / Less", group: "core", level: 3, links: ["nefroatlas", "ale-melo", "grotta"] },

  { id: "angular", name: "Angular", group: "frameworks", level: 3, links: ["cesar", "esig", "imd"] },
  { id: "react", name: "React", group: "frameworks", level: 3, links: ["cesar", "ironpace"] },
  { id: "next", name: "Next.js", group: "frameworks", level: 2, links: ["ironpace"] },
  { id: "vue", name: "Vue", group: "frameworks", level: 2, links: [] },
  { id: "vite", name: "Vite", group: "frameworks", level: 2, links: ["primeiro-ato", "ale-melo", "grotta", "adoggato"] },
  { id: "nativescript", name: "NativeScript", group: "frameworks", level: 1, links: ["esig"] },

  { id: "node", name: "Node.js", group: "platform", level: 1, links: ["primeiro-ato"] },
  { id: "django", name: "Django", group: "platform", level: 1, links: [] },
  { id: "mendix", name: "Mendix", group: "platform", level: 2, links: ["cesar"] },
  { id: "pwa", name: "PWA / Offline", group: "platform", level: 2, links: ["ironpace", "adoggato"] },
  { id: "deploy", name: "Vercel · Netlify", group: "platform", level: 2, links: ["ironpace", "ale-melo", "grotta", "adoggato"] },

  { id: "git", name: "Git", group: "craft", level: 3, links: ["cesar", "imd", "esig"] },
  { id: "review", name: "Code review", group: "craft", level: 3, links: ["cesar"] },
  { id: "scrum", name: "Scrum", group: "craft", level: 2, links: ["cesar", "imd"] },
  { id: "i18n", name: "i18n", group: "craft", level: 2, links: ["ironpace", "primeiro-ato", "grotta"] },
  { id: "static-analysis", name: "Static analysis", group: "craft", level: 1, links: ["code-smells"] },
];
