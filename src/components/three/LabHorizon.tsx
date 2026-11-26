"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { colors } from "@/lib/tokens";
import { lab, type LabItem } from "@/content/lab";
import { zones } from "@/lib/journey";
import { useUI } from "@/lib/store";
import { Zone, damp } from "./common";

/* ───────────────────────── Creative Lab ───────────────────────── */

function Specimen({ item, active }: { item: LabItem; active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const amt = useRef(0);
  const smellIdx = useMemo(() => new Set([5, 18, 27, 41, 52]), []);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    amt.current = damp(amt.current, active ? 1 : 0, 5, dt);
    const g = ref.current;
    if (!g) return;
    g.scale.setScalar(1 + amt.current * 0.15);
    if (item.shape === "helix" || item.shape === "orb" || item.shape === "page") g.rotation.y = t * (0.3 + amt.current * 0.8);
    if (item.shape === "arm") {
      const [a, b] = g.children as THREE.Object3D[];
      if (a) a.rotation.z = Math.sin(t * 0.8) * 0.4;
      if (b) b.rotation.z = -0.6 + Math.sin(t * 1.1) * 0.5;
    }
    if (item.shape === "grid") {
      g.children.forEach((c, i) => {
        const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (smellIdx.has(i)) m.emissiveIntensity = 0.4 + Math.abs(Math.sin(t * 3 + i)) * (0.6 + amt.current);
      });
    }
  });

  return (
    <group ref={ref}>
      {item.shape === "arm" && (
        // OMAF — an orthosis: two articulated segments around a joint
        <>
          <group position={[0, 0.3, 0]}>
            <mesh position={[0, 0.3, 0]}>
              <capsuleGeometry args={[0.07, 0.5, 6, 16]} />
              <meshStandardMaterial color={colors.pearl} wireframe />
            </mesh>
          </group>
          <group position={[0, 0.9, 0]}>
            <mesh position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <capsuleGeometry args={[0.06, 0.4, 6, 16]} />
              <meshStandardMaterial color={colors.pearl} wireframe />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial color={colors.coral} emissive={colors.coral} emissiveIntensity={0.8} />
            </mesh>
          </group>
        </>
      )}
      {item.shape === "grid" &&
        Array.from({ length: 64 }).map((_, i) => (
          <mesh key={i} position={[((i % 8) - 3.5) * 0.11, 0.45 + Math.floor(i / 8) * 0.11 - 0.35, 0]}>
            <boxGeometry args={[0.08, 0.08, 0.08]} />
            <meshStandardMaterial color={smellIdx.has(i) ? colors.coral : colors.inkRaised} emissive={colors.coral} emissiveIntensity={0} />
          </mesh>
        ))}
      {item.shape === "helix" &&
        Array.from({ length: 28 }).map((_, i) => {
          const a = i * 0.45;
          const y = 0.1 + i * 0.04;
          return (
            <group key={i}>
              <mesh position={[Math.cos(a) * 0.22, y, Math.sin(a) * 0.22]}>
                <sphereGeometry args={[0.03, 10, 10]} />
                <meshStandardMaterial color={colors.coral} emissive={colors.coral} emissiveIntensity={0.5} />
              </mesh>
              <mesh position={[Math.cos(a + Math.PI) * 0.22, y, Math.sin(a + Math.PI) * 0.22]}>
                <sphereGeometry args={[0.03, 10, 10]} />
                <meshStandardMaterial color={colors.pearl} />
              </mesh>
            </group>
          );
        })}
      {item.shape === "page" &&
        Array.from({ length: 6 }).map((_, i) => (
          <mesh key={i} position={[0, 0.25 + i * 0.13, 0]} rotation={[-0.3, i * 0.3, 0]}>
            <planeGeometry args={[0.55, 0.38]} />
            <meshStandardMaterial color={i === 5 ? colors.coral : colors.pearl} side={THREE.DoubleSide} transparent opacity={0.85 - i * 0.08} />
          </mesh>
        ))}
      {item.shape === "orb" && (
        <>
          <mesh position={[0, 0.65, 0]}>
            <torusKnotGeometry args={[0.24, 0.05, 160, 16, 2, 3]} />
            <meshStandardMaterial color={colors.pearl} wireframe />
          </mesh>
          <mesh position={[0, 0.65, 0]}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial color={colors.coral} emissive={colors.coral} emissiveIntensity={1} />
          </mesh>
        </>
      )}
    </group>
  );
}

