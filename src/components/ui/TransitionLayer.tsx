"use client";

import { useEffect, useRef, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { motion as tokens } from "@/lib/tokens";

/**
 * Cinematic route transitions between the journey and project pages.
 * A coral curtain rises from the stream line, the route changes beneath
 * it, then it lifts away — so leaving through a portal feels continuous.
 */
type Phase = "idle" | "cover" | "reveal";

export default function TransitionLayer() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const pending = useRef<string | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const go = (href: string, text: string) => {
      if (reduced.current) return router.push(href);
      pending.current = href;
      setLabel(text);
      setPhase("cover");
    };
    const onPortal = (e: Event) => {
      const slug = (e as CustomEvent<{ slug: string }>).detail.slug;
      go(`/projects/${slug}`, slug);
    };
    const onNav = (e: Event) => {
      const { href, label } = (e as CustomEvent<{ href: string; label: string }>).detail;
      go(href, label);
    };
    window.addEventListener("portal:navigate", onPortal);
    window.addEventListener("transition:navigate", onNav);
    return () => {
      window.removeEventListener("portal:navigate", onPortal);
      window.removeEventListener("transition:navigate", onNav);
    };
  }, [router]);

  // once the new route has rendered, lift the curtain
  useEffect(() => {
    if (phase === "cover" && pending.current === null) setPhase("reveal");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div
          key="curtain"
          className="pointer-events-auto fixed inset-0 z-[90] flex items-end bg-coral"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={phase === "cover" ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.75, ease: tokens.ease }}
          onAnimationComplete={() => {
            if (phase === "cover" && pending.current) {
              const href = pending.current;
              pending.current = null;
              window.scrollTo(0, 0);
              router.push(href, { scroll: !href.includes("#") });
              // in case the pathname does not change (same route), reveal anyway
              setTimeout(() => setPhase((p) => (p === "cover" ? "reveal" : p)), 900);
            } else if (phase === "reveal") {
              setPhase("idle");
            }
          }}
        >
          <div className="container-x pb-10 text-ink">
            <p className="eyebrow opacity-70">Entering</p>
            <p className="font-display text-5xl capitalize md:text-7xl">{label.replace(/-/g, " ")}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Anchor that routes through the curtain transition. */
export function TransitionLink({
  href,
  label,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; label: string; children: ReactNode }) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("transition:navigate", { detail: { href, label } }));
  };
  return (
    <a href={href} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
