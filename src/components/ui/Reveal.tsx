"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode, ElementType } from "react";
import { motion as tokens } from "@/lib/tokens";

/** Word-by-word rise for display headlines. Text stays in the DOM for SEO / screen readers. */
export function RevealWords({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  italicWords = [],
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  italicWords?: string[];
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${italicWords.includes(w.replace(/[.,]/g, "")) ? "italic text-coral" : ""}`}
            initial={reduce ? false : { y: "105%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease: tokens.ease, delay: delay + i * 0.05 }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Fade-and-lift for blocks. */
export function Reveal({ children, delay = 0, className, y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, ease: tokens.ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ index, label, className = "" }: { index: string; label: string; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 text-[var(--fg-muted)] ${className}`}>
      <span className="text-coral">{index}</span>
      <span className="h-px w-8 bg-current opacity-40" />
      {label}
    </p>
  );
}
