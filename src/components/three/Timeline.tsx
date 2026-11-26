"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { colors } from "@/lib/tokens";
import { education, experience } from "@/content/journey";
import { streamPointAtZ, zones } from "@/lib/journey";
import { Zone, Edges, damp } from "./common";

/**
 * Education → Experience: the same timeline continues along the coral
 * stream. Milestones are rings threaded on the stream. Education lives in
 * a light, abstract "knowledge field"; experience rises into progressively
 * more complex structures — the environment grows with the career.
 */

function MilestoneRing({ position, highlight, delay }: { position: THREE.Vector3; highlight?: boolean; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const lit = useRef(0);
  useFrame(({ camera, clock }, dt) => {
    // rings ignite as the camera passes them
    const near = camera.position.z - position.z < 9 ? 1 : 0;
    lit.current = damp(lit.current, near, 3, dt);
    if (!ref.current) return;
    const s = 0.6 + lit.current * 0.4 + Math.sin(clock.elapsedTime * 2 + delay) * 0.03;
    ref.current.scale.setScalar(s * (highlight ? 1.3 : 1));
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.25 + lit.current * 0.75;
  });
  return (
    <mesh ref={ref} position={position} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.28, 0.012, 8, 64]} />
      <meshBasicMaterial color={colors.coral} transparent opacity={0.3} toneMapped={false} />
    </mesh>
  );
}

