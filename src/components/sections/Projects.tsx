"use client";

import Image from "next/image";
import { projects, type Project } from "@/content/projects";
import { ui } from "@/lib/store";
import { Eyebrow, Reveal, RevealWords } from "@/components/ui/Reveal";
import { TransitionLink } from "@/components/ui/TransitionLayer";
import Magnetic, { Arrow, External, buttonStyles } from "@/components/ui/Magnetic";

function hoverProps(slug: string) {
  return {
    onPointerEnter: () => ui.set({ hoverProject: slug }),
    onPointerLeave: () => ui.set({ hoverProject: null }),
    onFocus: () => ui.set({ hoverProject: slug }),
    onBlur: () => ui.set({ hoverProject: null }),
  };
}

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={(i % 2) * 0.08}>
      <article {...hoverProps(p.slug)} className="group relative overflow-hidden rounded-3xl bg-pearl text-ink shadow-[0_1px_0_rgba(20,27,42,.06),0_30px_60px_-30px_rgba(20,27,42,.35)]">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={p.screens.desktop}
            alt={`${p.name} — homepage screenshot`}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
        <div className="flex items-end justify-between gap-4 p-6">
          <div>
            <p className="eyebrow text-ink/60">{p.category}</p>
            <h3 className="mt-2 font-display text-3xl">{p.name}</h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a href={p.live} target="_blank" rel="noreferrer" className="group/l grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition-colors hover:border-coral hover:text-coral" aria-label={`${p.name} live site (opens in new tab)`}>
              <External className="group-hover/l:-translate-y-0.5" />
            </a>
            <TransitionLink
              href={`/projects/${p.slug}`}
              label={p.name}
              className="grid h-10 w-10 place-items-center rounded-full bg-ink text-pearl transition-colors hover:bg-coral hover:text-ink after:absolute after:inset-0"
              aria-label={`${p.name} case study`}
            >
              <Arrow />
            </TransitionLink>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" aria-label="Featured projects" className="chapter theme-light relative py-28 md:py-40">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <Eyebrow index="05" label="Real-world impact" />
            <RevealWords
              text="Installations of real work."
              italicWords={["real"]}
              className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-tight"
            />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9 md:self-end" delay={0.1}>
            <p className="text-[var(--fg-muted)]">
              Each portal stands on an installation that abstracts what the system does. Step through one to see the case study.
            </p>
          </Reveal>
        </div>

        {/* breathing room for the 3D gallery to pan across */}
        <div className="h-[55vh] md:h-[80vh]" data-gl-only aria-hidden />

        {/* featured — currently in development */}
        <Reveal>
          <article
            {...hoverProps(featured.slug)}
            className="group relative grid overflow-hidden rounded-[2rem] bg-ink text-pearl md:grid-cols-12"
          >
            <div className="relative p-8 md:col-span-5 md:p-12">
              <p className="inline-flex items-center gap-2 rounded-full border border-coral/50 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-coral">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-coral" />
                {featured.status}
              </p>
              <h3 className="mt-6 font-display text-6xl leading-none md:text-7xl">{featured.name}</h3>
              <p className="mt-4 font-display text-2xl italic text-pearl/80">{featured.tagline}</p>
              <p className="mt-6 text-pearl/70">{featured.overview}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.stack.map((s) => (
                  <li key={s} className="rounded-full border border-pearl/15 px-3 py-1 font-mono text-[11px] text-pearl/70">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Magnetic>
                  <TransitionLink href={`/projects/${featured.slug}`} label={featured.name} className={buttonStyles.primary}>
                    Open case study <Arrow />
                  </TransitionLink>
                </Magnetic>
                <a href={featured.live} target="_blank" rel="noreferrer" className={`${buttonStyles.ghost} theme-dark`}>
                  Visit live <External />
                </a>
              </div>
            </div>
            <div className="relative min-h-[320px] md:col-span-7">
              <Image
                src={featured.screens.desktop}
                alt={`${featured.name} — landing page`}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover object-left-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {rest.map((p, i) => (
            <Card key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
