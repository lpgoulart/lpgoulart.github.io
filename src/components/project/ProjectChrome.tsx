"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { profile } from "@/content/profile";
import { TransitionLink } from "@/components/ui/TransitionLayer";

/** Header + smooth scroll for project pages. */
export default function ProjectChrome() {
  useEffect(() => {
    document.documentElement.dataset.gl = "on";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <header className="theme-dark fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <TransitionLink href="/" label="The journey" className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-pearl/30 font-display text-lg text-pearl transition-colors group-hover:border-coral">
            LG
          </span>
          <span className="hidden text-sm font-medium text-pearl sm:inline">{profile.name}</span>
        </TransitionLink>
        <div className="flex items-center gap-2 text-pearl">
          <TransitionLink href="/#contact" label="Contact" className="inline-flex h-10 items-center rounded-full border border-pearl/30 px-5 text-sm text-pearl transition-colors hover:border-coral">
            Let&apos;s talk
          </TransitionLink>
        </div>
      </div>
    </header>
  );
}
