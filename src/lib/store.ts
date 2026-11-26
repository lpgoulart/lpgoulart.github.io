"use client";

import { useSyncExternalStore } from "react";

/**
 * Scroll state is written every frame by the scroll driver and read
 * inside useFrame loops — it is a plain mutable object, not React state,
 * so it never triggers re-renders.
 */
export const scroll = {
  /** camera path index (0 … 2n-1) */
  k: 0,
  /** smoothed path index used by the scene */
  kSmooth: 0,
  /** active chapter index */
  section: 0,
  /** 0..1 within the active chapter */
  local: 0,
  /** 0..1 overall */
  progress: 0,
  /** 0 = dark, 1 = light (blended) */
  light: 0,
};

/** Pointer in normalised device coords, updated globally. */
export const pointer = { x: 0, y: 0 };

/** Tiny UI store for cross-talk between DOM overlay and 3D scene. */
type UIState = {
  section: number;
  aboutFacet: string | null;
  hoverTech: string | null;
  hoverProject: string | null;
  hoverLab: string | null;
};

let state: UIState = {
  section: 0,
  aboutFacet: null,
  hoverTech: null,
  hoverProject: null,
  hoverLab: null,
};
const listeners = new Set<() => void>();

export const ui = {
  get: () => state,
  set(patch: Partial<UIState>) {
    let changed = false;
    for (const key in patch) {
      const k = key as keyof UIState;
      if (state[k] !== patch[k]) changed = true;
    }
    if (!changed) return;
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function useUI<T>(selector: (s: UIState) => T): T {
  return useSyncExternalStore(
    ui.subscribe,
    () => selector(state),
    () => selector(state),
  );
}
