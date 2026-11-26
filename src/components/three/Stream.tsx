"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { streamCurve, streamUAtZ } from "@/lib/journey";
import { colors } from "@/lib/tokens";
import { scroll } from "@/lib/store";
import { damp } from "./common";

/**
 * The persistent Electric Coral data stream. It is the career timeline
 * made physical: it grows ahead of the camera as you scroll, pulses with
 * data, and its glowing head carries a point light through the world.
 */
const vert = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const frag = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform vec3 uColor;
  uniform vec3 uHot;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    float along = vUv.x;
    // fade when the camera passes close, so the stream never floods the frame
    float nearFade = smoothstep(1.2, 4.0, vDepth);
    float revealed = 1.0 - smoothstep(uReveal - 0.004, uReveal + 0.002, along);
    float trail = smoothstep(uReveal - 0.25, uReveal, along) * revealed;
    float pulse = pow(fract(along * 60.0 - uTime * 0.35), 18.0);
    float edge = 1.0 - abs(vUv.y - 0.5) * 2.0;
    vec3 col = mix(uColor, uHot, pulse * 0.8 + trail * 0.35);
    float a = revealed * (0.55 + pulse * 0.45 + trail * 0.25) * (0.35 + edge * 0.65) * uOpacity * nearFade;
    gl_FragColor = vec4(col, a);
  }
`;

export function Stream({ low }: { low: boolean }) {
  const core = useMemo(() => new THREE.TubeGeometry(streamCurve, low ? 500 : 1100, 0.022, 6, false), [low]);
  const glow = useMemo(() => new THREE.TubeGeometry(streamCurve, low ? 300 : 600, 0.09, 8, false), [low]);
  const head = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);
  const reveal = useRef(0.02);

  const coreMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uReveal: { value: 0 },
          uColor: { value: new THREE.Color(colors.coral) },
          uHot: { value: new THREE.Color(colors.pearl) },
          uOpacity: { value: 1 },
        },
      }),
    [],
  );
  const glowMat = useMemo(() => {
    const m = coreMat.clone();
    m.uniforms.uOpacity.value = 0.22;
    m.uniforms.uHot.value = new THREE.Color(colors.coral);
    return m;
  }, [coreMat]);

  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera, clock }, dt) => {
    // the stream reveals ~11 units ahead of the camera
    const target = streamUAtZ(camera.position.z - 11);
    reveal.current = damp(reveal.current, target, 2.5, dt);
    for (const m of [coreMat, glowMat]) {
      m.uniforms.uTime.value = clock.elapsedTime;
      m.uniforms.uReveal.value = reveal.current;
    }
    streamCurve.getPointAt(Math.min(0.999, reveal.current), tmp);
    if (head.current) {
      head.current.position.copy(tmp);
      const s = 1 + Math.sin(clock.elapsedTime * 3) * 0.15;
      head.current.scale.setScalar(s);
      head.current.visible = camera.position.distanceTo(tmp) > 3;
    }
    if (light.current) light.current.position.copy(tmp);
  });

  return (
    <group>
      <mesh geometry={glow} material={glowMat} frustumCulled={false} />
      <mesh geometry={core} material={coreMat} frustumCulled={false} />
      <group ref={head}>
        <mesh>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color={colors.pearl} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshBasicMaterial color={colors.coral} transparent opacity={0.25} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
      <pointLight ref={light} color={colors.coral} intensity={2.2} distance={5} decay={1.8} />
    </group>
  );
}

/** Atmospheric dust — pearl motes with a sparse coral minority. */
export function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const { geometry, material } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const pearl = new THREE.Color(colors.pearl);
    const coral = new THREE.Color(colors.coral);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 11 - 1;
      pos[i * 3 + 2] = 12 - Math.random() * 196;
      const c = Math.random() < 0.06 ? coral : pearl;
      col.set([c.r, c.g, c.b], i * 3);
      seed[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      uniforms: { uTime: { value: 0 }, uPixel: { value: 1 }, uLight: { value: 0 } },
      vertexShader: /* glsl */ `
        attribute float seed;
        uniform float uTime;
        uniform float uPixel;
        varying vec3 vColor;
        varying float vSeed;
        void main() {
          vColor = color;
          vSeed = seed;
          vec3 p = position;
          p.y += sin(uTime * 0.2 + seed * 40.0) * 0.25;
          p.x += cos(uTime * 0.15 + seed * 20.0) * 0.2;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (1.4 + seed * 2.6) * uPixel * (12.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uLight;
        varying vec3 vColor;
        varying float vSeed;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d) * (0.25 + vSeed * 0.45);
          // on light grounds, pearl motes turn to soft ink dust
          vec3 c = mix(vColor, vec3(0.08, 0.106, 0.165), uLight * step(0.5, vColor.g));
          gl_FragColor = vec4(c, a * (1.0 - uLight * 0.35));
        }
      `,
    });
    return { geometry: g, material: m };
  }, [count]);

  useFrame(({ clock, gl }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uPixel.value = gl.getPixelRatio();
    material.uniforms.uLight.value = scroll.light;
  });

  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}
