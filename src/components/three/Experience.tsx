"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { chapters, cameraCurve, lookCurve, kToT } from "@/lib/journey";
import { scroll, pointer, ui } from "@/lib/store";
import { colors } from "@/lib/tokens";
import { damp } from "./common";
import { Stream, Particles } from "./Stream";
import { Workspace } from "./Workspace";
import { Timeline } from "./Timeline";
import { Constellation } from "./Constellation";
import { Gallery } from "./Gallery";
import { LabHorizon } from "./LabHorizon";

const facetTargets: Record<string, THREE.Vector3> = {
  arm: new THREE.Vector3(0.9, 1.3, -0.2),
  monitor: new THREE.Vector3(0, 1.6, -0.28),
  books: new THREE.Vector3(-0.72, 1.1, 0.22),
  globe: new THREE.Vector3(-1.08, 1.2, 0.32),
};

const dark = new THREE.Color(colors.ink);
const light = new THREE.Color(colors.pearlMist);

/**
 * Director — moves the camera along the single journey path, blends the
 * atmosphere between dark and light chapters, and adds a touch of
 * cursor parallax. Everything is damped so scrolling feels continuous
 * and fully reversible.
 */
function Director({ reduced }: { reduced: boolean }) {
  const { camera, scene } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const lookSmooth = useRef(new THREE.Vector3(0, 1.2, 0));
  const par = useRef({ x: 0, y: 0 });
  const bg = useMemo(() => new THREE.Color(colors.ink), []);
  const ambient = useRef<THREE.AmbientLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);

  useMemo(() => {
    scene.background = bg;
    scene.fog = new THREE.Fog(bg, 9, 34);
  }, [scene, bg]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    scroll.kSmooth = reduced ? scroll.k : damp(scroll.kSmooth, scroll.k, 3.2, dt);
    const t = kToT(scroll.kSmooth);
    cameraCurve.getPoint(t, pos);
    lookCurve.getPoint(t, look);

    // About: lean towards the object being explored
    const facet = ui.get().aboutFacet;
    if (facet && scroll.section <= 1) look.lerp(facetTargets[facet], 0.55);

    par.current.x = damp(par.current.x, pointer.x, 2, dt);
    par.current.y = damp(par.current.y, pointer.y, 2, dt);
    pos.x += par.current.x * 0.25;
    pos.y += par.current.y * 0.15;

    lookSmooth.current.lerp(look, 1 - Math.exp(-6 * dt));
    camera.position.copy(pos);
    camera.lookAt(lookSmooth.current);

    // atmosphere: blend into the next chapter's theme over the last 30%
    const i = Math.min(chapters.length - 1, Math.floor(scroll.kSmooth / 2));
    const local = (scroll.kSmooth - i * 2) / 2;
    const cur = chapters[i].theme === "light" ? 1 : 0;
    const next = chapters[Math.min(chapters.length - 1, i + 1)].theme === "light" ? 1 : 0;
    const blend = THREE.MathUtils.smoothstep(local, 0.7, 1);
    const prev = i > 0 && chapters[i - 1].theme === "light" ? 1 : 0;
    const enter = 1 - THREE.MathUtils.smoothstep(local, 0, 0.12);
    let l = THREE.MathUtils.lerp(cur, next, blend);
    l = THREE.MathUtils.lerp(l, (prev + cur) / 2, enter * 0.5);
    scroll.light = l;
    bg.copy(dark).lerp(light, l);
    (scene.fog as THREE.Fog).color.copy(bg);
    if (ambient.current) ambient.current.intensity = 0.35 + l * 0.9;
    if (hemi.current) hemi.current.intensity = 0.5 + l * 0.5;
  });

  return (
    <>
      <ambientLight ref={ambient} intensity={0.4} color={colors.pearl} />
      <hemisphereLight ref={hemi} args={[colors.pearl, colors.ink, 0.6]} />
      <directionalLight position={[4, 8, 5]} intensity={1.4} color={colors.pearl} />
      <directionalLight position={[-6, 2, -4]} intensity={0.45} color={colors.coral} />
    </>
  );
}

export default function Experience({ tier, reduced }: { tier: "high" | "low"; reduced: boolean }) {
  const [dpr, setDpr] = useState<[number, number]>(tier === "high" ? [1, 1.75] : [0.85, 1.25]);
  const low = tier === "low";

  return (
    <Canvas
      className="!fixed inset-0 !h-[100lvh] !w-full"
      style={{ position: "fixed", inset: 0 }}
      dpr={dpr}
      gl={{ antialias: !low, powerPreference: "high-performance", alpha: false }}
      camera={{ fov: 42, near: 0.1, far: 80, position: [0, 1.85, 6.4] }}
      aria-hidden
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <PerformanceMonitor
        onDecline={() => setDpr([0.75, 1])}
        onIncline={() => setDpr(low ? [0.85, 1.25] : [1, 1.75])}
      />
      <AdaptiveDpr pixelated={false} />
      <Director reduced={reduced} />
      <Stream low={low} />
      <Particles count={low ? 700 : 2200} />
      <Workspace />
      <Timeline />
      <Constellation />
      <Gallery />
      <LabHorizon />
    </Canvas>
  );
}
