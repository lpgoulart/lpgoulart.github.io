"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { colors } from "@/lib/tokens";

export const C = {
  ink: new THREE.Color(colors.ink),
  inkDeep: new THREE.Color(colors.inkDeep),
  inkRaised: new THREE.Color(colors.inkRaised),
  inkLine: new THREE.Color(colors.inkLine),
  pearl: new THREE.Color(colors.pearl),
  pearlDim: new THREE.Color(colors.pearlDim),
  pearlMist: new THREE.Color(colors.pearlMist),
  coral: new THREE.Color(colors.coral),
};

/**
 * Culls a whole environment when the camera is far from it — the world is
 * one continuous scene, but only nearby zones cost draw calls.
 */
export function Zone({ z, range = 48, children }: { z: number; range?: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ camera }) => {
    if (ref.current) ref.current.visible = Math.abs(camera.position.z - z) < range;
  });
  return <group ref={ref}>{children}</group>;
}

/** Thin pearl outline for any geometry, so forms read on dark and light grounds. */
export function Edges({
  geometry,
  color = colors.pearl,
  opacity = 0.35,
}: {
  geometry: THREE.BufferGeometry;
  color?: string;
  opacity?: number;
}) {
  const edges = useRef(new THREE.EdgesGeometry(geometry, 20));
  return (
    <lineSegments geometry={edges.current}>
      <lineBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </lineSegments>
  );
}

/** Frame-rate independent exponential damping. */
export const damp = THREE.MathUtils.damp;
