/** Button class recipes — plain strings, importable from server and client components. */
const base =
  "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300";

export const buttonStyles = {
  primary: `${base} bg-coral text-ink hover:bg-pearl`,
  ghost: `${base} border border-[var(--line)] text-[var(--fg)] hover:border-coral hover:text-coral`,
  dark: `${base} bg-ink text-pearl hover:bg-coral hover:text-ink`,
};
