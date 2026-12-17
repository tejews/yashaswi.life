'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { terrainHeight } from '../../lib/noise';

/**
 * The terrain mesh: one PlaneGeometry deformed by the deterministic
 * fBm height field, vertex-colored by elevation so the land rises from
 * void into a warm dawn palette. Static after build — no per-frame work.
 */

// oklch→rgb approximations in sRGB space (scene renders without tone mapping
// surprises; keep values hand-tuned).
const PALETTE = [
  new THREE.Color('#0a0908'), // void
  new THREE.Color('#14100c'), // deep
  new THREE.Color('#241a12'), // memory
  new THREE.Color('#3a2a1a'), // thread (warm)
  new THREE.Color('#8a5a2a'), // growth
  new THREE.Color('#d89848'), // ember
];

function colorForHeight(h: number, out: THREE.Color) {
  // h range ~ [-14, 28] → 0..1
  const t = THREE.MathUtils.clamp((h + 14) / 42, 0, 1);
  const scaled = t * (PALETTE.length - 1);
  const i = Math.min(PALETTE.length - 2, Math.floor(scaled));
  const f = scaled - i;
  const a = PALETTE[i] ?? PALETTE[0]!;
  const b = PALETTE[i + 1] ?? PALETTE[PALETTE.length - 1]!;
  out.copy(a).lerp(b, f);
}

export function Terrain({ resolution }: { resolution: number }) {
  const geometry = useMemo(() => {
    const size = 420;
    const geo = new THREE.PlaneGeometry(size, size, resolution, resolution);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes['position'] as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      colorForHeight(h, c);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, [resolution]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} metalness={0} flatShading dithering />
    </mesh>
  );
}
