"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { colors } from "@/lib/tokens";
import { scroll, ui } from "@/lib/store";
import { damp } from "./common";

/**
 * The developer workspace — hero and About scene. Each meaningful object
 * maps to an About facet (arm, monitor, books, globe); hovering either the
 * object or its card lights it in coral. A second monitor rises as the
 * visitor moves into About: the workspace grows with the story.
 */

const CODE = [
  "const journey = new Journey({",
  "  origin: 'Fundação Nokia · Mechatronics',",
  "  degree: 'UFRN · B.Tech IT',",
  "  role: 'Software Engineer @ CESAR',",
  "});",
  "",
  "journey.learn(['Angular', 'React', 'Vue']);",
  "journey.research('NefroAtlas');",
  "journey.ship(projects.filter(p => p.real));",
  "",
  "while (curious) {",
  "  build();",
  "  review();",
  "  improve();",
  "}",
];

function useCodeTexture() {
  const { canvas, ctx, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 600;
    const ctx = canvas.getContext("2d")!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return { canvas, ctx, texture };
  }, []);

  const lastChars = useRef(-1);
  const draw = (chars: number, caret: boolean) => {
    if (chars === lastChars.current && !caret) return;
    lastChars.current = chars;
    ctx.fillStyle = colors.inkDeep;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // window chrome
    ctx.fillStyle = colors.inkRaised;
    ctx.fillRect(0, 0, canvas.width, 44);
    ["#3a4357", "#3a4357", colors.coral].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(28 + i * 26, 22, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.font = "500 26px ui-monospace, Menlo, Consolas, monospace";
    let remaining = chars;
    let lastX = 70;
    let lastY = 92;
    CODE.forEach((line, i) => {
      const y = 92 + i * 34;
      ctx.fillStyle = "#4b556b";
      ctx.fillText(String(i + 1).padStart(2, " "), 18, y);
      if (remaining <= 0) return;
      const shown = line.slice(0, remaining);
      remaining -= line.length + 1;
      // light syntax colouring within the palette
      const tokens = shown.split(/('[^']*'?)/);
      let x = 70;
      tokens.forEach((t) => {
        ctx.fillStyle = t.startsWith("'") ? colors.coral : /^(const|new|while)/.test(t.trim()) ? colors.pearlDim : colors.pearl;
        ctx.fillText(t, x, y);
        x += ctx.measureText(t).width;
      });
      lastX = x;
      lastY = y;
    });
    if (caret) {
      ctx.fillStyle = colors.coral;
      ctx.fillRect(lastX + 2, lastY - 22, 12, 28);
    }
    texture.needsUpdate = true;
  };
  return { texture, draw };
}

type Facet = "arm" | "monitor" | "books" | "globe";

function useFacetGlow(id: Facet) {
  const mats = useRef<THREE.MeshStandardMaterial[]>([]);
  const glow = useRef(0);
  const register = (m: THREE.MeshStandardMaterial | null) => {
    if (m && !mats.current.includes(m)) mats.current.push(m);
  };
  useFrame((_, dt) => {
    const active = ui.get().aboutFacet === id ? 1 : 0;
    glow.current = damp(glow.current, active, 6, dt);
    for (const m of mats.current) m.emissiveIntensity = glow.current * 0.9;
  });
  const handlers = {
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      ui.set({ aboutFacet: id });
      document.body.style.cursor = "pointer";
    },
    onPointerOut: () => {
      ui.set({ aboutFacet: null });
      document.body.style.cursor = "";
    },
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      document.getElementById(`facet-${id}`)?.focus({ preventScroll: false });
    },
  };
  return { register, handlers };
}

function Monitor({ position, codeTex }: { position: [number, number, number]; codeTex: THREE.Texture }) {
  const { register, handlers } = useFacetGlow("monitor");
  return (
    <group position={position} {...handlers}>
      <RoundedBox args={[1.36, 0.82, 0.05]} radius={0.025} smoothness={3}>
        <meshStandardMaterial ref={register} color={colors.inkRaised} roughness={0.5} metalness={0.3} emissive={colors.coral} emissiveIntensity={0} />
      </RoundedBox>
      <mesh position={[0, 0, 0.027]}>
        <planeGeometry args={[1.28, 0.75]} />
        <meshBasicMaterial map={codeTex} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.5, -0.06]}>
        <boxGeometry args={[0.06, 0.26, 0.04]} />
        <meshStandardMaterial color={colors.inkLine} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.62, 0]}>
        <boxGeometry args={[0.36, 0.015, 0.2]} />
        <meshStandardMaterial color={colors.inkLine} metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

