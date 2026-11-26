import * as THREE from "three";

/**
 * ─────────────────────────────────────────────────────────────
 *  THE JOURNEY — narrative + camera design
 * ─────────────────────────────────────────────────────────────
 *  One world, laid out along -Z. Each chapter owns a zone; the
 *  camera travels a single Catmull-Rom path through two keyframes
 *  per chapter (enter → settle), and a coral data-stream — the
 *  career timeline itself — runs beneath it from the first monitor
 *  to the closing portal.
 *
 *  z ≈    0  Workspace      Hero / About       (dark)
 *  z ≈  -26  Knowledge      Education          (light — pearl mist)
 *  z ≈  -55  Ascent         Experience         (dark, rising)
 *  z ≈  -90  Constellation  Tech stack         (dark)
 *  z ≈ -118  Gallery        Projects           (light)
 *  z ≈ -145  Lab            Creative lab       (dark)
 *  z ≈ -172  Horizon        Contact            (dark, coral dawn)
 */

import { chapters, type V3 } from "./chapters";
export { chapters } from "./chapters";
export type { SectionId, Theme, Chapter } from "./chapters";

const v = (a: V3) => new THREE.Vector3(...a);

export const cameraCurve = new THREE.CatmullRomCurve3(
  chapters.flatMap((c) => [v(c.cam[0]), v(c.cam[1])]),
  false,
  "centripetal",
);
export const lookCurve = new THREE.CatmullRomCurve3(
  chapters.flatMap((c) => [v(c.look[0]), v(c.look[1])]),
  false,
  "centripetal",
);

/** Path index k ∈ [0, 2n-1] → curve parameter (non-arc-length, so keyframes land exactly). */
export const kToT = (k: number) => THREE.MathUtils.clamp(k / (chapters.length * 2 - 1), 0, 1);

/** The coral data stream — the timeline made physical. */
export const streamCurve = new THREE.CatmullRomCurve3(
  ([
    [0, 1.28, -0.4],
    [0, 0.12, -3],
    [-1.6, 0.35, -12],
    [-1, 1.1, -19],
    [1.1, 1.5, -26],
    [-0.6, 1.8, -33],
    [-1.6, 1.6, -42],
    [0.6, 2.5, -50],
    [-0.6, 3.5, -58],
    [1.0, 4.4, -66],
    [0, 3.4, -79],
    [0, 3, -90],
    [0, 0.7, -103],
    [0, 0.35, -118],
    [0, 0.6, -131],
    [0, 1.4, -145],
    [0, 2.2, -159],
    [0, 3.4, -172],
  ] as V3[]).map(v),
  false,
  "centripetal",
);

/** Find the stream point at a given world z (z decreases monotonically along the stream). */
export function streamPointAtZ(z: number, target = new THREE.Vector3()) {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) / 2;
    const p = streamCurve.getPointAt(mid);
    if (p.z > z) lo = mid;
    else hi = mid;
  }
  return streamCurve.getPointAt((lo + hi) / 2, target);
}

export function streamUAtZ(z: number) {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) / 2;
    if (streamCurve.getPointAt(mid).z > z) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Zone anchors reused by scene components. */
export const zones = {
  workspace: new THREE.Vector3(0, 0, 0),
  education: { from: -19, to: -34 },
  experience: { from: -40, to: -67 },
  stack: new THREE.Vector3(0, 3, -90),
  gallery: new THREE.Vector3(0, 0, -118),
  lab: new THREE.Vector3(0, 0, -145),
  horizon: new THREE.Vector3(0, 3.4, -172),
};
