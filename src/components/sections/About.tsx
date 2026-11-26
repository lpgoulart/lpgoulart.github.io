"use client";

import { aboutFacets, principles, profile } from "@/content/profile";
import { ui, useUI } from "@/lib/store";
import { Eyebrow, Reveal, RevealWords } from "@/components/ui/Reveal";

/**
 * About — the camera orbits the workspace. Each card corresponds to a
 * physical object on the desk; hovering/focusing a card lights that
 * object and turns the camera towards it (and vice versa).
 */
export default function About() {
  const active = useUI((s) => s.aboutFacet);

  return (
    <section id="about" aria-label="About" className="chapter theme-dark relative min-h-[170vh] py-28 md:py-40">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <div className="md:sticky md:top-32 md:col-span-5 md:self-start">
          <Eyebrow index="01" label="The mind behind the code" />
          <RevealWords
            as="h2"
            text="Systems thinking, with a soft spot for interfaces."
            italicWords={["soft"]}
            className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-tight"
          />
          <div className="mt-8 space-y-4 text-[var(--fg-muted)] md:text-lg md:leading-relaxed">
            {profile.summary.map((p, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <ul className="mt-10 space-y-2 border-l border-coral/60 pl-5 font-display text-2xl italic">
              {principles.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-[45vh]">
          <p className="eyebrow mb-5 text-[var(--fg-muted)]">
            <span className="hidden md:inline" data-gl-only>Hover the desk or a card · </span>Four facets
          </p>
          <ul className="space-y-4">
            {aboutFacets.map((f, i) => {
              const on = active === f.id;
              return (
                <Reveal key={f.id} delay={0.06 * i}>
                  <li>
                    <button
                      id={`facet-${f.id}`}
                      type="button"
                      onPointerEnter={() => ui.set({ aboutFacet: f.id })}
                      onPointerLeave={() => ui.set({ aboutFacet: null })}
                      onFocus={() => ui.set({ aboutFacet: f.id })}
                      onBlur={() => ui.set({ aboutFacet: null })}
                      aria-pressed={on}
                      className={`glass w-full rounded-2xl p-6 text-left transition-all duration-500 ${
                        on ? "border-coral/70 bg-ink-raised/80 md:-translate-x-3" : ""
                      }`}
                    >
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-2xl md:text-3xl">{f.title}</span>
                        <span className={`font-mono text-xs transition-colors ${on ? "text-coral" : "text-[var(--fg-muted)]"}`}>0{i + 1}</span>
                      </span>
                      <span className="mt-3 block text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">{f.body}</span>
                    </button>
                  </li>
                </Reveal>
              );
            })}
          </ul>
          <Reveal delay={0.1}>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {profile.languages.map((l) => (
                <div key={l.name} className="flex justify-between border-b border-[var(--line)] py-2">
                  <dt>{l.name}</dt>
                  <dd className="text-[var(--fg-muted)]">{l.level}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
