"use client";

import { lab } from "@/content/lab";
import { ui, useUI } from "@/lib/store";
import { Eyebrow, Reveal, RevealWords } from "@/components/ui/Reveal";
import { External } from "@/components/ui/Magnetic";

export default function Lab() {
  const active = useUI((s) => s.hoverLab);
  return (
    <section id="lab" aria-label="Creative lab" className="chapter theme-dark relative min-h-[140vh] py-28 md:py-40">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Eyebrow index="06" label="Exploration" />
          <RevealWords
            text="The lab: where curiosity gets a pedestal."
            italicWords={["curiosity"]}
            className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-tight"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-[var(--fg-muted)] md:text-lg">
              Awards, research and side projects — hardware, health tech, static analysis and writing. Hover an entry to light its specimen.
            </p>
          </Reveal>
        </div>

        <ul className="md:col-span-6 md:col-start-7 md:mt-[40vh]">
          {lab.map((item, i) => {
            const on = active === item.id;
            const Inner = (
              <>
                <span className="font-mono text-xs text-coral">0{i + 1}</span>
                <span className="flex-1">
                  <span className="flex items-center gap-3">
                    <span className="font-display text-3xl md:text-4xl">{item.title}</span>
                    {item.href && <External className="text-[var(--fg-muted)]" />}
                  </span>
                  <span className="eyebrow mt-1 block text-[var(--fg-muted)]">{item.kind}</span>
                  <span
                    className={`grid text-sm text-[var(--fg-muted)] transition-all duration-500 ${on ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <span className="overflow-hidden">{item.body}</span>
                  </span>
                </span>
              </>
            );
            const cls = `group flex w-full gap-6 border-t border-[var(--line)] py-6 text-left transition-colors ${on ? "text-coral-soft" : ""}`;
            const handlers = {
              onPointerEnter: () => ui.set({ hoverLab: item.id }),
              onPointerLeave: () => ui.set({ hoverLab: null }),
              onFocus: () => ui.set({ hoverLab: item.id }),
              onBlur: () => ui.set({ hoverLab: null }),
            };
            return (
              <Reveal key={item.id} delay={i * 0.05}>
                <li>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className={cls} {...handlers}>
                      {Inner}
                    </a>
                  ) : (
                    <button type="button" className={cls} {...handlers} aria-expanded={on}>
                      {Inner}
                    </button>
                  )}
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
