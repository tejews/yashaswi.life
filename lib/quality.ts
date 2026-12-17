import type { QualityConfig, QualityTier } from '../types';

/**
 * Adaptive quality tiers.
 *
 * Cinematic — every effect on: post-processing, contour terrain, dense thread
 * High      — the default; full scene, no post
 * Medium    — coarser terrain, no glow samples
 * Lite      — minimal polys, silent, for weak devices / reduced motion
 */
export const QUALITY_CONFIGS: Record<QualityTier, QualityConfig> = {
  cinematic: {
    renderer: { antialias: true, alpha: true, powerPreference: 'high-performance' },
    shadows: { type: 2, bias: -0.0002, mapSize: 2048 },
    thread: { particles: 900, segments: 240, glowSamples: 48 },
    terrain: { resolution: 140, lodLevels: 3, contourLines: true },
    post: { bloom: true, dof: false, chromatic: true, fxaa: true },
    audio: { sampleRate: 48000, binaural: true, channels: 8 },
    targetFPS: 60,
    memoryBudget: 48,
  },
  high: {
    renderer: { antialias: true, alpha: true, powerPreference: 'default' },
    shadows: { type: 0, bias: 0, mapSize: 0 },
    thread: { particles: 500, segments: 160, glowSamples: 32 },
    terrain: { resolution: 96, lodLevels: 2, contourLines: true },
    post: { bloom: false, dof: false, chromatic: false, fxaa: true },
    audio: { sampleRate: 44100, binaural: true, channels: 4 },
    targetFPS: 60,
    memoryBudget: 32,
  },
  medium: {
    renderer: { antialias: false, alpha: true, powerPreference: 'default' },
    shadows: { type: 0, bias: 0, mapSize: 0 },
    thread: { particles: 240, segments: 96, glowSamples: 0 },
    terrain: { resolution: 64, lodLevels: 1, contourLines: false },
    post: { bloom: false, dof: false, chromatic: false, fxaa: false },
    audio: { sampleRate: 22050, binaural: false, channels: 2 },
    targetFPS: 45,
    memoryBudget: 20,
  },
  lite: {
    renderer: { antialias: false, alpha: true, powerPreference: 'low-power' },
    shadows: { type: 0, bias: 0, mapSize: 0 },
    thread: { particles: 120, segments: 64, glowSamples: 0 },
    terrain: { resolution: 40, lodLevels: 1, contourLines: false },
    post: { bloom: false, dof: false, chromatic: false, fxaa: false },
    audio: { sampleRate: 22050, binaural: false, channels: 0 },
    targetFPS: 30,
    memoryBudget: 10,
  },
};

/** Heuristic initial tier based on device capability. */
export function detectQualityTier(): QualityTier {
  if (typeof navigator === 'undefined') return 'high';
  const n = navigator as Navigator & {
    deviceMemory?: number;
    hardwareConcurrency?: number;
  };
  const cores = n.hardwareConcurrency ?? 4;
  const memory = n.deviceMemory ?? 8;
  const mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  if (reduced) return 'lite';
  if (mobile && memory <= 4) return 'medium';
  if (mobile) return 'high';
  if (cores <= 2 || memory <= 4) return 'medium';
  return 'high';
}
