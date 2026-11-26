import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import ProjectChrome from "@/components/project/ProjectChrome";
import Showcase from "@/components/project/ShowcaseLoader";
import ArchitectureDiagram from "@/components/project/ArchitectureDiagram";
import { TransitionLink } from "@/components/ui/TransitionLayer";
import { Arrow, External } from "@/components/ui/Magnetic";
import { buttonStyles } from "@/lib/buttons";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — Case study`,
    description: p.overview,
    openGraph: { title: p.name, description: p.tagline, images: [p.screens.desktop] },
  };
}

/** `EDIT:` marks content still waiting for the author — shown without the marker, hidden when empty. */
const unmark = (s: string) => s.replace(/^EDIT:\s*/, "");
const isPlaceholder = (s: string) => /^EDIT:\s*(year)?$/i.test(s.trim());

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  const meta = [
    { k: "Category", v: project.category },
    !isPlaceholder(project.year) && { k: "Year", v: project.year },
    { k: "Status", v: project.status },
    { k: "Language", v: project.language },
  ].filter(Boolean) as { k: string; v: string }[];

  return (
    <>
      <ProjectChrome />
      <main id="main" className="bg-pearl text-ink">
        {/* ── Hero: navy stage with the device showcase ── */}
        <section className="theme-dark relative bg-ink pb-16 pt-28 text-pearl md:pb-24 md:pt-36">
          <div className="container-x">
            <TransitionLink href="/#projects" label="The journey" className="group inline-flex items-center gap-2 text-sm text-pearl/60 transition-colors hover:text-coral">
              <Arrow className="rotate-180 group-hover:-translate-x-1 group-hover:translate-x-0" /> Back to the journey
            </TransitionLink>

            <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="eyebrow flex items-center gap-3 text-pearl/60">
                  <span className="text-coral">05.{String(idx + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-current opacity-40" />
                  Case study
                  {project.status === "In development" && (
                    <span className="ml-2 inline-flex items-center gap-2 rounded-full border border-coral/50 px-2.5 py-0.5 text-coral">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-coral" /> In development
                    </span>
                  )}
                </p>
                <h1 className="mt-5 font-display text-[clamp(3.4rem,9vw,8rem)] leading-[0.9] tracking-tight">{project.name}</h1>
                <p className="mt-4 font-display text-2xl italic text-pearl/75 md:text-3xl">{project.tagline}</p>
              </div>
              <div className="flex gap-3 md:col-span-4 md:justify-end">
                <a href={project.live} target="_blank" rel="noreferrer" className={buttonStyles.primary}>
                  Visit live site <External />
                </a>
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className={buttonStyles.ghost}>
                    Repository <External />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-12">
              <Showcase project={project} />
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-pearl/10 pt-8 md:grid-cols-4">
              {meta.map((m) => (
                <div key={m.k}>
                  <dt className="eyebrow text-pearl/50">{m.k}</dt>
                  <dd className="mt-2 text-sm">{m.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Overview ── */}
        <section className="theme-light py-20 md:py-32">
          <div className="container-x grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <p className="eyebrow text-coral">Overview</p>
              <p className="mt-5 text-balance font-display text-3xl leading-tight md:text-[2.6rem]">{project.overview}</p>
            </Reveal>
            <div className="space-y-10 md:col-span-4 md:col-start-9">
              <Reveal delay={0.1}>
                <h2 className="eyebrow text-ink/50">Responsibilities</h2>
                <ul className="mt-4 space-y-2">
                  {project.role.map((r) => (
                    <li key={r} className="flex items-center gap-3 border-b border-ink/10 pb-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-coral" /> {unmark(r)}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="eyebrow text-ink/50">Tech stack</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Highlights ── */}
        <section className="theme-light pb-20 md:pb-32">
          <div className="container-x">
            <h2 className="eyebrow text-coral">Highlights</h2>
            <div className="mt-8 grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-2">
              {project.highlights.map((h, i) => (
                <Reveal key={h.title} delay={(i % 2) * 0.08} className="bg-pearl p-8 md:p-10">
                  <p className="font-mono text-xs text-coral">0{i + 1}</p>
                  <h3 className="mt-3 font-display text-3xl">{h.title}</h3>
                  <p className="mt-3 max-w-md text-ink/70">{h.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Architecture ── */}
        <section className="theme-light bg-pearl-mist py-20 md:py-32">
          <div className="container-x">
            <div className="mb-10 grid gap-6 md:grid-cols-12">
              <h2 className="font-display text-5xl leading-none md:col-span-6 md:text-6xl">
                How it <span className="italic text-coral">fits</span> together
              </h2>
              <p className="text-ink/70 md:col-span-5 md:col-start-8 md:self-end">
                A map of the product&apos;s moving parts. Select a node to follow its connections.
              </p>
            </div>
            <ArchitectureDiagram arch={project.architecture} />
          </div>
        </section>

        {/* ── Engineering decisions ── */}
        <section className="theme-light py-20 md:py-32">
          <div className="container-x">
            <h2 className="eyebrow text-coral">Challenges → decisions</h2>
            <div className="mt-8 space-y-6">
              {project.challenges.map((c, i) => (
                <Reveal key={i} className="grid gap-6 rounded-3xl border border-ink/10 p-8 md:grid-cols-12 md:p-10">
                  <div className="md:col-span-5">
                    <p className="eyebrow text-ink/50">Challenge</p>
                    <p className="mt-3 font-display text-3xl leading-tight">{c.challenge}</p>
                  </div>
                  <div className="flex items-start gap-4 md:col-span-6 md:col-start-7">
                    <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-coral text-ink">
                      <Arrow />
                    </span>
                    <div>
                      <p className="eyebrow text-ink/50">Decision</p>
                      <p className="mt-3 text-lg text-ink/80">{c.solution}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {project.outcomes.length > 0 && (
              <div className="mt-16">
                <h2 className="eyebrow text-coral">Outcomes</h2>
                <ul className="mt-6 grid gap-4 md:grid-cols-3">
                  {project.outcomes.map((o) => (
                    <li key={o} className="rounded-3xl bg-ink p-8 font-display text-3xl text-pearl">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* ── Extra screen ── */}
        {project.screens.extra && (
          <section className="theme-light pb-20 md:pb-32">
            <div className="container-x">
              <Reveal>
                <figure className="overflow-hidden rounded-3xl border border-ink/10 shadow-[0_40px_80px_-40px_rgba(20,27,42,.45)]">
                  <Image src={project.screens.extra} alt={`${project.name} — further down the page`} width={1440} height={900} className="h-auto w-full" sizes="(min-width: 1400px) 1300px, 100vw" />
                </figure>
                <figcaption className="mt-3 text-sm text-ink/50">Live capture from {project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}</figcaption>
              </Reveal>
            </div>
          </section>
        )}

        {/* ── Next ── */}
        <section className="theme-dark bg-ink text-pearl">
          <TransitionLink href={`/projects/${next.slug}`} label={next.name} className="group container-x flex flex-col justify-between gap-6 py-20 md:flex-row md:items-end md:py-28">
            <div>
              <p className="eyebrow text-pearl/50">Next installation</p>
              <p className="mt-4 font-display text-[clamp(3rem,8vw,7rem)] leading-none transition-colors group-hover:text-coral">{next.name}</p>
              <p className="mt-3 text-pearl/60">{next.category}</p>
            </div>
            <span className="grid h-20 w-20 place-items-center rounded-full border border-pearl/20 transition-colors group-hover:border-coral group-hover:bg-coral group-hover:text-ink">
              <Arrow className="h-5 w-5" />
            </span>
          </TransitionLink>
        </section>
      </main>
    </>
  );
}