function KnowledgeField() {
  const nodes = useMemo(
    () =>
      education.map((m, i) => {
        const z = THREE.MathUtils.lerp(zones.education.from, zones.education.to, i / (education.length - 1));
        return { m, p: streamPointAtZ(z), side: i % 2 === 0 ? -1 : 1 };
      }),
    [],
  );

  // abstract "ideas": floating ink wireframes in the pearl mist
  const ideas = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        pos: new THREE.Vector3((Math.random() - 0.5) * 16, Math.random() * 5 + 0.3, -17 - Math.random() * 20),
        s: 0.12 + Math.random() * 0.35,
        kind: i % 3,
        speed: 0.2 + Math.random() * 0.4,
      })),
    [],
  );
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((c, i) => {
      c.rotation.x = clock.elapsedTime * ideas[i].speed;
      c.rotation.y = clock.elapsedTime * ideas[i].speed * 0.7;
    });
  });

  return (
    <group>
      {/* concentric floor rings: the field of study */}
      {[3, 5.5, 8, 11].map((r, i) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -26]}>
          <ringGeometry args={[r, r + 0.012, 128]} />
          <meshBasicMaterial color={i === 0 ? colors.coral : colors.ink} transparent opacity={i === 0 ? 0.5 : 0.14} />
        </mesh>
      ))}

      <group ref={group}>
        {ideas.map((d, i) => (
          <mesh key={i} position={d.pos} scale={d.s}>
            {d.kind === 0 ? <icosahedronGeometry args={[1, 0]} /> : d.kind === 1 ? <octahedronGeometry args={[1, 0]} /> : <tetrahedronGeometry args={[1, 0]} />}
            <meshBasicMaterial color={colors.ink} wireframe transparent opacity={0.28} />
          </mesh>
        ))}
      </group>

      {nodes.map(({ m, p, side }, i) => (
        <group key={m.id}>
          <MilestoneRing position={p} highlight={m.highlight} delay={i} />
          {/* a tablet of knowledge hovering beside each milestone */}
          <group position={[p.x + side * 1.5, p.y + 0.55, p.z]} rotation={[0, -side * 0.35, 0]}>
            <RoundedBox args={[1.0, 0.64, 0.035]} radius={0.02} smoothness={2}>
              <meshStandardMaterial color={m.highlight ? colors.ink : colors.pearl} roughness={0.7} />
            </RoundedBox>
            <mesh position={[-0.32, 0.18, 0.02]}>
              <planeGeometry args={[0.22, 0.03]} />
              <meshBasicMaterial color={colors.coral} />
            </mesh>
            {[0, 1, 2].map((r) => (
              <mesh key={r} position={[-0.08 + r * 0.02, 0.04 - r * 0.1, 0.02]}>
                <planeGeometry args={[0.7 - r * 0.15, 0.025]} />
                <meshBasicMaterial color={m.highlight ? colors.pearlDim : colors.ink} transparent opacity={0.45} />
              </mesh>
            ))}
            {/* tether to the timeline */}
            <mesh position={[-side * 0.75, -0.4, 0]} rotation={[0, 0, side * 0.9]}>
              <cylinderGeometry args={[0.003, 0.003, 0.9, 4]} />
              <meshBasicMaterial color={colors.ink} transparent opacity={0.3} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

/** One structure per role; complexity grows with the index. */
function CareerStructure({ index, total, highlight }: { index: number; total: number; highlight?: boolean }) {
  const t = index / (total - 1);
  const ref = useRef<THREE.Group>(null);
  const box = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const ico = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * (0.1 + t * 0.2) * (index % 2 ? 1 : -1);
  });

  const layers = 1 + Math.round(t * 5);
  const height = 0.35 + t * 2.4;

  return (
    <group ref={ref}>
      {Array.from({ length: layers }).map((_, l) => {
        const s = 0.5 - l * (0.25 / layers) + t * 0.15;
        return (
          <group key={l} position={[0, (l + 0.5) * (height / layers), 0]} rotation={[0, l * 0.35, 0]} scale={[s, height / layers * 0.85, s]}>
            <mesh geometry={box}>
              <meshStandardMaterial color={colors.inkRaised} roughness={0.5} metalness={0.25} transparent opacity={0.92} />
            </mesh>
            <Edges geometry={box} opacity={0.25 + t * 0.35} />
          </group>
        );
      })}
      {index >= 4 && (
        <mesh position={[0, height + 0.35, 0]} scale={0.18 + t * 0.12} geometry={ico}>
          <meshStandardMaterial color={colors.pearl} wireframe />
        </mesh>
      )}
      {index >= 6 && (
        <mesh position={[0, height * 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.75 + t * 0.2, 0.008, 6, 96]} />
          <meshBasicMaterial color={colors.pearl} transparent opacity={0.5} />
        </mesh>
      )}
      {highlight && <Satellites radius={1.15} y={height * 0.7} />}
    </group>
  );
}

/** CESAR: four orbiting satellites — the clients served (HP, Petrobras, LG, Jabil). */
function Satellites({ radius, y }: { radius: number; y: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.45;
  });
  return (
    <group ref={ref} position={[0, y, 0]}>
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * radius, Math.sin(a * 2) * 0.2, Math.sin(a) * radius]}>
            <octahedronGeometry args={[0.07, 0]} />
            <meshStandardMaterial color={colors.coral} emissive={colors.coral} emissiveIntensity={0.8} />
          </mesh>
        );
      })}
    </group>
  );
}

function Ascent() {
  const nodes = useMemo(
    () =>
      experience.map((m, i) => {
        const z = THREE.MathUtils.lerp(zones.experience.from, zones.experience.to, i / (experience.length - 1));
        return { m, p: streamPointAtZ(z), side: i % 2 === 0 ? 1 : -1 };
      }),
    [],
  );
  return (
    <group>
      {/* a rising grid: the ground itself climbs with the career */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, i * 0.12, -38 - i * 2.6]}>
          <planeGeometry args={[9, 0.01]} />
          <meshBasicMaterial color={colors.pearl} transparent opacity={0.08 + i * 0.012} />
        </mesh>
      ))}
      {nodes.map(({ m, p, side }, i) => (
        <group key={m.id}>
          <MilestoneRing position={p} highlight={m.highlight} delay={i} />
          <group position={[p.x + side * (1.6 + i * 0.12), p.y - 1.6 - i * 0.05, p.z]}>
            <CareerStructure index={i} total={experience.length} highlight={m.highlight} />
          </group>
        </group>
      ))}
    </group>
  );
}

export function Timeline() {
  return (
    <>
      <Zone z={-26} range={30}>
        <KnowledgeField />
      </Zone>
      <Zone z={-54} range={36}>
        <Ascent />
      </Zone>
    </>
  );
}
