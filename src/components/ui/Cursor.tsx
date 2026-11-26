"use client";

import { useEffect, useRef } from "react";

/**
 * A quiet cursor companion: a pearl ring that eases behind the pointer
 * and turns coral (and grows) over anything interactive. Hidden on touch
 * devices and for reduced motion; the native cursor is never removed.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const el = ring.current;
    if (!el) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    let scale = 1, ts = 1;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as HTMLElement | null;
      const interactive = !!t?.closest("a, button, [role='button'], input, textarea, select, [data-cursor]") || document.body.style.cursor === "pointer";
      ts = interactive ? 2.1 : 1;
      el.dataset.active = interactive ? "1" : "0";
      el.style.opacity = "1";
    };
    const leave = () => (el.style.opacity = "0");
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      scale += (ts - scale) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden
      className="cursor-follower pointer-events-none fixed left-0 top-0 z-[95] h-7 w-7 rounded-full border border-pearl/60 opacity-0 mix-blend-difference transition-[border-color,background-color] duration-300 data-[active='1']:border-coral data-[active='1']:bg-coral/15"
    />
  );
}
