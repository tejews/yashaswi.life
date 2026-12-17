#!/usr/bin/env node
/**
 * scripts/gen-og.mjs — generate the Open Graph card images for yashaswi.life.
 *
 * Run from the project root (no dependencies, no npm installs):
 *
 *   node scripts/gen-og.mjs
 *
 * Outputs:
 *   public/og-home.png    1200x630 — hero card: luminous diagonal "thread"
 *                          sine curve, radial glow at its bend, and the
 *                          "yashaswi.life" wordmark with tagline (5x7
 *                          bitmap font, hand-authored, English only).
 *   public/og-default.png 1200x630 — default card: soft radial ember glow
 *                          with centered "YASHASWI".
 *
 * The PNGs are encoded by hand: IHDR + raw filter-0 8-bit-RGB scanlines +
 * IDAT (node:zlib deflateSync) + IEND, with a small CRC32 implementation.
 * No image libraries are used.
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200;
const H = 630;

/* ------------------------------------------------------------------ */
/* 5x7 bitmap font (hand-authored, MSB = leftmost pixel).             */
/* 14 = 01110, 31 = 11111, 17 = 10001, etc.                            */
/* ------------------------------------------------------------------ */

const FONT = {
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [14, 17, 16, 16, 16, 17, 14],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [14, 17, 16, 23, 17, 17, 15],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14],
  J: [7, 2, 2, 2, 2, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 31, 21, 17, 17, 17],
  N: [17, 25, 21, 19, 17, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 10, 10, 4],
  W: [17, 17, 17, 21, 31, 27, 17],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  a: [0, 0, 14, 1, 31, 17, 15],
  b: [16, 16, 16, 22, 17, 17, 30],
  c: [0, 0, 14, 17, 0, 17, 14],
  d: [1, 1, 1, 13, 17, 17, 15],
  e: [0, 0, 14, 17, 31, 1, 14],
  f: [6, 2, 2, 14, 2, 2, 2],
  g: [0, 14, 17, 31, 17, 1, 30],
  h: [16, 16, 16, 22, 17, 17, 17],
  i: [4, 0, 4, 4, 4, 4, 4],
  j: [2, 0, 2, 2, 2, 2, 13],
  k: [16, 16, 16, 18, 20, 18, 17],
  l: [12, 4, 4, 4, 4, 4, 4],
  m: [0, 0, 27, 21, 17, 17, 17],
  n: [0, 0, 22, 17, 17, 17, 17],
  o: [0, 0, 14, 17, 17, 17, 14],
  p: [0, 0, 22, 17, 30, 16, 16],
  q: [0, 0, 13, 17, 31, 1, 1],
  r: [0, 0, 22, 24, 16, 16, 16],
  s: [0, 0, 15, 16, 14, 1, 30],
  t: [0, 2, 30, 2, 2, 2, 6],
  u: [0, 0, 17, 17, 17, 21, 31],
  v: [0, 0, 17, 17, 10, 10, 4],
  w: [0, 0, 17, 17, 21, 31, 10],
  x: [0, 0, 17, 10, 4, 10, 17],
  y: [0, 0, 17, 17, 31, 1, 30],
  z: [0, 0, 31, 2, 4, 8, 31],
  ' ': [0, 0, 0, 0, 0, 0, 0],
  '.': [0, 0, 0, 0, 0, 4, 4],
};

const GLYPH_W = 5;
const GLYPH_H = 7;
const GLYPH_GAP = 1;

/** Width of a string in pixels at a given integer scale. */
function textWidth(text, scale) {
  return text.length * ((GLYPH_W + GLYPH_GAP) * scale) - GLYPH_GAP * scale;
}

/**
 * Alpha-composite bitmap text onto an RGB channel buffer.
 * `buf` is a flat Float32Array of length W*H*3.
 */
