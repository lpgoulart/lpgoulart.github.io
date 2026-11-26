"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { colors } from "@/lib/tokens";
import { stack, groups, type TechGroup } from "@/content/stack";
import { projects } from "@/content/projects";
import { experience } from "@/content/journey";
import { zones } from "@/lib/journey";
import { ui, useUI } from "@/lib/store";
import { Zone, damp } from "./common";

/**
 * The toolkit: accumulated knowledge condensed into a network. Four
 * clusters of technologies orbit a core of real work — roles (pearl
 * cubes) and projects (coral octahedra). Every line is a real link
 * between a tool and where it was used.
 */

const clusterDir: Record<TechGroup, THREE.Vector3> = {
  core: new THREE.Vector3(-1, 0.55, 0.35).normalize(),
  frameworks: new THREE.Vector3(1, 0.45, 0.2).normalize(),
  platform: new THREE.Vector3(0.7, -0.6, -0.4).normalize(),
  craft: new THREE.Vector3(-0.8, -0.5, -0.3).normalize(),
};

function useLayout() {
  return useMemo(() => {
    const anchors = new Map<string, { pos: THREE.Vector3; kind: "role" | "project"; label: string }>();
    const linked = new Set(stack.flatMap((t) => t.links));
    const ids = [...linked];
    ids.forEach((id, i) => {
      const a = (i / ids.length) * Math.PI * 2;
      const isProject = projects.some((p) => p.slug === id);
      const label = isProject ? projects.find((p) => p.slug === id)!.name : experience.find((e) => e.id === id)?.org ?? id;
      anchors.set(id, {
        pos: new THREE.Vector3(Math.cos(a) * 0.95, Math.sin(a * 3) * 0.25, Math.sin(a) * 0.95),
        kind: isProject ? "project" : "role",
        label,
      });
    });

    const byGroup: Record<string, number> = {};
    const techs = stack.map((t) => {
      const n = stack.filter((s) => s.group === t.group).length;
      const i = (byGroup[t.group] = (byGroup[t.group] ?? -1) + 1);
      const dir = clusterDir[t.group];
      const center = dir.clone().multiplyScalar(2.3);
      // fibonacci spread around the cluster center
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const off = new THREE.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)).multiplyScalar(0.62);
      return { ...t, pos: center.add(off) };
    });
    return { anchors, techs };
  }, []);
}

export function Constellation() {
  const { anchors, techs } = useLayout();
  const root = useRef<THREE.Group>(null);
  const hover = useUI((s) => s.hoverTech);
  const section = useUI((s) => s.section);
  const showLabels = section === 4;

  const allLines = useMemo(() => {
    const pts: number[] = [];
    techs.forEach((t) =>
      t.links.forEach((id) => {
        const a = anchors.get(id);
        if (a) pts.push(t.pos.x, t.pos.y, t.pos.z, a.pos.x, a.pos.y, a.pos.z);
      }),
    );
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [techs, anchors]);

  const hotLines = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const t = techs.find((x) => x.id === hover);
    const pts: number[] = [];
    if (t)
      t.links.forEach((id) => {
        const a = anchors.get(id);
        if (a) pts.push(t.pos.x, t.pos.y, t.pos.z, a.pos.x, a.pos.y, a.pos.z);
      });
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [hover, techs, anchors]);

  const spin = useRef(0.12);
  useFrame((_, dt) => {
    spin.current = damp(spin.current, hover ? 0 : 0.12, 4, dt);
    if (root.current) root.current.rotation.y += dt * spin.current;
  });

  const hotAnchors = new Set(techs.find((t) => t.id === hover)?.links ?? []);

  return (
    <Zone z={zones.stack.z} range={34}>
      <group ref={root} position={zones.stack}>
        {/* core */}
        <mesh>
          <icosahedronGeometry args={[0.32, 1]} />
          <meshStandardMaterial color={colors.inkRaised} emissive={colors.coral} emissiveIntensity={0.35} wireframe />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshBasicMaterial color={colors.coral} transparent opacity={0.05} depthWrite={false} />
        </mesh>

        <lineSegments geometry={allLines}>
          <lineBasicMaterial color={colors.pearl} transparent opacity={hover ? 0.05 : 0.16} depthWrite={false} />
        </lineSegments>
        <lineSegments geometry={hotLines}>
          <lineBasicMaterial color={colors.coral} transparent opacity={0.95} depthWrite={false} />
        </lineSegments>

        {[...anchors.entries()].map(([id, a]) => (
          <mesh key={id} position={a.pos} scale={hotAnchors.has(id) ? 1.6 : 1}>
            {a.kind === "project" ? <octahedronGeometry args={[0.07, 0]} /> : <boxGeometry args={[0.07, 0.07, 0.07]} />}
            <meshStandardMaterial
              color={a.kind === "project" ? colors.coral : colors.pearl}
              emissive={colors.coral}
              emissiveIntensity={a.kind === "project" ? 0.6 : hotAnchors.has(id) ? 0.8 : 0}
            />
            {showLabels && hotAnchors.has(id) && (
              <Html center distanceFactor={9} style={{ pointerEvents: "none" }} position={[0, 0.16, 0]}>
                <span className="whitespace-nowrap rounded-full bg-coral px-2 py-0.5 font-mono text-[10px] text-ink">{a.label}</span>
              </Html>
            )}
          </mesh>
        ))}

        {techs.map((t) => {
          const active = hover === t.id;
          return (
            <group key={t.id} position={t.pos}>
              <mesh
                onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                  e.stopPropagation();
                  ui.set({ hoverTech: t.id });
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  ui.set({ hoverTech: null });
                  document.body.style.cursor = "";
                }}
                scale={active ? 1.5 : 1}
              >
                <sphereGeometry args={[0.04 + t.level * 0.025, 20, 20]} />
                <meshStandardMaterial color={active ? colors.coral : colors.pearl} emissive={colors.coral} emissiveIntensity={active ? 1 : 0} roughness={0.3} />
              </mesh>
              {showLabels && (
                <Html center distanceFactor={9} position={[0, 0.17, 0]} style={{ pointerEvents: "none" }}>
                  <span
                    className={`whitespace-nowrap font-mono text-[11px] tracking-wide transition-colors ${
                      active ? "text-coral" : "text-pearl/70"
                    }`}
                  >
                    {t.name}
                  </span>
                </Html>
              )}
            </group>
          );
        })}

        {showLabels &&
          (Object.keys(groups) as TechGroup[]).map((g) => (
            <Html key={g} center distanceFactor={11} position={clusterDir[g].clone().multiplyScalar(3.35)} style={{ pointerEvents: "none" }}>
              <span className="eyebrow whitespace-nowrap text-coral/90">{groups[g].label}</span>
            </Html>
          ))}
      </group>
    </Zone>
  );
}
