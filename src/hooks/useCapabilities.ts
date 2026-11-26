"use client";

import { useEffect, useState } from "react";

export type Tier = "high" | "low";

export type Capabilities = {
  ready: boolean;
  webgl: boolean;
  reducedMotion: boolean;
  tier: Tier;
  coarse: boolean;
};

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Detects WebGL, reduced-motion and a coarse device tier once on mount. */
export function useCapabilities(): Capabilities {
  const [caps, setCaps] = useState<Capabilities>({
    ready: false,
    webgl: false,
    reducedMotion: false,
    tier: "high",
    coarse: false,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency ?? 4;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const tier: Tier = small || cores <= 4 || mem <= 4 ? "low" : "high";
    const update = () =>
      setCaps({ ready: true, webgl: hasWebGL(), reducedMotion: mq.matches, tier, coarse });
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return caps;
}
