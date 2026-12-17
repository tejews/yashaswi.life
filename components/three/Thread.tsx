'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { threadPath } from '../../lib/thread';
import { PARTICLES_FRAG, PARTICLES_VERTEX, THREAD_FRAG, THREAD_VERTEX } from './shaders';

interface ThreadProps {
  segments: number;
  particles: number;
  /** Colors as [r,g,b] arrays. */
  colorA: [number, number, number];
  colorB: [number, number, number];
  colorC: [number, number, number];
  /** Mutable 0..1 journey progress — the component watches it every frame. */
  progressRef: React.MutableRefObject<number>;
}

export function Thread({ segments, particles, colorA, colorB, colorC, progressRef }: ThreadProps) {
  const ribbonRef = useRef<THREE.Mesh>(null);
  const points = useMemo(() => {
    return threadPath(segments).map(
      (s) => new THREE.Vector3(s.position[0], s.position[1], s.position[2])
    );
  }, [segments]);

  const ribbonGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.4);
    const tube = new THREE.TubeGeometry(curve, segments, 0.35, 6, false);
    return tube;
  }, [points, segments]);

  const ribbonUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uColorA: { value: new THREE.Color().setRGB(...colorA, THREE.SRGBColorSpace) },
      uColorB: { value: new THREE.Color().setRGB(...colorB, THREE.SRGBColorSpace) },
      uColorC: { value: new THREE.Color().setRGB(...colorC, THREE.SRGBColorSpace) },
      uOpacity: { value: 0.85 },
    }),
    [colorA, colorB, colorC]
  );

  const ribbonMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: THREAD_VERTEX,
        fragmentShader: THREAD_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: ribbonUniforms,
      }),
    [ribbonUniforms]
  );

  // Particles scattered along the path
  const particleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particles * 3);
    const aT = new Float32Array(particles);
    const aSeed = new Float32Array(particles);

    const path = threadPath(segments);
    for (let i = 0; i < particles; i++) {
      const t = i / particles;
      const idx = Math.min(segments, Math.max(0, Math.round(t * segments)));
      const sample = path[idx] ?? path[0]!;
      const jitter = 2.4;
      positions[i * 3] = sample.position[0] + (Math.random() - 0.5) * jitter;
      positions[i * 3 + 1] = sample.position[1] + Math.random() * 3.2;
      positions[i * 3 + 2] = sample.position[2] + (Math.random() - 0.5) * jitter;
      aT[i] = t;
      aSeed[i] = Math.random();
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1));
    return geo;
  }, [particles, segments]);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: {
        value: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2),
      },
      uColor: { value: new THREE.Color().setRGB(...colorC, THREE.SRGBColorSpace) },
    }),
    [colorC]
  );

  const particleMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: PARTICLES_VERTEX,
        fragmentShader: PARTICLES_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: particleUniforms,
      }),
    [particleUniforms]
  );

  useEffect(() => () => ribbonGeometry.dispose(), [ribbonGeometry]);
  useEffect(() => () => particleGeometry.dispose(), [particleGeometry]);
  useEffect(() => () => ribbonMaterial.dispose(), [ribbonMaterial]);
  useEffect(() => () => particleMaterial.dispose(), [particleMaterial]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const progress = progressRef.current;

    ribbonUniforms.uTime.value = t;
    ribbonUniforms.uProgress.value = progress;

    particleUniforms.uTime.value = t;
    particleUniforms.uProgress.value = progress;
  });

  return (
    <group>
      <mesh ref={ribbonRef} geometry={ribbonGeometry} material={ribbonMaterial} />
      <points geometry={particleGeometry} material={particleMaterial} />
    </group>
  );
}
