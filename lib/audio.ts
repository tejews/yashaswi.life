/**
 * Prakāsha Sūtra — generative sound engine.
 *
 * A tiny Web Audio synth, no samples:
 *  - a breathing drone (three detuned oscillators through a slow lowpass
 *    sweep, an optional binaural beat when supported)
 *  - ritual chimes: short additive partials with exponential decay
 *
 * Everything is lazily created on the first user gesture (browser
 * autoplay policy) and respects the journey's `soundEnabled` pref.
 */

export type RitualType = 'diya' | 'stone' | 'signature' | 'seed' | 'letter';

interface Voice {
  base: number;
  partials: number[]; // multiplicative ratios, amplitudes scaled down
  timbre: 'sine' | 'fm' | 'additive';
}

/** One voice per ritual — each chamber has its own register. */
const RITUAL_VOICES: Record<RitualType, Voice> = {
  diya: { base: 392.0, partials: [1, 2.01, 3.02, 4.1], timbre: 'additive' },
  stone: { base: 196.0, partials: [1, 1.5, 2.99], timbre: 'fm' },
  signature: { base: 293.66, partials: [1, 1.5, 2.0, 3.01, 4.5], timbre: 'additive' },
  seed: { base: 523.25, partials: [1, 1.26, 2.0], timbre: 'sine' },
  letter: { base: 440.0, partials: [1, 2.0], timbre: 'sine' },
};

// Chapter drones: a slow, barely-there pad per station on the thread.
const CHAPTER_DRONE_HZ: Record<string, number> = {
  origin: 110.0,
  struggles: 82.41,
  craft: 98.0,
  future: 130.81,
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let soundEnabled = true;

interface DroneNodes {
  oscs: OscillatorNode[];
  lfo: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
}
let drone: DroneNodes | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    // Gentle limiter so nothing ever clips.
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -18;
    limiter.knee.value = 12;
    limiter.ratio.value = 6;
    master.connect(limiter);
    limiter.connect(ctx.destination);
  }
  return ctx;
}

/** Must be called from a user gesture before any sound. */
export function resumeAudio() {
  const c = ensureContext();
  if (c && c.state === 'suspended') void c.resume();
}

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled;
  if (!enabled && master && ctx) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
  }
}

/** A soft chime for completing a ritual. Fire-and-forget. */
export function playRitualChime(type: RitualType) {
  if (!soundEnabled) return;
  const c = ensureContext();
  if (!c || !master) return;

  const v = RITUAL_VOICES[type];
  const now = c.currentTime;

  master.gain.cancelScheduledValues(now);
  master.gain.setTargetAtTime(0.5, now, 0.05);
  // Fade the master back down unless a drone is running.
  if (!drone) {
    master.gain.setTargetAtTime(0, now + 2.4, 0.6);
  }

  v.partials.forEach((ratio, i) => {
    const osc = c.createOscillator();
    const g = c.createGain();
    const amp = 0.16 / (i + 1);

    if (v.timbre === 'sine') {
      osc.type = 'sine';
      osc.frequency.value = v.base * ratio;
    } else if (v.timbre === 'fm') {
      osc.type = 'sine';
      const mod = c.createOscillator();
      const modGain = c.createGain();
      mod.type = 'sine';
      mod.frequency.value = v.base * ratio * 1.004;
      modGain.gain.value = 22;
      mod.connect(modGain).connect(osc.frequency);
      mod.start(now);
      osc.frequency.value = v.base * ratio * 0.999;
      // stop the modulator with the voice
      setTimeout(() => mod.stop(now + 3.2), 3200);
    } else {
      osc.type = 'triangle';
      osc.frequency.value = v.base * ratio;
    }

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(amp, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6 + i * 0.15);

    osc.connect(g).connect(master!);
    osc.start(now);
    osc.stop(now + 3.0 + i * 0.15);
  });
}

/**
 * A per-chapter ambient drone with optional binaural beat.
 * Left/right detuned carriers create a very low beat frequency
 * (default 4–7 Hz — alpha band, the "thinking" band).
 */
export function startChapterDrone(chapterId: string, binaural: boolean) {
  if (!soundEnabled) return;
  const c = ensureContext();
  if (!c || !master) return;
  stopChapterDrone();

  const base = CHAPTER_DRONE_HZ[chapterId] ?? 110;
  const now = c.currentTime;

  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.setTargetAtTime(0.055, now, 1.4);

  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 420;
  lp.Q.value = 0.4;

  // Slow breathing on the filter — like air through a cave mouth.
  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.frequency.value = 0.05;
  lfoGain.gain.value = 160;
  lfo.connect(lfoGain).connect(lp.frequency);
  lfo.start(now);

  const stereo = c.createStereoPanner ? c.createStereoPanner() : null;

  const carriers: OscillatorNode[] = [];
  const make = (freq: number, pan: number) => {
    const o = c.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq;
    const g = c.createGain();
    g.gain.value = 0.5;
    o.connect(g);
    let target: AudioNode = g;
    if (stereo) {
      const p = stereo;
      p.pan.value = pan;
      g.connect(p);
      target = p;
    }
    target.connect(lp);
    o.start(now);
    carriers.push(o);
  };

  if (binaural) {
    make(base, -1);
    make(base + 5.5, 1); // 5.5 Hz beat
  } else {
    make(base, 0);
    make(base * 1.5, 0);
  }

  gain.connect(master);
  lp.connect(gain);

  drone = {
    oscs: carriers,
    lfo,
    filter: lp,
    gain,
  };

  // Keep master up while a drone is running.
  master.gain.cancelScheduledValues(now);
  master.gain.setTargetAtTime(0.5, now, 0.4);
}

export function stopChapterDrone() {
  if (!drone || !ctx || !master) return;
  const d = drone;
  const now = ctx.currentTime;
  d.gain.gain.setTargetAtTime(0.0001, now, 0.5);
  const oscs = d.oscs;
  const lfo = d.lfo;
  setTimeout(() => {
    oscs.forEach((o) => o.stop());
    lfo.stop();
  }, 1600);
  drone = null;
  master.gain.setTargetAtTime(0, now + 2.2, 0.6);
}
