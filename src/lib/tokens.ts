/**
 * Design tokens — the single source of truth for colour.
 * The same values are mirrored as CSS custom properties in globals.css
 * and consumed by Three.js materials, lights and shaders.
 *
 * Balance target: 70% Ink Navy · 25% Pearl White · 5% Electric Coral.
 */
export const colors = {
  ink: "#141B2A", // primary — backgrounds, 3D environments, dark surfaces
  pearl: "#F4F1EA", // secondary — typography, light surfaces
  coral: "#FF5A4E", // accent — interaction, milestones, light accents

  // tonal derivatives (mixes of the three, never new hues)
  inkDeep: "#0D121D",
  inkRaised: "#1C2537",
  inkLine: "#2A3449",
  pearlDim: "#C9C5BD",
  pearlMist: "#E7E2D8",
  coralSoft: "#FF8A80",
} as const;

export type ColorToken = keyof typeof colors;

export const motion = {
  ease: [0.22, 1, 0.36, 1] as const, // "expo-out" feel used across Motion + GSAP
  gsapEase: "expo.out",
  durations: { fast: 0.25, base: 0.6, slow: 1.1 },
} as const;
