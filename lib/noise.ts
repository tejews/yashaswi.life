/**
 * Deterministic 2D value noise + fBm.
 *
 * Used to build the terrain height field on the CPU so the thread curve and
 * the terrain mesh always agree. No external dependency — a seeded hash
 * keeps the landscape stable across visits and builds.
 */

const SEED = 20261217;

function hash2(x: number, y: number): number {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(SEED, 144665)) | 0;
  h = (h ^ (h >>> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296; // [0, 1)
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Bilinearly interpolated value noise, returns [0, 1). */
export function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  const u = smoothstep(xf);
  const v = smoothstep(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** Fractal Brownian motion (4 octaves by default), returns [0, 1). */
export function fbm(x: number, y: number, octaves = 4): number {
  let sum = 0;
  let amp = 1;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(x * freq + i * 31.7, y * freq + i * 17.3) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return sum / norm;
}

/**
 * World-space terrain height at (x, z).
 *
 * Gentle rolling fBm hills + a ridged accent, with a circular falloff so
 * the landscape sinks into the void at its edges. Range is roughly
 * [-12, +28].
 */
export function terrainHeight(x: number, z: number): number {
  const base = fbm(x * 0.008 + 100, z * 0.008 + 100, 4);
  const ridgeRaw = fbm(x * 0.02 + 7, z * 0.02 + 3, 3);
  const ridge = (1 - Math.abs(2 * ridgeRaw - 1)) ** 2;
  let h = (base - 0.5) * 34 + ridge * 12;

  const d = Math.sqrt(x * x + z * z);
  const falloff = Math.max(0, 1 - (d / 190) ** 2.2);
  h = h * falloff - (1 - falloff) * 14;

  // Flatten a valley under the thread's start so the journey opens gently.
  const startDist = Math.sqrt((x + 120) ** 2 + (z - 40) ** 2);
  const startFlatten = Math.min(1, startDist / 60);
  return h * startFlatten;
}
