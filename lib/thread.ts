import { terrainHeight } from './noise';

/**
 * The "thread of light" — a single spline that the journey camera follows
 * and that the glowing ribbon traces through the terrain.
 *
 * t = 0 is the beginning of the journey (behind the hero), t = 1 the
 * far horizon. The four chambers (rituals) sit at fixed stations along
 * the path, roughly where each chapter section sits on the page.
 */

export interface ThreadSample {
  position: [number, number, number];
  tangent: [number, number, number];
}

export const CHAMBER_POSITIONS = [
  0.16, // origin — the first diya
  0.4, // struggles — the cairn stone
  0.64, // craft — the artisan's signature
  0.88, // future — the planted seed
] as const;

const CONTROL_POINTS: [number, number][] = [
  [-120, 40],
  [-80, 10],
  [-44, -14],
  [-10, -6],
  [26, 18],
  [62, 30],
  [98, 12],
  [132, -16],
  [158, 30],
  [182, 90],
];

function catmullRom(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const t2 = t * t;
  const t3 = t2 * t;
  const f = (a: number, b: number, c: number, d: number): number =>
    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
}

function groundXZ(t: number): [number, number] {
  const n = CONTROL_POINTS.length - 1;
  const clamped = Math.min(0.999999, Math.max(0, t));
  const seg = Math.min(n - 1, Math.floor(clamped * n));
  const local = (clamped - seg / n) * n;
  // Clamp every index into range so noUncheckedIndexedAccess sees plain tuples.
  const at = (i: number): [number, number] =>
    CONTROL_POINTS[Math.min(n, Math.max(0, i))] ?? CONTROL_POINTS[0]!;
  return catmullRom(at(seg - 1), at(seg), at(seg + 1), at(seg + 2), local);
}

/** Sample the thread at normalized t ∈ [0,1]. */
export function sampleThread(t: number): ThreadSample {
  const [x, z] = groundXZ(t);
  const y = terrainHeight(x, z) + 2.2;
  const [x2, z2] = groundXZ(Math.min(1, t + 0.002));
  const dx = x2 - x;
  const dz = z2 - z;
  const len = Math.hypot(dx, dz) || 1;
  return { position: [x, y, z], tangent: [dx / len, 0, dz / len] };
}

/** Full polyline the ribbon follows. */
export function threadPath(segments: number): ThreadSample[] {
  const out: ThreadSample[] = [];
  for (let i = 0; i <= segments; i++) {
    out.push(sampleThread(i / segments));
  }
  return out;
}

/** Camera look-target and position while "flying" along the thread at t. */
export function cameraForThread(t: number): {
  position: [number, number, number];
  lookAt: [number, number, number];
} {
  const ahead = sampleThread(Math.min(1, t + 0.045));
  const here = sampleThread(t);
  const [x, z] = ahead.position;
  return {
    position: [x - ahead.tangent[0] * 14, here.position[1] + 5.5, z - ahead.tangent[2] * 14],
    lookAt: [x, ahead.position[1] + 0.4, z],
  };
}
