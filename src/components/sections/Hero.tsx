"use client";

import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { motion as tokens } from "@/lib/tokens";
import { scrollToId } from "@/components/ScrollDriver";
import Magnetic, { Arrow, buttonStyles } from "@/components/ui/Magnetic";

export default function Hero() {
  const reduce = useReducedMotion();
  const featured = projects.find((p) => p.featured)!;
  const rise = (d: number) => ({
    initial: reduce ? false : { y: "110%" },
    animate: { y: "0%" },
    transition: { duration: 1.1, ease: tokens.ease, delay: 0.25 + d },
  });
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: tokens.ease, delay: 0.6 + d },
  });

  return (
    <section id="hero" aria-label="Introduction" className="chapter theme-dark relative flex min-h-[100svh] flex-col justify-end pb-14 pt-28 md:min-h-[115vh] md:justify-center md:pb-0">
      <div className="container-x relative">
        <motion.p {...fade(0)} className="eyebrow mb-6 flex items-center gap-3 text-[var(--fg-muted)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
          </span>
          {profile.currently} · {profile.location}
        </motion.p>

        <h1 className="font-display text-[clamp(3.6rem,11vw,10.5rem)] leading-[0.86] tracking-[-0.02em]">
          <span className="block overflow-hidden pb-2">
            <motion.span className="block" {...rise(0)}>
              Leonardo
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-3">
            <motion.span className="block italic text-pearl/90" {...rise(0.1)}>
              Goulart<span className="not-italic text-coral">.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p {...fade(0.15)} className="mt-6 max-w-md text-balance text-lg leading-relaxed text-[var(--fg-muted)] md:text-xl">
          {profile.headline}
        </motion.p>

        <motion.div {...fade(0.3)} className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic>
            <button type="button" onClick={() => scrollToId("about")} className={buttonStyles.primary}>
              Begin the journey <Arrow className="rotate-90 group-hover:translate-x-0 group-hover:translate-y-1" />
            </button>
          </Magnetic>
          <button type="button" onClick={() => scrollToId("projects")} className={buttonStyles.ghost}>
            See the work <Arrow />
          </button>
        </motion.div>

        <motion.div {...fade(0.5)} className="mt-14 hidden max-w-xs items-center gap-4 border-t border-[var(--line)] pt-5 md:flex">
          <span className="eyebrow text-coral">Now building</span>
          <button type="button" onClick={() => scrollToId("projects")} className="group text-left text-sm text-[var(--fg-muted)] hover:text-[var(--fg)]">
            {featured.name} — {featured.tagline}
          </button>
        </motion.div>
      </div>

      <motion.div {...fade(0.8)} className="pointer-events-none absolute bottom-8 right-[var(--gutter)] hidden items-center gap-3 md:flex" aria-hidden>
        <span className="eyebrow text-[var(--fg-muted)]">Scroll to explore</span>
        <span className="relative h-10 w-px overflow-hidden bg-[var(--line)]">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-coral" />
        </span>
      </motion.div>
    </section>
  );
}
