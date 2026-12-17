'use client';

import { Canvas } from '@react-three/fiber';
import { sampleThread } from '../../lib/thread';
import type { QualityConfig, QualityTier } from '../../types';
import { CameraRig } from './CameraRig';
import { Terrain } from './Terrain';
import { Thread } from './Thread';

interface Props {
  config: QualityConfig;
  tier: QualityTier;
  progressRef: React.MutableRefObject<number>;
}

// Dawn palette for the thread gradient: dawn → ember → thread
const THREAD_COLORS = {
  a: [0.55, 0.62, 0.72] as [number, number, number], // dawn (cool silver-blue)
  b: [0.96, 0.68, 0.35] as [number, number, number], // ember (warm gold)
  c: [0.85, 0.8, 0.92] as [number, number, number], // thread (pale lavender-white)
};

/**
 * Chamber markers: glowing monoliths at the four ritual stations,
 * lit by warm point lights so each chamber reads as a place, not a prop.
 */
function Chambers() {
  const stations = [0.16, 0.4, 0.64, 0.88];
  return (
    <group>
      {stations.map((at, i) => {
        const s = sampleThread(at + 0.001);
        return (
          <group key={i} position={[s.position[0], s.position[1] + 0.2, s.position[2]]}>
            <mesh position={[0, 1.4, 0]}>
              <boxGeometry args={[0.5, 2.6, 0.5]} />
              <meshStandardMaterial
                color="#2a2333"
                emissive="#c9a86a"
                emissiveIntensity={0.35}
                roughness={0.4}
                metalness={0.2}
              />
            </mesh>
            <pointLight
              position={[0, 3.2, 0]}
              color="#e8c37a"
              intensity={2.4}
              distance={26}
              decay={1.8}
            />
          </group>
        );
      })}
    </group>
  );
}

export function PrakashaCanvas({ config, tier, progressRef }: Props) {
  const dpr: [number, number] = [
    1,
    tier === 'cinematic'
      ? 1.5
      : tier === 'lite'
        ? 1
        : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.75),
  ];

  return (
    <Canvas
      dpr={dpr}
      gl={{
        antialias: config.renderer.antialias,
        alpha: config.renderer.alpha,
        powerPreference: config.renderer.powerPreference,
        stencil: false,
      }}
      camera={{ position: [-120, 12, 40], fov: 55, near: 0.5, far: 520 }}
      style={{ background: 'transparent' }}
    >
      <color attach="background" args={['#070707']} />
      <fog attach="fog" args={['#070707', 60, 340]} />

      <ambientLight intensity={0.35} color="#8a90b8" />
      <directionalLight position={[-80, 60, -40]} intensity={1.6} color="#d89848" />
      <hemisphereLight args={['#3a4a6a', '#14100c', 0.5]} />

      <Terrain resolution={config.terrain.resolution} />
      <Thread
        segments={config.thread.segments}
        particles={config.thread.particles}
        colorA={THREAD_COLORS.a}
        colorB={THREAD_COLORS.b}
        colorC={THREAD_COLORS.c}
        progressRef={progressRef}
      />
      <Chambers />
      <CameraRig progressRef={progressRef} fov={55} />
    </Canvas>
  );
}
