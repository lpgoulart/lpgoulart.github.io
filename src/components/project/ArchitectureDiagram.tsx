"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { Project } from "@/content/projects";

/**
 * Abstract system map — derived from each product's public features, never
 * from proprietary internals. Select a node to read what it does; connected
 * paths light up in coral.
 */
export default function ArchitectureDiagram({ arch }: { arch: Project["architecture"] }) {
  const [sel, setSel] = useState(arch.nodes[0].id);
  const node = arch.nodes.find((n) => n.id === sel)!;
  const linked = new Set(arch.edges.filter(([a, b]) => a === sel || b === sel).flat());
  const pos = (id: string) => arch.nodes.find((n) => n.id === id)!;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <div className="relative aspect-[16/10] rounded-3xl border border-ink/10 bg-pearl md:col-span-8">
        <svg viewBox="0 0 100 62.5" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="0.4" cy="0.4" r="0.18" fill="var(--ink)" opacity="0.18" />
            </pattern>
          </defs>
          <rect width="100" height="62.5" fill="url(#dots)" />
          {arch.edges.map(([a, b]) => {
            const A = pos(a);
            const B = pos(b);
            const hot = (a === sel || b === sel);
            const ax = A.x, ay = A.y * 0.625, bx = B.x, by = B.y * 0.625;
            const mx = (ax + bx) / 2;
            return (
              <g key={`${a}-${b}`}>
                <path d={`M${ax},${ay} C${mx},${ay} ${mx},${by} ${bx},${by}`} fill="none" stroke={hot ? "var(--coral)" : "var(--ink)"} strokeOpacity={hot ? 1 : 0.2} strokeWidth={hot ? 0.35 : 0.2} />
                {hot && (
                  <motion.circle
                    r="0.6"
                    fill="var(--coral)"
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "100%" }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                    style={{ offsetPath: `path("M${ax},${ay} C${mx},${ay} ${mx},${by} ${bx},${by}")` }}
                  />
                )}
              </g>
            );
          })}
        </svg>
        {arch.nodes.map((n) => {
          const active = n.id === sel;
          const near = linked.has(n.id);
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => setSel(n.id)}
              onPointerEnter={() => setSel(n.id)}
              aria-pressed={active}
              className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-sm transition-all duration-300 sm:text-xs ${
                active
                  ? "scale-110 border-coral bg-coral text-ink"
                  : near
                    ? "border-coral/60 bg-pearl text-ink"
                    : n.kind === "core"
                      ? "border-ink bg-ink text-pearl"
                      : "border-ink/20 bg-pearl text-ink"
              }`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              {n.label}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="flex flex-col justify-between rounded-3xl bg-ink p-7 text-pearl md:col-span-4">
        <div>
          <p className="eyebrow text-coral">{node.kind}</p>
          <p className="mt-2 font-display text-4xl">{node.label}</p>
          <p className="mt-4 text-pearl/70">{node.detail}</p>
        </div>
        <p className="mt-8 text-xs text-pearl/40">Abstract representation based on public product features — no proprietary logic.</p>
      </div>
    </div>
  );
}