function Lab() {
  const active = useUI((s) => s.hoverLab);
  return (
    <group position={zones.lab}>
      {/* lab floor: technical grid */}
      <gridHelper args={[22, 44, colors.coral, colors.inkLine]} position={[0, 0.001, 0]} />
      {lab.map((item, i) => {
        const a = ((i - (lab.length - 1) / 2) / lab.length) * Math.PI * 0.9;
        const r = 3.2;
        return (
          <group key={item.id} position={[Math.sin(a) * r, 0, -Math.cos(a) * r + 1]}>
            <mesh position={[0, 0.05, 0]}>
              <cylinderGeometry args={[0.45, 0.5, 0.1, 6]} />
              <meshStandardMaterial color={colors.inkRaised} roughness={0.5} metalness={0.3} />
            </mesh>
            <mesh position={[0, 0.101, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.38, 0.4, 6]} />
              <meshBasicMaterial color={active === item.id ? colors.coral : colors.pearl} transparent opacity={active === item.id ? 1 : 0.3} />
            </mesh>
            <group position={[0, 0.1, 0]}>
              <Specimen item={item} active={active === item.id} />
            </group>
          </group>
        );
      })}
    </group>
  );
}

/* ───────────────────────── Horizon / finale ───────────────────────── */

/**
 * The closing scene: the stream rises into a coral portal — the next
 * chapter. Echoes of every past environment orbit it (a monitor, a
 * knowledge tablet, a career tower, a constellation node, a project
 * frame, a lab specimen), so the story visibly completes.
 */
function Horizon() {
  const ring = useRef<THREE.Mesh>(null);
  const echoes = useRef<THREE.Group>(null);
  const sun = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 }, uCoral: { value: new THREE.Color(colors.coral) }, uPearl: { value: new THREE.Color(colors.pearl) } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          uniform float uTime; uniform vec3 uCoral; uniform vec3 uPearl; varying vec2 vUv;
          void main(){
            vec2 p = vUv - 0.5;
            float d = length(p);
            float core = smoothstep(0.5, 0.0, d);
            float bands = 0.5 + 0.5 * sin(d * 60.0 - uTime * 1.2);
            vec3 col = mix(uCoral, uPearl, pow(core, 3.0));
            float a = pow(core, 2.2) * (0.75 + bands * 0.25) * 0.42;
            gl_FragColor = vec4(col, a);
          }
        `,
      }),
    [],
  );

  useFrame(({ clock }, dt) => {
    sun.uniforms.uTime.value = clock.elapsedTime;
    if (ring.current) ring.current.rotation.z += dt * 0.08;
    if (echoes.current) echoes.current.rotation.z -= dt * 0.12;
  });

  const echoShapes = [
    <boxGeometry key="m" args={[0.36, 0.22, 0.02]} />,
    <boxGeometry key="t" args={[0.3, 0.2, 0.02]} />,
    <cylinderGeometry key="c" args={[0.06, 0.1, 0.4, 6]} />,
    <sphereGeometry key="s" args={[0.1, 16, 16]} />,
    <boxGeometry key="p" args={[0.38, 0.24, 0.03]} />,
    <torusKnotGeometry key="k" args={[0.09, 0.025, 64, 8]} />,
  ];

  return (
    <group position={zones.horizon}>
      <mesh position={[0, 0, -0.5]}>
        <planeGeometry args={[9, 9]} />
        <primitive object={sun} attach="material" />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[2.4, 0.03, 16, 200]} />
        <meshStandardMaterial color={colors.coral} emissive={colors.coral} emissiveIntensity={0.7} />
      </mesh>
      <mesh rotation={[0, 0, 0.3]}>
        <torusGeometry args={[2.75, 0.006, 8, 200]} />
        <meshBasicMaterial color={colors.pearl} transparent opacity={0.4} />
      </mesh>
      <group ref={echoes}>
        {echoShapes.map((geo, i) => {
          const a = (i / echoShapes.length) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 3.3, Math.sin(a) * 3.3, 0]} rotation={[0.4, a, 0]}>
              {geo}
              <meshStandardMaterial color={i % 2 ? colors.pearl : colors.inkRaised} emissive={colors.coral} emissiveIntensity={0.15} />
            </mesh>
          );
        })}
      </group>
      {/* horizon line */}
      <mesh position={[0, -3.4, 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 30]} />
        <meshStandardMaterial color={colors.inkDeep} roughness={0.9} />
      </mesh>
      <mesh position={[0, -3.39, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 0.02]} />
        <meshBasicMaterial color={colors.coral} transparent opacity={0.8} />
      </mesh>
      <pointLight color={colors.coral} intensity={4} distance={12} decay={1.6} position={[0, 0, 1]} />
    </group>
  );
}

export function LabHorizon() {
  return (
    <>
      <Zone z={zones.lab.z} range={30}>
        <Lab />
      </Zone>
      <Zone z={zones.horizon.z} range={34}>
        <Horizon />
      </Zone>
    </>
  );
}
