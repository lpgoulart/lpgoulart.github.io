"use client";

import { Suspense, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { colors } from "@/lib/tokens";
import { projects, type Project } from "@/content/projects";
import { zones } from "@/lib/journey";
import { ui, useUI } from "@/lib/store";
import { Zone, damp } from "./common";

/**
 * The project gallery: each project is a portal-frame showing its real
 * screen, standing on an installation that abstracts what the system does.
 * Clicking a portal dispatches `portal:navigate`, which the DOM transition
 * layer turns into a cinematic route change.
 */

const order = ["primeiro-ato", "ale-melo", "ironpace", "grotta", "adoggato"];

export function navigateToProject(slug: string) {
  window.dispatchEvent(new CustomEvent("portal:navigate", { detail: { slug } }));
}

function Screen({ src, w, h }: { src: string; w: number; h: number }) {
  const tex = useTexture(src);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    // cover-fit the 16:10 capture into the frame
    const imgAspect = (tex.image as HTMLImageElement).width / (tex.image as HTMLImageElement).height;
    const frameAspect = w / h;
    if (imgAspect > frameAspect) {
      tex.repeat.set(frameAspect / imgAspect, 1);
      tex.offset.set((1 - frameAspect / imgAspect) / 2, 0);
    } else {
      tex.repeat.set(1, imgAspect / frameAspect);
      tex.offset.set(0, 1 - imgAspect / frameAspect);
    }
  }, [tex, w, h]);
  return (
    <mesh position={[0, 0, 0.026]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

function Motif({ kind, active }: { kind: Project["motif"]; active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const speed = active ? 2.2 : 1;
    if (kind === "pace") g.children.forEach((c, i) => (c.rotation.z += dt * speed * (0.6 + i * 0.35) * (i % 2 ? -1 : 1)));
    if (kind === "pulse") g.children.forEach((c, i) => (c.scale.y = 0.3 + Math.abs(Math.sin(t * 2 * speed + i * 0.5)) * (i === 4 ? 2.2 : 0.8)));
    if (kind === "stage") g.rotation.y = Math.sin(t * 0.4 * speed) * 0.5;
    if (kind === "cliff") g.children.forEach((c, i) => (c.position.y = 0.06 + i * 0.09 + Math.sin(t * speed + i) * 0.01));
    if (kind === "home") g.rotation.y += dt * 0.4 * speed;
  });
  const coral = <meshStandardMaterial color={colors.coral} emissive={colors.coral} emissiveIntensity={active ? 0.9 : 0.35} />;
  const ink = <meshStandardMaterial color={colors.ink} roughness={0.5} />;

  return (
    <group ref={ref} position={[0, 0.02, 0.55]}>
      {kind === "pace" &&
        // swim · bike · run — three disciplines orbiting one goal
        [0.32, 0.24, 0.16].map((r, i) => (
          <mesh key={r} position={[0, 0.42, 0]} rotation={[0.2 * i, 0, 0]}>
            <torusGeometry args={[r, 0.012, 8, 64, Math.PI * 1.6]} />
            {i === 0 ? coral : ink}
          </mesh>
        ))}
      {kind === "pulse" &&
        Array.from({ length: 9 }).map((_, i) => (
          <mesh key={i} position={[-0.32 + i * 0.08, 0.15, 0]}>
            <boxGeometry args={[0.03, 0.2, 0.03]} />
            {i === 4 ? coral : ink}
          </mesh>
        ))}
      {kind === "stage" &&
        [-0.18, 0.18].map((x) => (
          <mesh key={x} position={[x, 0.32, 0]} rotation={[0, 0, x > 0 ? 0.25 : -0.25]}>
            <coneGeometry args={[0.16, 0.6, 24, 1, true]} />
            <meshBasicMaterial color={colors.coral} transparent opacity={active ? 0.35 : 0.18} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        ))}
      {kind === "cliff" &&
        Array.from({ length: 4 }).map((_, i) => (
          <mesh key={i} position={[-0.12 + i * 0.07, 0.06 + i * 0.09, 0]}>
            <boxGeometry args={[0.5 - i * 0.1, 0.08, 0.28]} />
            {i === 0 ? coral : ink}
          </mesh>
        ))}
      {kind === "home" && (
        <group position={[0, 0.2, 0]}>
          <mesh>
            <boxGeometry args={[0.3, 0.22, 0.3]} />
            {ink}
          </mesh>
          <mesh position={[0, 0.2, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[0.26, 0.18, 4]} />
            {coral}
          </mesh>
        </group>
      )}
    </group>
  );
}

function Portal({ project, position, scale }: { project: Project; position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  const border = useRef<THREE.MeshBasicMaterial>(null);
  const hovered = useUI((s) => s.hoverProject === project.slug);
  const hoverAmt = useRef(0);
  const w = 1.9;
  const h = 1.19;

  useFrame(({ pointer }, dt) => {
    hoverAmt.current = damp(hoverAmt.current, hovered ? 1 : 0, 6, dt);
    const g = group.current;
    if (!g) return;
    const s = scale * (1 + hoverAmt.current * 0.06);
    g.scale.setScalar(s);
    g.rotation.y = damp(g.rotation.y, hovered ? pointer.x * 0.25 : -position[0] * 0.06, 4, dt);
    g.rotation.x = damp(g.rotation.x, hovered ? -pointer.y * 0.12 : 0, 4, dt);
    if (border.current) border.current.opacity = 0.15 + hoverAmt.current * 0.85;
  });

  const handlers = {
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      ui.set({ hoverProject: project.slug });
      document.body.style.cursor = "pointer";
    },
    onPointerOut: () => {
      ui.set({ hoverProject: null });
      document.body.style.cursor = "";
    },
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      navigateToProject(project.slug);
    },
  };

  return (
    <group position={position}>
      {/* plinth */}
      <mesh position={[0, 0.06, 0.3]} receiveShadow>
        <cylinderGeometry args={[0.7 * scale, 0.75 * scale, 0.12, 48]} />
        <meshStandardMaterial color={colors.pearl} roughness={0.85} />
      </mesh>
      <group scale={scale} position={[0, 0.06, 0.3]}>
        <Motif kind={project.motif} active={hovered} />
      </group>

      <group ref={group} position={[0, 1.55 * scale + 0.3, 0]} {...handlers}>
        {/* coral glow border */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[w + 0.12, h + 0.12]} />
          <meshBasicMaterial ref={border} color={colors.coral} transparent opacity={0.15} toneMapped={false} />
        </mesh>
        <RoundedBox args={[w + 0.08, h + 0.08, 0.05]} radius={0.03} smoothness={3} castShadow>
          <meshStandardMaterial color={colors.ink} roughness={0.4} metalness={0.3} />
        </RoundedBox>
        <Suspense
          fallback={
            <mesh position={[0, 0, 0.026]}>
              <planeGeometry args={[w, h]} />
              <meshBasicMaterial color={colors.inkRaised} />
            </mesh>
          }
        >
          <Screen src={project.screens.desktop} w={w} h={h} />
        </Suspense>
        {project.status === "In development" && (
          <mesh position={[w / 2 - 0.12, h / 2 + 0.12, 0.03]}>
            <circleGeometry args={[0.05, 24]} />
            <meshBasicMaterial color={colors.coral} toneMapped={false} />
          </mesh>
        )}
      </group>
    </group>
  );
}

export function Gallery() {
  const { size } = useThree();
  const narrow = size.width < 768;
  const items = order.map((slug) => projects.find((p) => p.slug === slug)!);
  const spacing = narrow ? 2.4 : 3.1;

  return (
    <Zone z={zones.gallery.z} range={36}>
      <group position={zones.gallery}>
        {/* gallery floor: light editorial ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]} receiveShadow>
          <circleGeometry args={[14, 64]} />
          <meshStandardMaterial color={colors.pearlMist} roughness={1} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 2.2]}>
          <planeGeometry args={[16, 0.01]} />
          <meshBasicMaterial color={colors.coral} transparent opacity={0.6} />
        </mesh>

        {items.map((p, i) => {
          const offset = i - 2;
          const featured = p.featured;
          const x = offset * spacing;
          const z = -Math.abs(offset) * 0.9 + (featured ? 0.6 : 0);
          return <Portal key={p.slug} project={p} position={[x, 0, z]} scale={featured ? 1.22 : 0.92} />;
        })}
      </group>
    </Zone>
  );
}
