"use client";

import { education, experience, type Milestone } from "@/content/journey";
import { Eyebrow, Reveal, RevealWords } from "@/components/ui/Reveal";

/**
 * Education and Experience share one timeline component — the DOM echo of
 * the coral stream threading through the 3D world. Education is a light
 * chapter; Experience continues the same line into the dark.
 */
function MilestoneList({ items, continues }: { items: Milestone[]; continues?: boolean }) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-coral via-coral/60 to-coral/10" />
      {continues && (
        <li aria-hidden className="relative mb-10 pl-10">
          <span className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border border-dashed border-coral" />
          <span className="eyebrow text-[var(--fg-muted)]">…the line continues</span>
        </li>
      )}
      {items.map((m, i) => (
        <li key={m.id} className="relative pb-12 pl-10 last:pb-0">
          <Reveal delay={0.04 * i}>
            <span
              aria-hidden
              className={`absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border ${
                m.highlight ? "border-coral bg-coral" : "border-coral bg-[var(--bg-node)]"
              }`}
            >
              {m.highlight && <span className="absolute h-full w-full animate-ping rounded-full bg-coral/50" />}
            </span>
            <p className="eyebrow text-coral">{m.period}</p>
            <h3 className="mt-2 font-display text-[1.7rem] leading-tight md:text-[2.1rem]">{m.title}</h3>
            <p className="mt-1 text-sm font-medium">
              {m.org}
              {m.place && <span className="text-[var(--fg-muted)]"> · {m.place}</span>}
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-[var(--fg-muted)]">{m.body}</p>
            {m.tags && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
                {m.tags.map((t) => (
                  <li key={t} className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Education() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="chapter theme-light relative min-h-[150vh] py-28 [--bg-node:var(--pearl)] md:py-40"
    >
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:sticky md:top-32 md:col-span-5 md:self-start">
          <Eyebrow index="02" label="Foundations" />
          <RevealWords
            text="From servo motors to source code."
            italicWords={["source"]}
            className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-tight"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-[var(--fg-muted)] md:text-lg">
              A technical school in robotics, a degree in information technology, and a habit of self-directed courses. Every milestone is a ring on the line you&apos;re travelling.
            </p>
          </Reveal>
        </div>
        <div className="glass rounded-3xl p-7 md:col-span-6 md:col-start-7 md:p-10">
          <MilestoneList items={education} />
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const cesar = experience.find((e) => e.id === "cesar")!;
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="chapter theme-dark relative min-h-[200vh] py-28 [--bg-node:var(--ink)] md:py-40"
    >
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="glass order-2 rounded-3xl p-7 md:order-1 md:col-span-6 md:p-10">
          <MilestoneList items={experience} continues />
        </div>
        <div className="order-1 md:sticky md:top-32 md:order-2 md:col-span-5 md:col-start-8 md:self-start">
          <Eyebrow index="03" label="Evolution" />
          <RevealWords
            text="Each role a little higher than the last."
            italicWords={["higher"]}
            className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-tight"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-[var(--fg-muted)] md:text-lg">
              From customer service to research labs to enterprise products. In the world around you, every role is a structure — and they grow more complex as the career does.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 rounded-2xl border border-coral/40 p-6">
              <p className="eyebrow text-coral">Now · {cesar.period}</p>
              <p className="mt-2 font-display text-3xl">
                {cesar.title}, {cesar.org}
              </p>
              <p className="mt-3 text-sm text-[var(--fg-muted)]">Clients served</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {["HP", "Petrobras", "LG", "Jabil"].map((c) => (
                  <li key={c} className="rounded-full bg-pearl/10 px-3 py-1 text-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
