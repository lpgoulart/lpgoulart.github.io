"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { chapters } from "@/lib/chapters";
import { useUI, scroll } from "@/lib/store";
import { profile } from "@/content/profile";
import { scrollToId } from "@/components/ScrollDriver";
import Magnetic from "./Magnetic";

/**
 * Contextual navigation: the bar adopts the active chapter's theme, names
 * where you are, and a vertical rail shows journey progress with a coral
 * fill. Every chapter is reachable by keyboard.
 */
export default function Nav() {
  const section = useUI((s) => s.section);
  const chapter = chapters[section];
  const theme = chapter.theme === "light" ? "theme-light" : "theme-dark";
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className={`${theme} nav-fade fixed inset-x-0 top-0 z-50 transition-colors duration-700`}>
        <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className="group flex items-center gap-3"
            aria-label={`${profile.name} — back to start`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] font-display text-lg transition-colors group-hover:border-coral group-hover:text-coral">
              LG
            </span>
            <span className="hidden flex-col items-start leading-tight sm:flex">
              <span className="text-sm font-medium">{profile.name}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={chapter.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="eyebrow text-[var(--fg-muted)]"
                >
                  <span className="text-coral">{chapter.index}</span> · {chapter.label}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>

          <nav aria-label="Chapters" className="hidden items-center gap-1 lg:flex">
            {chapters.slice(1, -1).map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(c.id);
                }}
                aria-current={c.id === chapter.id ? "true" : undefined}
                className="relative rounded-full px-3 py-2 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] aria-[current]:text-[var(--fg)]"
              >
                {c.title}
                {c.id === chapter.id && (
                  <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-coral" />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-block">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("contact");
                }}
                className="inline-flex h-10 items-center rounded-full bg-coral px-5 text-sm font-medium text-ink transition-colors hover:bg-pearl"
              >
                Let&apos;s talk
              </a>
            </Magnetic>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open chapter menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-2.5 w-4">
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Chapters"
            className="theme-dark fixed inset-0 z-40 flex flex-col justify-center bg-ink/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ol className="container-x space-y-2">
              {chapters.map((c, i) => (
                <motion.li key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <a
                    href={`#${c.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      scrollToId(c.id);
                    }}
                    className="flex items-baseline gap-4 py-1 font-display text-4xl text-pearl"
                  >
                    <span className="font-mono text-xs text-coral">{c.index}</span>
                    {c.title}
                  </a>
                </motion.li>
              ))}
            </ol>
          </motion.nav>
        )}
      </AnimatePresence>

      <JourneyRail />
    </>
  );
}

function JourneyRail() {
  const section = useUI((s) => s.section);
  const fill = useRef<HTMLSpanElement>(null);
  const theme = chapters[section].theme === "light" ? "theme-light" : "theme-dark";

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (fill.current) fill.current.style.transform = `scaleY(${scroll.progress})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <nav aria-label="Journey progress" className={`${theme} fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 md:block xl:right-8`}>
      <div className="relative flex flex-col items-end gap-5 py-2">
        <span className="absolute right-[5px] top-0 h-full w-px bg-[var(--line)]" aria-hidden />
        <span ref={fill} className="absolute right-[5px] top-0 h-full w-px origin-top bg-coral" aria-hidden style={{ transform: "scaleY(0)" }} />
        {chapters.map((c, i) => {
          const active = i === section;
          const past = i < section;
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(c.id);
              }}
              aria-label={`${c.index} ${c.title}`}
              aria-current={active ? "step" : undefined}
              className="group relative flex items-center gap-3"
            >
              <span
                className={`eyebrow whitespace-nowrap transition-all duration-300 ${
                  active ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                } text-[var(--fg-muted)]`}
              >
                {c.title}
              </span>
              <span
                className={`relative z-10 block h-[11px] w-[11px] rounded-full border transition-all duration-500 ${
                  active ? "scale-110 border-coral bg-coral" : past ? "border-coral bg-[var(--fg)]" : "border-[var(--fg-muted)] bg-transparent"
                }`}
              />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