function RobotArm({ position }: { position: [number, number, number] }) {
  const { register, handlers } = useFacetGlow("arm");
  const j1 = useRef<THREE.Group>(null);
  const j2 = useRef<THREE.Group>(null);
  const j3 = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (j1.current) j1.current.rotation.y = Math.sin(t * 0.5) * 0.6;
    if (j2.current) j2.current.rotation.z = -0.5 + Math.sin(t * 0.7) * 0.25;
    if (j3.current) j3.current.rotation.z = 1.1 + Math.sin(t * 0.9 + 1) * 0.3;
  });
  const mat = (
    <meshStandardMaterial ref={register} color={colors.pearlDim} roughness={0.35} metalness={0.2} emissive={colors.coral} emissiveIntensity={0} />
  );
  return (
    <group position={position} {...handlers}>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.06, 24]} />
        <meshStandardMaterial color={colors.inkRaised} metalness={0.4} roughness={0.4} />
      </mesh>
      <group ref={j1} position={[0, 0.06, 0]}>
        <group ref={j2}>
          <mesh position={[0, 0.16, 0]}>
            <boxGeometry args={[0.05, 0.32, 0.05]} />
            {mat}
          </mesh>
          <group ref={j3} position={[0, 0.32, 0]}>
            <mesh>
              <sphereGeometry args={[0.038, 16, 16]} />
              <meshStandardMaterial color={colors.coral} emissive={colors.coral} emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[0, 0.12, 0]}>
              <boxGeometry args={[0.04, 0.24, 0.04]} />
              <meshStandardMaterial ref={register} color={colors.pearlDim} roughness={0.35} emissive={colors.coral} emissiveIntensity={0} />
            </mesh>
            <mesh position={[0, 0.25, 0]}>
              <coneGeometry args={[0.03, 0.06, 12]} />
              <meshStandardMaterial color={colors.inkLine} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

function Books({ position }: { position: [number, number, number] }) {
  const { register, handlers } = useFacetGlow("books");
  const spec: [number, number, string][] = [
    [0.07, 0.0, colors.pearl],
    [0.055, 0.12, colors.inkLine],
    [0.06, -0.08, colors.coral],
    [0.045, 0.05, colors.pearlDim],
  ];
  let y = 0;
  return (
    <group position={position} {...handlers}>
      {spec.map(([h, rot, c], i) => {
        y += h;
        return (
          <mesh key={i} position={[0, y - h / 2, 0]} rotation={[0, rot, 0]}>
            <boxGeometry args={[0.42, h, 0.3]} />
            <meshStandardMaterial ref={register} color={c} roughness={0.8} emissive={colors.coral} emissiveIntensity={0} />
          </mesh>
        );
      })}
    </group>
  );
}

function Globe({ position }: { position: [number, number, number] }) {
  const { register, handlers } = useFacetGlow("globe");
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.3;
  });
  return (
    <group position={position} {...handlers}>
      <mesh ref={ref} position={[0, 0.2, 0]}>
        <icosahedronGeometry args={[0.15, 2]} />
        <meshStandardMaterial ref={register} color={colors.pearl} wireframe emissive={colors.coral} emissiveIntensity={0} />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color={colors.inkRaised} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.04, 20]} />
        <meshStandardMaterial color={colors.inkLine} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.06, 8]} />
        <meshStandardMaterial color={colors.inkLine} />
      </mesh>
    </group>
  );
}

