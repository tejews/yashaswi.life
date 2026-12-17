import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), ms);
  };
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= ms) {
      lastCall = now;
      fn(...args);
    }
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function prefersHighContrast(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-contrast: more)').matches;
}

export function prefersColorScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getInitialQualityTier(): QualityTier {
  if (typeof window === 'undefined') return 'high';

  const connection = (navigator as Navigator & { connection?: { effectiveType: string } })
    .connection;
  const isLowEnd = connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g';
  const isReducedMotion = prefersReducedMotion();
  const hardwareConcurrency = navigator.hardwareConcurrency || 4;
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;

  if (isReducedMotion || isLowEnd || hardwareConcurrency < 4 || deviceMemory < 4) {
    return 'lite';
  }
  if (hardwareConcurrency >= 8 && deviceMemory >= 8) {
    return 'cinematic';
  }
  if (hardwareConcurrency >= 6 && deviceMemory >= 6) {
    return 'high';
  }
  return 'medium';
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

export function easeOutQuart(t: number): number {
  return 1 - (1 - t) ** 4;
}

export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - 2 ** (-10 * t);
}

declare global {
  interface Navigator {
    connection?: { effectiveType: string };
    deviceMemory?: number;
  }
}

type QualityTier = 'cinematic' | 'high' | 'medium' | 'lite';

interface QualityConfig {
  renderer: {
    antialias: boolean;
    alpha: boolean;
    powerPreference: 'high-performance' | 'low-power' | 'default';
  };
  shadows: {
    type: number;
    bias: number;
    mapSize: number;
  };
  thread: {
    particles: number;
    segments: number;
    glowSamples: number;
  };
  terrain: {
    resolution: number;
    lodLevels: number;
    contourLines: boolean;
  };
  post: {
    bloom: boolean;
    dof: boolean;
    chromatic: boolean;
    fxaa: boolean;
  };
  audio: {
    sampleRate: number;
    binaural: boolean;
    channels: number;
  };
  targetFPS: number;
  memoryBudget: number;
}
