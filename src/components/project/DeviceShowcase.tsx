"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { colors } from "@/lib/tokens";
import type { Project } from "@/content/projects";
import { useCapabilities } from "@/hooks/useCapabilities";

/**
 * Interactive 3D device showcase. Three devices share one stage; switching
 * morphs between them (scale, rotation and a lid that opens on the laptop)
 * while the real screenshot plays on the active screen. Drag to orbit,
 * scroll/pinch to zoom. Falls back to framed images without WebGL.
 */
type Device = "desktop" | "tablet" | "mobile";
const devices: { id: Device; label: string }[] = [
  { id: "desktop", label: "Desktop" },
  { id: "tablet", label: "Tablet" },
  { id: "mobile", label: "Mobile" },
];

const damp = THREE.MathUtils.damp;

function ScreenMat({ src }: { src: string }) {
  const tex = useTexture(src);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  }, [tex]);
  return <meshBasicMaterial map={tex} toneMapped={false} />;
}

function useMorph(active: boolean) {
  const ref = useRef<THREE.Group>(null);
  const amt = useRef(active ? 1 : 0);
  useFrame((_, dt) => {
    amt.current = damp(amt.current, active ? 1 : 0, 5, dt);
    const g = ref.current;
    if (!g) return;
    const a = amt.current;
    g.scale.setScalar(Math.max(0.0001, a));
    g.rotation.y = (1 - a) * 1.2;
    g.position.y = (1 - a) * -0.6;
    g.visible = a > 0.01;
  });
  return { ref, amt };
}

function Laptop({ active, src }: { active: boolean; src: string }) {
  const { ref, amt } = useMorph(active);
  const lid = useRef<THREE.Group>(null);
  useFrame(() => {
    if (lid.current) lid.current.rotation.x = -Math.PI / 2 + amt.current * (Math.PI / 2 - 0.12);
  });
  return (
    <group ref={ref} position={[0, -0.1, 0]}>
      <RoundedBox args={[2.7, 0.07, 1.8]} radius={0.03} smoothness={3} position={[0, -0.85, 0.35]}>
        <meshStandardMaterial color={colors.inkRaised} metalness={0.6} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, -0.81, 0.62]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 0.95]} />
        <meshStandardMaterial color={colors.inkLine} roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.81, 1.0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.8, 0.42]} />
        <meshStandardMaterial color={colors.ink} roughness={0.4} />
      </mesh>
      <group ref={lid} position={[0, -0.82, -0.53]}>
        <group position={[0, 0.86, 0]}>
          <RoundedBox args={[2.7, 1.72, 0.05]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color={colors.inkRaised} metalness={0.6} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0, 0.027]}>
            <planeGeometry args={[2.52, 1.575]} />
            <Suspense fallback={<meshBasicMaterial color={colors.ink} />}>
              <ScreenMat src={src} />
            </Suspense>
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Slate({ active, src, w, h, bezel, radius }: { active: boolean; src: string; w: number; h: number; bezel: number; radius: number }) {
  const { ref } = useMorph(active);
  return (
    <group ref={ref}>
      <RoundedBox args={[w + bezel * 2, h + bezel * 2, 0.07]} radius={radius} smoothness={4}>
        <meshStandardMaterial color={colors.inkRaised} metalness={0.6} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.036]}>
        <planeGeometry args={[w, h]} />
        <Suspense fallback={<meshBasicMaterial color={colors.ink} />}>
          <ScreenMat src={src} />
        </Suspense>
      </mesh>
      <mesh position={[0, 0, -0.037]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[0.07, 24]} />
        <meshBasicMaterial color={colors.coral} />
      </mesh>
    </group>
  );
}

function Stage({ device, project }: { device: Device; project: Project }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color={colors.pearl} />
      <directionalLight position={[-4, 1, -3]} intensity={1.2} color={colors.coral} />
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.3}>
        <Laptop active={device === "desktop"} src={project.screens.desktop} />
        <Slate active={device === "tablet"} src={project.screens.tablet} w={1.38} h={1.985} bezel={0.07} radius={0.09} />
        <Slate active={device === "mobile"} src={project.screens.mobile} w={0.86} h={1.86} bezel={0.05} radius={0.12} />
      </Float>
      <ContactShadows position={[0, -1.15, 0]} opacity={0.5} scale={8} blur={2.6} far={3} color={colors.inkDeep} />
    </>
  );
}

export default function DeviceShowcase({ project }: { project: Project }) {
  const caps = useCapabilities();
  const [device, setDevice] = useState<Device>("desktop");
  const [inView, setInView] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const use3D = caps.ready && caps.webgl;

  // lazy-mount the canvas when the showcase approaches the viewport
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const i = devices.findIndex((d) => d.id === device);
    if (e.key === "ArrowRight") setDevice(devices[(i + 1) % 3].id);
    if (e.key === "ArrowLeft") setDevice(devices[(i + 2) % 3].id);
  };

  return (
    <div ref={wrap} className="relative">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-[radial-gradient(80%_70%_at_50%_40%,var(--ink-raised),var(--ink-deep))] sm:aspect-[16/10]">
        {use3D && inView ? (
          <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.3, 5.2], fov: 35 }} aria-label={`${project.name} shown on a ${device} device`} role="img">
            <Stage device={device} project={project} />
            <OrbitControls
              enablePan={false}
              minDistance={3.2}
              maxDistance={7.5}
              minPolarAngle={Math.PI / 3.2}
              maxPolarAngle={Math.PI / 1.85}
              minAzimuthAngle={-Math.PI / 3}
              maxAzimuthAngle={Math.PI / 3}
              enableDamping
              autoRotate={!caps.reducedMotion}
              autoRotateSpeed={0.35}
            />
          </Canvas>
        ) : (
          <div className="absolute inset-0 grid place-items-center p-8">
            <div className={`relative overflow-hidden rounded-xl border-[6px] border-ink-raised shadow-2xl ${device === "desktop" ? "aspect-[16/10] w-full max-w-3xl" : device === "tablet" ? "aspect-[820/1180] h-full" : "aspect-[390/844] h-full"}`}>
              <Image src={project.screens[device]} alt={`${project.name} on ${device}`} fill className="object-cover object-top" sizes="80vw" />
            </div>
          </div>
        )}
        <p className="eyebrow pointer-events-none absolute bottom-5 left-6 text-pearl/50" data-gl-only>
          Drag to orbit · scroll to zoom
        </p>
      </div>

      <div role="tablist" aria-label="Device preview" onKeyDown={onKey} className="absolute left-1/2 top-5 flex -translate-x-1/2 gap-1 rounded-full border border-pearl/10 bg-ink/70 p-1 backdrop-blur-md">
        {devices.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={device === d.id}
            tabIndex={device === d.id ? 0 : -1}
            onClick={() => setDevice(d.id)}
            className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${device === d.id ? "bg-coral text-ink" : "text-pearl/70 hover:text-pearl"}`}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
