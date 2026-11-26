"use client";

import { useState } from "react";
import { profile } from "@/content/profile";
import { RevealWords, Reveal, Eyebrow } from "@/components/ui/Reveal";
import Magnetic, { Arrow, External, buttonStyles } from "@/components/ui/Magnetic";
import { scrollToId } from "@/components/ScrollDriver";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="chapter theme-dark relative flex min-h-[130vh] flex-col justify-between pt-28 md:pt-40">
      <div className="container-x text-center">
        <Eyebrow index="07" label="The next chapter" className="justify-center" />
        <RevealWords
          text="Let's build what comes next."
          italicWords={["next"]}
          className="mx-auto mt-8 max-w-5xl font-display text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.9] tracking-tight"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-lg text-[var(--fg-muted)] md:text-lg">
            Open to front-end and product-engineering roles, collaborations and ambitious side projects. The portal is open.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic strength={0.4}>
              <a href={`mailto:${profile.email}`} className={`${buttonStyles.primary} px-8 py-5 text-base`}>
                {profile.email} <Arrow />
              </a>
            </Magnetic>
            <button type="button" onClick={copy} className={buttonStyles.ghost} aria-live="polite">
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-[var(--fg-muted)] transition-colors hover:text-coral">
                  {s.label} <External />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <footer className="container-x mt-24 flex flex-col items-center justify-between gap-4 border-t border-[var(--line)] py-8 text-xs text-[var(--fg-muted)] md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <p className="font-mono">Next.js · React Three Fiber · GSAP · Motion</p>
        <button type="button" onClick={() => scrollToId("hero")} className="group inline-flex items-center gap-2 hover:text-coral">
          Back to the beginning <Arrow className="-rotate-90 group-hover:translate-x-0 group-hover:-translate-y-1" />
        </button>
      </footer>
    </section>
  );
}
