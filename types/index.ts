import type { JourneyChapter, Philosophy, WorkProject } from 'contentlayer/generated';

export type { JourneyChapter, WorkProject, Philosophy };

export interface JourneyChapterData {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  ritual: string;
  ritualLabel: string;
  color: string;
  bgColor: string;
  slug: string;
  body: string;
}

export interface WorkProjectData {
  title: string;
  description: string;
  role: string;
  year: string;
  tags: string[];
  link?: string;
  github?: string;
  image?: string;
  featured: boolean;
  slug: string;
  body: string;
}

export interface PhilosophyData {
  id: string;
  order: number;
  title: string;
  sanskrit?: string;
  principle: string;
  slug: string;
  body: string;
}

export type QualityTier = 'cinematic' | 'high' | 'medium' | 'lite';

export interface QualityConfig {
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

export interface JourneyState {
  threadPosition: number;
  chambersVisited: string[];
  ritualsCompleted: Ritual[];
  plantedTrees: Tree[];
  legacyLetters: LegacyLetter[];
  visitCount: number;
  firstVisit: number;
  preferences: QualityPrefs;
}

export interface Ritual {
  type: 'diya' | 'stone' | 'signature' | 'seed' | 'letter';
  chamberId: string;
  timestamp: number;
  data: Record<string, unknown>;
}

export interface Tree {
  id: string;
  coordinates: { x: number; y: number; z: number };
  plantedAt: number;
  growthStage: number;
  species: string;
}

export interface LegacyLetter {
  id: string;
  encryptedContent: string;
  timestamp: number;
  revealedAt?: number;
}

export interface QualityPrefs {
  tier: QualityTier;
  soundEnabled: boolean;
  language: 'en' | 'hi' | 'sa';
  reducedMotion: boolean;
  highContrast: boolean;
}

export interface ChapterVoiceConfig {
  base: number;
  timbre: 'sine' | 'fm' | 'additive' | 'granular';
  rhythm: 'breath' | 'heartbeat' | 'fibonacci' | 'chaos';
  binaural: { left: number; right: number };
}

export interface SEOData {
  title: string;
  description: string;
  ogImage: string;
  twitterCard: 'summary_large_image' | 'summary';
  jsonLd: Record<string, unknown>;
}
