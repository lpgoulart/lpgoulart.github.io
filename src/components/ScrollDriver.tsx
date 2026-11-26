"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapters } from "@/lib/chapters";
import { scroll, ui, pointer } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

/**
 * Owns smooth scrolling (Lenis, disabled for reduced motion) and maps
 * the document scroll position onto the journey: active chapter, local
 * progress and the camera path index k. No scroll hijacking — native
 * scroll stays the source of truth, Lenis only eases it.
 */
export default function ScrollDriver({ smooth }: { smooth: boolean }) {
  useEffect(() => {
    let lenis: Lenis | null = null;
    if (smooth) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis?.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    const els = chapters.map((c) => document.getElementById(c.id));
    let tops: number[] = [];
    const measure = () => {
      tops = els.map((el) => (el ? el.getBoundingClientRect().top + window.scrollY : 0));
    };
    measure();

    const update = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      let i = 0;
      for (let s = 0; s < tops.length; s++) if (y >= tops[s]) i = s;
      const start = tops[i];
      const end = i < tops.length - 1 ? tops[i + 1] : max + window.innerHeight * 0.35;
      const local = Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start)));
      scroll.section = i;
      scroll.local = local;
      scroll.progress = max > 0 ? window.scrollY / max : 0;
      // enter keyframe at chapter start, settle keyframe mid-way, next chapter's enter at the end
      scroll.k = Math.min(chapters.length * 2 - 1, i * 2 + local * 2);
      ui.set({ section: i });
    };

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 0,
      end: "max",
      onUpdate: update,
      onRefresh: () => {
        measure();
        update();
      },
    });

    const onResize = () => ScrollTrigger.refresh();
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // honour deep links like /#projects after the layout settles
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) setTimeout(() => (lenis ? lenis.scrollTo(target as HTMLElement, { immediate: true }) : target.scrollIntoView()), 60);
    }
    update();

    return () => {
      st.kill();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      lenis?.destroy();
    };
  }, [smooth]);

  return null;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
}
