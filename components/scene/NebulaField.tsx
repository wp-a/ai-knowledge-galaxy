"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useShouldAnimate } from "@/lib/animation/gsap";

function random(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function buildNebulaLayer(count: number, seed: number, radius: number, verticalScale: number) {
  const rand = random(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const palette = [
    new THREE.Color("#7fb8ff"),
    new THREE.Color("#8bbcff"),
    new THREE.Color("#6d77c8"),
    new THREE.Color("#9d8ef4"),
    new THREE.Color("#d8e1f7"),
  ];

  for (let index = 0; index < count; index += 1) {
    const spread = Math.pow(rand(), 0.42) * radius;
    const arm = Math.floor(rand() * 5);
    const angle = arm * 1.256 + spread * 0.04 + (rand() - 0.5) * 0.9;
    const jitter = (rand() - 0.5) * 16;
    const verticalJitter = (rand() - 0.5) * 26;
    const x = Math.cos(angle) * spread + jitter;
    const y = Math.sin(angle) * spread * verticalScale + verticalJitter;
    const z = (rand() - 0.5) * 78 + Math.sin(angle * 2.0) * 10;

    positions[index * 3] = x;
    positions[index * 3 + 1] = y;
    positions[index * 3 + 2] = z;

    const color = palette[Math.floor(rand() * palette.length)].clone();
    color.lerp(new THREE.Color("#050812"), rand() * 0.42);
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
    sizes[index] = 0.55 + Math.pow(rand(), 2.2) * 2.8;
    phases[index] = rand() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

  return geometry;
}

export function NebulaField() {
  const group = useRef<THREE.Group>(null);
  const denseMaterial = useRef<THREE.ShaderMaterial>(null);
  const dustMaterial = useRef<THREE.ShaderMaterial>(null);
  const animate = useShouldAnimate();
  const denseGeometry = useMemo(() => buildNebulaLayer(4200, 42, 98, 0.44), []);
  const dustGeometry = useMemo(() => buildNebulaLayer(1350, 180, 128, 0.55), []);

  useEffect(() => {
    return () => {
      denseGeometry.dispose();
      dustGeometry.dispose();
    };
  }, [denseGeometry, dustGeometry]);
  const shader = useMemo(
    () => ({
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        varying vec3 vColor;
        varying float vPulse;
        uniform float uTime;
        uniform float uScale;

        void main() {
          vColor = color;
          vPulse = 0.62 + 0.38 * sin(uTime * 1.8 + aPhase);
          vec3 displaced = position;
          displaced.xy += vec2(
            sin(uTime * 0.11 + aPhase) * 0.42,
            cos(uTime * 0.09 + aPhase * 1.7) * 0.32
          );
          vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
          gl_PointSize = aSize * uScale * vPulse * (180.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vPulse;

        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float radius = length(uv);
          float core = smoothstep(0.5, 0.0, radius);
          float halo = smoothstep(0.5, 0.12, radius) * 0.42;
          float alpha = (core + halo) * vPulse;
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(vColor * (1.0 + vPulse * 0.28), alpha);
        }
      `,
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) {
      return;
    }

    if (!animate) {
      return;
    }

    group.current.rotation.z += delta * 0.006;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.015;
    if (denseMaterial.current) {
      denseMaterial.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (dustMaterial.current) {
      dustMaterial.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group ref={group} position={[0, 0, -22]} rotation={[0.08, 0, -0.18]}>
      <points geometry={denseGeometry}>
        <shaderMaterial
          ref={denseMaterial}
          args={[
            {
              ...shader,
              uniforms: { uTime: { value: 0 }, uScale: { value: 0.68 } },
              vertexColors: true,
              transparent: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
            },
          ]}
        />
      </points>
      <points geometry={dustGeometry}>
        <shaderMaterial
          ref={dustMaterial}
          args={[
            {
              ...shader,
              uniforms: { uTime: { value: 0 }, uScale: { value: 0.32 } },
              vertexColors: true,
              transparent: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
            },
          ]}
        />
      </points>
    </group>
  );
}