function drawText(buf, text, x0, y0, scale, color, alpha) {
  for (let k = 0; k < text.length; k++) {
    const glyph = FONT[text.charAt(k)] ?? FONT[' '];
    if (glyph === undefined) continue;
    const gx = x0 + k * (GLYPH_W + GLYPH_GAP) * scale;
    for (let row = 0; row < GLYPH_H; row++) {
      const bits = glyph[row] ?? 0;
      for (let col = 0; col < GLYPH_W; col++) {
        if (!(bits & (1 << (GLYPH_W - 1 - col)))) continue;
        for (let sy = 0; sy < scale; sy++) {
          const y = y0 + row * scale + sy;
          if (y < 0 || y >= H) continue;
          for (let sx = 0; sx < scale; sx++) {
            const x = gx + col * scale + sx;
            if (x < 0 || x >= W) continue;
            const i = (y * W + x) * 3;
            const base = 1 - alpha;
            buf[i] = buf[i] * base + (color[0] ?? 0) * alpha;
            buf[i + 1] = buf[i + 1] * base + (color[1] ?? 0) * alpha;
            buf[i + 2] = buf[i + 2] * base + (color[2] ?? 0) * alpha;
          }
        }
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Compositing helpers on a W*H*3 Float32Array                         */
/* ------------------------------------------------------------------ */

/** Vertical gradient background: void #070707 -> ember #1a1210. */
function fillGradient(buf) {
  const top = [7, 7, 7];
  const bottom = [26, 18, 16];
  for (let y = 0; y < H; y++) {
    const t = y / (H - 1);
    const r = top[0] + (bottom[0] - top[0]) * t;
    const g = top[1] + (bottom[1] - top[1]) * t;
    const b = top[2] + (bottom[2] - top[2]) * t;
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3;
      buf[i] = r;
      buf[i + 1] = g;
      buf[i + 2] = b;
    }
  }
}

/** Additive Gaussian radial glow centered at (cx, cy). */
function addRadial(buf, cx, cy, sigma, color, strength) {
  const s2 = 2 * sigma * sigma;
  const reach = Math.ceil(sigma * 3.6);
  const x0 = Math.max(0, Math.round(cx - reach));
  const x1 = Math.min(W - 1, Math.round(cx + reach));
  const y0 = Math.max(0, Math.round(cy - reach));
  const y1 = Math.min(H - 1, Math.round(cy + reach));
  for (let y = y0; y <= y1; y++) {
    const dy = y - cy;
    for (let x = x0; x <= x1; x++) {
      const dx = x - cx;
      const a = Math.exp(-(dx * dx + dy * dy) / s2) * strength;
      if (a < 0.002) continue;
      const i = (y * W + x) * 3;
      buf[i] += (color[0] ?? 0) * a;
      buf[i + 1] += (color[1] ?? 0) * a;
      buf[i + 2] += (color[2] ?? 0) * a;
    }
  }
}

/**
 * The luminous "thread": a tilted sine curve across the middle of the
 * card with a ~6px additive warm core fading softly, plus a subtle
 * radial glow where the curve bends.
 */
function addThread(buf) {
  const K = 0.0085; // angular frequency
  const A = 62; // amplitude (px)
  const TILT = -0.055; // px per px of diagonal drift
  const PHASE = 0.9;
  const warm = [240, 200, 106]; // #f0c86a

  const f = new Float64Array(W);
  const s = new Float64Array(W);
  for (let x = 0; x < W; x++) {
    f[x] = H * 0.52 + TILT * x + A * Math.sin(K * x + PHASE);
    s[x] = Math.sqrt(1 + (-TILT + A * K * Math.cos(K * x + PHASE)) ** 2);
  }

  const reach = Math.ceil(A) + 40;
  for (let x = 0; x < W; x++) {
    const fy = f[x];
    if (fy === undefined || s[x] === undefined) continue;
    const sy = s[x];
    const y0 = Math.max(0, Math.floor(fy - reach));
    const y1 = Math.min(H - 1, Math.ceil(fy + reach));
    for (let y = y0; y <= y1; y++) {
      const d = Math.abs(y - fy) / sy; // perpendicular distance
      const core = Math.max(0, 1 - d / 3.5); // ~6px core with falloff
      const halo = Math.exp(-d / 34) * 0.32; // soft outer glow
      const a = Math.min(1.15, 0.95 * core + halo);
      if (a < 0.004) continue;
      const i = (y * W + x) * 3;
      buf[i] += warm[0] * a;
      buf[i + 1] += warm[1] * a;
      buf[i + 2] += warm[2] * a;
    }
  }

  // Where the curve bends: the second sine peak (Kx + PHASE = pi/2 + 2pi).
  const bendX = Math.round((Math.PI / 2 + 2 * Math.PI - PHASE) / K);
  const bendY = f[bendX] ?? H * 0.5;
  addRadial(buf, bendX, bendY, 110, warm, 0.22);
}

/* ------------------------------------------------------------------ */
/* PNG encoder (IHDR + filter-0 scanlines + IDAT + IEND, CRC32)        */
/* ------------------------------------------------------------------ */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

/** Encode an RGB Float32Array (W*H*3) as a PNG buffer. */
function encodePng(buf) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: truecolor RGB
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = W * 3 + 1;
  const raw = Buffer.alloc(stride * H);
  for (let y = 0; y < H; y++) {
    raw[y * stride] = 0; // filter type 0 for every row
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3;
      const p = y * stride + 1 + x * 3;
      raw[p] = Math.min(255, Math.max(0, Math.round(buf[i] ?? 0)));
      raw[p + 1] = Math.min(255, Math.max(0, Math.round(buf[i + 1] ?? 0)));
      raw[p + 2] = Math.min(255, Math.max(0, Math.round(buf[i + 2] ?? 0)));
    }
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

function renderHome() {
  const buf = new Float32Array(W * H * 3);
  fillGradient(buf);
  addThread(buf);
  addRadial(buf, 220, 160, 140, [200, 170, 130], 0.08); // faint top-left ambience

  const warmWhite = [242, 236, 224];
  const dimWarm = [154, 132, 112];
  drawText(buf, 'yashaswi.life', 88, H - 96, 4, warmWhite, 0.96);
  drawText(buf, 'A LIFE TOLD IN LIGHT', 90, H - 96 + 28 + 16, 2, dimWarm, 0.9);
  return encodePng(buf);
}

function renderDefault() {
  const buf = new Float32Array(W * H * 3);
  fillGradient(buf);
  addRadial(buf, W / 2, H / 2, 260, [233, 150, 86], 0.32); // soft radial ember glow

  const warmWhite = [242, 236, 224];
  const dimWarm = [170, 146, 124];
  const word = 'YASHASWI';
  const wordScale = 7;
  const wordW = textWidth(word, wordScale);
  const tag = 'A LIFE TOLD IN LIGHT';
  const tagScale = 2;
  const tagW = textWidth(tag, tagScale);
  const blockH = GLYPH_H * wordScale + 24 + GLYPH_H * tagScale;
  const topY = Math.round((H - blockH) / 2);
  drawText(buf, word, Math.round((W - wordW) / 2), topY, wordScale, warmWhite, 0.96);
  drawText(
    buf,
    tag,
    Math.round((W - tagW) / 2),
    topY + GLYPH_H * wordScale + 24,
    tagScale,
    dimWarm,
    0.9
  );
  return encodePng(buf);
}

function main() {
  const outDir = join(ROOT, 'public');
  mkdirSync(outDir, { recursive: true });

  const targets = [
    ['og-home.png', renderHome()],
    ['og-default.png', renderDefault()],
  ];
  for (const [name, png] of targets) {
    const outPath = join(outDir, name);
    writeFileSync(outPath, png);
  }
}

main();
