"use client";

import { groups, stack, type TechGroup } from "@/content/stack";
import { projects } from "@/content/projects";
import { experience } from "@/content/journey";
import { ui, useUI } from "@/lib/store";
import { Eyebrow, Reveal, RevealWords } from "@/components/ui/Reveal";

const nameFor = (id: string) => projects.find((p) => p.slug === id)?.name ?? experience.find((e) => e.id === id)?.org ?? id;

export default function Stack() {
  const hover = useUI((s) => s.hoverTech);
  const active = stack.find((t) => t.id === hover);

  return (
    <section id="stack" aria-label="Tech stack" className="chapter theme-dark relative min-h-[150vh] py-28 md:py-40">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:sticky md:top-28 md:col-span-5 md:self-start">
          <Eyebrow index="04" label="The toolkit" />
          <RevealWords
            text="Knowledge, connected to the work."
            italicWords={["connected"]}
            className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-tight"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-[var(--fg-muted)] md:text-lg">
              Every node is a tool; every line leads to a role or project where it was actually used. Hover a technology to trace it.
            </p>
          </Reveal>

          <div aria-live="polite" className="mt-8 min-h-[7.5rem] rounded-2xl border border-[var(--line)] p-5">
            {active ? (
              <>
                <p className="eyebrow text-coral">{groups[active.group].label}</p>
                <p className="mt-1 font-display text-3xl">{active.name}</p>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">
                  {active.links.length ? <>Used in {active.links.map(nameFor).join(" · ")}</> : "Studied and used in personal work."}
                </p>
              </>
            ) : (
              <p className="text-sm text-[var(--fg-muted)]">
                <span className="text-coral">●</span> projects &nbsp; <span className="text-pearl">■</span> roles &nbsp; — node size reflects depth of experience.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-6 md:col-span-6 md:col-start-7 md:pt-[30vh]">
          {(Object.keys(groups) as TechGroup[]).map((g, gi) => (
            <Reveal key={g} delay={gi * 0.06}>
              <div className="glass rounded-2xl p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-2xl">{groups[g].label}</h3>
                  <p className="text-xs text-[var(--fg-muted)]">{groups[g].blurb}</p>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {stack
                    .filter((t) => t.group === g)
                    .map((t) => (
                      <li key={t.id}>
                        <button
                          type="button"
                          onPointerEnter={() => ui.set({ hoverTech: t.id })}
                          onPointerLeave={() => ui.set({ hoverTech: null })}
                          onFocus={() => ui.set({ hoverTech: t.id })}
                          onBlur={() => ui.set({ hoverTech: null })}
                          className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                            hover === t.id ? "border-coral bg-coral text-ink" : "border-[var(--line)] hover:border-coral"
                          }`}
                        >
                          {t.name}
                          <span className="flex gap-0.5" aria-label={`Depth ${t.level} of 3`}>
                            {[1, 2, 3].map((l) => (
                              <span key={l} className={`h-1 w-1 rounded-full ${l <= t.level ? "bg-current" : "bg-current opacity-20"}`} />
                            ))}
                          </span>
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