export function Workspace() {
  const { texture, draw } = useCodeTexture();
  const second = useRef<THREE.Group>(null);
  const rise = useRef(0);
  const total = CODE.reduce((n, l) => n + l.length + 1, 0);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ clock }, dt) => {
    // code types itself as the visitor reads the first two chapters
    const typed = Math.min(1, 0.18 + scroll.kSmooth / 3.2);
    const caret = Math.floor(clock.elapsedTime * 2) % 2 === 0;
    draw(Math.floor(typed * total), caret);

    // the second monitor rises once the About chapter begins: growing expertise
    rise.current = damp(rise.current, scroll.kSmooth > 1.4 ? 1 : 0, 3, dt);
    if (second.current) {
      second.current.position.y = 0.98 - 0.4 * (1 - rise.current);
      second.current.scale.setScalar(Math.max(0.001, rise.current));
    }
  });

  return (
    <group>
      {/* floor disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 64]} />
        <meshStandardMaterial color={colors.inkDeep} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[2.6, 2.612, 96]} />
        <meshBasicMaterial color={colors.coral} transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[4.2, 4.206, 96]} />
        <meshBasicMaterial color={colors.pearl} transparent opacity={0.12} />
      </mesh>

      {/* desk */}
      <RoundedBox args={[2.5, 0.06, 1.15]} radius={0.02} smoothness={2} position={[0, 0.95, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={colors.inkRaised} roughness={0.55} metalness={0.15} />
      </RoundedBox>
      {[-1.12, 1.12].map((x) =>
        [-0.45, 0.45].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.46, z]} castShadow>
            <boxGeometry args={[0.04, 0.92, 0.04]} />
            <meshStandardMaterial color={colors.inkLine} metalness={0.6} roughness={0.35} />
          </mesh>
        )),
      )}

      <Monitor position={[0, 1.6, -0.28]} codeTex={texture} />

      {/* the second, vertical monitor */}
      <group ref={second} position={[-0.98, 0.95, -0.18]} rotation={[0, 0.45, 0]}>
        <RoundedBox args={[0.42, 0.72, 0.04]} radius={0.02} smoothness={2} position={[0, 0.5, 0]}>
          <meshStandardMaterial color={colors.inkRaised} roughness={0.5} metalness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.5, 0.022]}>
          <planeGeometry args={[0.38, 0.66]} />
          <meshBasicMaterial color={colors.inkDeep} />
        </mesh>
        {Array.from({ length: 9 }).map((_, i) => (
          <mesh key={i} position={[-0.04 + (i % 3) * 0.02, 0.76 - i * 0.06, 0.024]}>
            <planeGeometry args={[0.18 + ((i * 37) % 10) / 80, 0.012]} />
            <meshBasicMaterial color={i % 4 === 0 ? colors.coral : colors.pearlDim} transparent opacity={0.7} />
          </mesh>
        ))}
      </group>

      {/* keyboard + trackpad */}
      <RoundedBox args={[0.82, 0.025, 0.26]} radius={0.01} smoothness={2} position={[0, 0.995, 0.22]}>
        <meshStandardMaterial color={colors.inkLine} roughness={0.6} />
      </RoundedBox>
      {Array.from({ length: 36 }).map((_, i) => (
        <mesh key={i} position={[-0.35 + (i % 12) * 0.064, 1.011, 0.14 + Math.floor(i / 12) * 0.07]}>
          <boxGeometry args={[0.05, 0.008, 0.05]} />
          <meshStandardMaterial color={i === 30 ? colors.coral : colors.pearlDim} roughness={0.7} />
        </mesh>
      ))}
      <RoundedBox args={[0.2, 0.01, 0.16]} radius={0.004} position={[0.58, 0.985, 0.24]}>
        <meshStandardMaterial color={colors.inkLine} roughness={0.4} />
      </RoundedBox>

      {/* mug */}
      <group position={[0.92, 0.98, 0.25]}>
        <mesh position={[0, 0.07, 0]}>
          <cylinderGeometry args={[0.055, 0.05, 0.14, 24]} />
          <meshStandardMaterial color={colors.pearl} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.056, 0.056, 0.025, 24]} />
          <meshStandardMaterial color={colors.coral} />
        </mesh>
        <mesh position={[0.065, 0.07, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.03, 0.009, 8, 16]} />
          <meshStandardMaterial color={colors.pearl} roughness={0.4} />
        </mesh>
      </group>

      <RobotArm position={[0.9, 0.98, -0.2]} />
      <Books position={[-0.72, 0.98, 0.22]} />
      <Globe position={[-1.08, 0.98, 0.32]} />

      {/* desk lamp with a warm coral bulb */}
      <group position={[0.55, 0.98, -0.42]}>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.07, 0.08, 0.02, 20]} />
          <meshStandardMaterial color={colors.inkLine} metalness={0.5} />
        </mesh>
        <mesh position={[-0.05, 0.25, 0]} rotation={[0, 0, 0.25]}>
          <cylinderGeometry args={[0.008, 0.008, 0.5, 8]} />
          <meshStandardMaterial color={colors.inkLine} metalness={0.5} />
        </mesh>
        <mesh position={[-0.13, 0.48, 0.05]} rotation={[0.4, 0, 0.9]}>
          <coneGeometry args={[0.06, 0.1, 20, 1, true]} />
          <meshStandardMaterial color={colors.inkLine} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[-0.16, 0.44, 0.08]} color={colors.coral} intensity={1.6} distance={2.2} decay={2} />
      </group>
    </group>
  );
}
