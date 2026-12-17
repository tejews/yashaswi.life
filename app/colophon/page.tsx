import { JsonLd } from '@/components/JsonLd';
import { SubPageShell } from '@/components/layout/PageShell';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Colophon',
  description:
    'Technical and design notes on the making of yashaswi.life — typography, color, motion, 3D, audio, and the stack behind the journey.',
};

export default function ColophonPage() {
  return (
    <SubPageShell title="Colophon" path="/colophon">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://yashaswi.life/colophon',
          url: 'https://yashaswi.life/colophon',
          name: 'Colophon — Yashaswi',
          description:
            'Technical and design notes on the making of yashaswi.life — typography, color, motion, 3D, audio, and the stack behind the journey.',
          isPartOf: { '@type': 'WebSite', url: 'https://yashaswi.life', name: 'Yashaswi' },
        }}
      />
      <h1 className="text-display font-light tracking-tight fg-horizon text-balance">Colophon</h1>
      <section className="animate-in">
        <h2 className="text-title fg-horizon mb-6 text-balance">Type</h2>
        <div className="text-body fg-zenith space-y-4 max-w-2xl">
          <p>
            Headings and body text use <strong>Inter Tight</strong> (weights 100–900), loaded via{' '}
            <code className="font-mono text-sm fg-thread">next/font/google</code> in{' '}
            <code className="font-mono text-sm fg-thread">app/layout.tsx</code>. The variable font
            is injected as CSS custom property{' '}
            <code className="font-mono text-sm fg-thread">--font-inter-tight</code> and mapped to
            the <code className="font-mono text-sm fg-thread">sans</code> family in Tailwind.
          </p>
          <p>
            Labels, code snippets, and UI chrome use <strong>JetBrains Mono</strong> (weights
            100–800), also via <code className="font-mono text-sm fg-thread">next/font/google</code>
            , exposed as <code className="font-mono text-sm fg-thread">--font-jetbrains-mono</code>{' '}
            and mapped to the <code className="font-mono text-sm fg-thread">mono</code> family.
          </p>
          <p>
            Both fonts preload with{' '}
            <code className="font-mono text-sm fg-thread">display: swap</code> and include{' '}
            <code className="font-mono text-sm fg-thread">preconnect</code> /{' '}
            <code className="font-mono text-sm fg-thread">dns-prefetch</code> hints for Google
            Fonts. The <code className="font-mono text-sm fg-thread">font-feature-settings</code>{' '}
            enable <code className="font-mono text-sm fg-thread">cv02</code>,{' '}
            <code className="font-mono text-sm fg-thread">cv03</code>,{' '}
            <code className="font-mono text-sm fg-thread">cv04</code>,{' '}
            <code className="font-mono text-sm fg-thread">cv11</code> for refined glyph alternates.
          </p>
          <p className="font-mono text-sm fg-muted">
            Scale: display / headline / title / body / caption — fluid via clamp() in
            tailwind.config.ts
          </p>
        </div>
      </section>

      <section className="animate-in stagger-1">
        <h2 className="text-title fg-horizon mb-6 text-balance">Palette — OKLCH Token System</h2>
        <div className="text-body fg-zenith space-y-4 max-w-2xl">
          <p>
            All color is defined in OKLCH (perceptually uniform lightness–chroma–hue) in{' '}
            <code className="font-mono text-sm fg-thread">tailwind.config.ts</code> and{' '}
            <code className="font-mono text-sm fg-thread">app/globals.css</code>. Nine base tokens
            plus semantic aliases:
          </p>
          <dl className="space-y-2 font-mono text-sm">
            <dt className="fg-thread">
              <code>void</code> <span className="fg-muted">oklch(0.03 0 0)</span>
            </dt>
            <dd className="fg-morning ml-4">Deep background — near-black, the canvas.</dd>
            <dt className="fg-thread">
              <code>ember</code> <span className="fg-muted">oklch(0.15 0.02 30)</span>
            </dt>
            <dd className="fg-morning ml-4">Warm dark surface — cards, elevated chrome.</dd>
            <dt className="fg-thread">
              <code>dawn</code> <span className="fg-muted">oklch(0.35 0.08 45)</span>
            </dt>
            <dd className="fg-morning ml-4">Muted body copy, secondary text.</dd>
            <dt className="fg-thread">
              <code>morning</code> <span className="fg-muted">oklch(0.55 0.12 60)</span>
            </dt>
            <dd className="fg-morning ml-4">Mid-tone accent, subtle highlights.</dd>
            <dt className="fg-thread">
              <code>zenith</code> <span className="fg-muted">oklch(0.85 0.15 85)</span>
            </dt>
            <dd className="fg-morning ml-4">Bright accent, gradients, glow peaks.</dd>
            <dt className="fg-thread">
              <code>horizon</code> <span className="fg-muted">oklch(0.95 0.02 95)</span>
            </dt>
            <dd className="fg-morning ml-4">Primary foreground — near-white text.</dd>
            <dt className="fg-thread">
              <code>thread</code> <span className="fg-muted">oklch(0.72 0.18 75)</span>
            </dt>
            <dd className="fg-morning ml-4">
              Brand accent — the "thread of light" gold-lavender, links, focus, glow.
            </dd>
            <dt className="fg-thread">
              <code>memory</code> <span className="fg-muted">oklch(0.48 0.14 280)</span>
            </dt>
            <dd className="fg-morning ml-4">Chapter color — violet, the past.</dd>
            <dt className="fg-thread">
              <code>growth</code> <span className="fg-muted">oklch(0.58 0.16 145)</span>
            </dt>
            <dd className="fg-morning ml-4">Chapter color — green, the future.</dd>
            <dt className="fg-thread">
              <code>warning</code> <span className="fg-muted">oklch(0.52 0.22 25)</span>
            </dt>
            <dd className="fg-morning ml-4">Alert / destructive states.</dd>
          </dl>
          <p>
            Semantic mappings (<code className="font-mono text-sm fg-thread">--color-bg</code>,{' '}
            <code className="font-mono text-sm fg-thread">--color-fg</code>,{' '}
            <code className="font-mono text-sm fg-thread">--color-muted</code>,{' '}
            <code className="font-mono text-sm fg-thread">--color-accent</code>,{' '}
            <code className="font-mono text-sm fg-thread">--color-card</code>,{' '}
            <code className="font-mono text-sm fg-thread">--color-border</code>) are derived from
            the base tokens in <code className="font-mono text-sm fg-thread">@theme</code>. Utility
            classes <code className="font-mono text-sm fg-thread">.fg-*</code> /{' '}
            <code className="font-mono text-sm fg-thread">.bg-*</code> expose every token.
          </p>
          <p>
            <strong>High-contrast mode</strong> (prefers-contrast: more) remaps the semantic layer
            to pure black/white with full-contrast borders and accents — defined in{' '}
            <code className="font-mono text-sm fg-thread">@media (prefers-contrast: more)</code> in
            globals.css.
          </p>
        </div>
      </section>

      <section className="animate-in stagger-2">
        <h2 className="text-title fg-horizon mb-6 text-balance">Motion &amp; Easing</h2>
        <div className="text-body fg-zenith space-y-4 max-w-2xl">
          <p>
            <strong>Durations</strong> (CSS custom properties, also Tailwind utilities{' '}
            <code className="font-mono text-sm fg-thread">duration-micro/meso/macro/ritual</code>):
          </p>
          <ul className="list-disc list-inside space-y-1 font-mono text-sm ml-4">
            <li>
              <code>--duration-micro: 150ms</code> — micro-interactions, hover, focus.
            </li>
            <li>
              <code>--duration-meso: 400ms</code> — component transitions, panel slides.
            </li>
            <li>
              <code>--duration-macro: 800ms</code> — page-level fades, section reveals.
            </li>
            <li>
              <code>--duration-ritual: 1600ms</code> — ceremonial moments, chapter transitions.
            </li>
          </ul>
          <p>
            <strong>Named easing curves</strong> (Tailwind{' '}
            <code className="font-mono text-sm fg-thread">ease-*</code>):
          </p>
          <ul className="list-disc list-inside space-y-1 font-mono text-sm ml-4">
            <li>
              <code>--ease-thread: cubic-bezier(0.25, 0.1, 0.25, 1)</code> — the signature curve,
              used for most UI motion.
            </li>
            <li>
              <code>--ease-breath: cubic-bezier(0.4, 0, 0.6, 1)</code> — slow, organic breathing
              loops.
            </li>
            <li>
              <code>--ease-bloom: cubic-bezier(0, 0.8, 0.2, 1)</code> — explosive entrances,
              reveals.
            </li>
            <li>
              <code>--ease-settle: cubic-bezier(0.1, 0.7, 0.3, 1)</code> — overshoot settle, chamber
              arrivals.
            </li>
            <li>
              <code>--ease-seed: cubic-bezier(0.3, 0, 0.5, 0.8)</code> — quick start, slow tail.
            </li>
            <li>
              <code>--ease-page: cubic-bezier(0.32, 0, 0.67, 0)</code> — page transitions.
            </li>
          </ul>
          <p>
            <strong>Scroll</strong> is handled by <strong>Lenis</strong> (v1.3.31) for inertial,
            iOS-like scrolling with smooth wheel/touch handling. <strong>GSAP ScrollTrigger</strong>{' '}
            (v3.15.1) drives the chapter choreography — pinning, progress tracking, and timeline
            scrubbing tied to the journey's thread position.
          </p>
          <p>
            <strong>Reduced motion</strong> (prefers-reduced-motion: reduce) disables
            scroll-behavior, collapses all animations/transitions to 0.01ms, and forces the quality
            tier to <code className="font-mono text-sm fg-thread">lite</code> (see Quality below).
          </p>
        </div>
      </section>

      <section className="animate-in stagger-3">
        <h2 className="text-title fg-horizon mb-6 text-balance">3D Scene — Prakasha Sutra</h2>
        <div className="text-body fg-zenith space-y-4 max-w-2xl">
          <p>
            The journey's backdrop is a <strong>Three.js</strong> (r187) +{' '}
            <strong>@react-three/fiber</strong> (v9) + <strong>@react-three/drei</strong> (v10)
            scene mounted client-only via dynamic import (no SSR). The canvas renders at{' '}
            <code className="font-mono text-sm fg-thread">fixed inset-0 -z-10</code> with{' '}
            <code className="font-mono text-sm fg-thread">contain: strict</code>.
          </p>
          <p>
            <strong>Procedural terrain</strong> (
            <code className="font-mono text-sm fg-thread">Terrain.tsx</code>): GPU-generated
            heightfield using CPU-computed noise (
            <code className="font-mono text-sm fg-thread">lib/noise.ts</code> — fBm + ridged
            multifractal). Resolution scales by quality tier (40–140). Optional contour lines at{' '}
            <code className="font-mono text-sm fg-thread">cinematic</code> and{' '}
            <code className="font-mono text-sm fg-thread">high</code> tiers.
          </p>
          <p>
            <strong>Particle thread</strong> (
            <code className="font-mono text-sm fg-thread">Thread.tsx</code>): A{' '}
            <code className="font-mono text-sm fg-thread">THREE.CatmullRomCurve3</code> path sampled
            into points. Two layers:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>
              <strong>Ribbon</strong> — thin{' '}
              <code className="font-mono text-sm fg-thread">Mesh</code> with custom shader (
              <code className="font-mono text-sm fg-thread">shaders.ts</code>) using{' '}
              <code className="font-mono text-sm fg-thread">AdditiveBlending</code>. Uniforms:{' '}
              <code className="font-mono text-sm fg-thread">uTime</code>,{' '}
              <code className="font-mono text-sm fg-thread">uProgress</code> (reveal),{' '}
              <code className="font-mono text-sm fg-thread">uColorA/B/C</code> (dawn → ember →
              thread gradient), <code className="font-mono text-sm fg-thread">uOpacity</code>. Pulse
              travels along <code className="font-mono text-sm fg-thread">vT</code>; breath on
              opacity.
            </li>
            <li>
              <strong>Points</strong> —{' '}
              <code className="font-mono text-sm fg-thread">THREE.Points</code> with additive sprite
              particles, count scales by tier (120–900).
            </li>
          </ul>
          <p>
            <strong>Chambers</strong> — Four glowing monoliths at ritual stations (0.16, 0.4, 0.64,
            0.88 progress), each with emissive material and warm point light.
          </p>
          <p>
            <strong>Camera rig</strong> (
            <code className="font-mono text-sm fg-thread">CameraRig.tsx</code>) orbits along the
            thread, FOV 55°, near 0.5 / far 520. Fog dissolves the world into void at distance.
          </p>
        </div>
      </section>

      <section className="animate-in stagger-4">
        <h2 className="text-title fg-horizon mb-6 text-balance">
          Generative Audio — Web Audio API
        </h2>
        <div className="text-body fg-zenith space-y-4 max-w-2xl">
          <p>
            No audio samples. All sound is synthesized at runtime via the Web Audio API in{' '}
            <code className="font-mono text-sm fg-thread">lib/audio.ts</code>:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>
              <strong>Chapter drones</strong> — Three detuned sine oscillators per chapter
              (origin/struggles/craft/future), slow lowpass filter sweep (0.05 Hz LFO, 160 Hz
              depth). Optional <strong>binaural beat</strong> (5.5 Hz alpha-band) via stereo detuned
              carriers when <code className="font-mono text-sm fg-thread">binaural: true</code>{' '}
              (cinematic/high tiers).
            </li>
            <li>
              <strong>Ritual chimes</strong> — Five ritual types (diya, stone, signature, seed,
              letter), each with a distinct additive/FM/sine voice. Partials with exponential decay
              (2.6–3.2s). Master gain fades in/out per trigger.
            </li>
            <li>
              <strong>Limiter</strong> — DynamicsCompressorNode (threshold -18 dB, knee 12, ratio 6)
              prevents clipping.
            </li>
            <li>
              <strong>Autoplay policy</strong> — Context created lazily on first user gesture;{' '}
              <code className="font-mono text-sm fg-thread">resumeAudio()</code> must be called from
              interaction.
            </li>
            <li>
              <strong>Quality scaling</strong> — Sample rate (48k/44.1k/22.05k), binaural flag,
              channel count (8/4/2/0) all tier-dependent.
            </li>
          </ul>
          <p>
            Sound can be toggled off globally; respects{' '}
            <code className="font-mono text-sm fg-thread">preferences.soundEnabled</code>.
          </p>
        </div>
      </section>

      <section className="animate-in stagger-5">
        <h2 className="text-title fg-horizon mb-6 text-balance">
          Performance — Adaptive Quality Tiers
        </h2>
        <div className="text-body fg-zenith space-y-4 max-w-2xl">
          <p>
            Four tiers defined in{' '}
            <code className="font-mono text-sm fg-thread">lib/quality.ts</code> (
            <code className="font-mono text-sm fg-thread">QUALITY_CONFIGS</code>), each a complete
            render/audio budget:
          </p>
          <dl className="space-y-3 font-mono text-sm">
            <dt className="fg-thread">
              <code>cinematic</code>
            </dt>
            <dd className="fg-morning ml-4">
              Post-processing (bloom, chromatic aberration, FXAA), contour terrain, dense thread
              (900 particles, 240 segments, 48 glow samples), 48 kHz binaural 8-ch audio, target 60
              FPS, 48 MB budget.
            </dd>
            <dt className="fg-thread">
              <code>high</code> (default)
            </dt>
            <dd className="fg-morning ml-4">
              Full scene, no post, 500 particles / 160 segments / 32 glow, 96 res terrain, 44.1 kHz
              binaural 4-ch, 60 FPS, 32 MB.
            </dd>
            <dt className="fg-thread">
              <code>medium</code>
            </dt>
            <dd className="fg-morning ml-4">
              No AA, 240 particles / 96 segments / no glow, 64 res / no contours, 22.05 kHz stereo
              2-ch, 45 FPS, 20 MB.
            </dd>
            <dt className="fg-thread">
              <code>lite</code>
            </dt>
            <dd className="fg-morning ml-4">
              Low-power GPU, 120 particles / 64 segments, 40 res, silent (0 channels), 30 FPS, 10
              MB.
            </dd>
          </dl>
          <p>
            <strong>Auto-detection</strong> (
            <code className="font-mono text-sm fg-thread">detectQualityTier()</code>) runs once on
            mount (if tier is <code className="font-mono text-sm fg-thread">high</code>): reads{' '}
            <code className="font-mono text-sm fg-thread">navigator.deviceMemory</code>,{' '}
            <code className="font-mono text-sm fg-thread">hardwareConcurrency</code>, mobile UA, and{' '}
            <code className="font-mono text-sm fg-thread">prefers-reduced-motion</code>. Reduced
            motion forces <code className="font-mono text-sm fg-thread">lite</code>. User can
            override in the journey's experience controls; preference persists in localStorage.
          </p>
          <p>
            Canvas DPR clamps: 1× (lite), devicePixelRatio capped at 1.75 (high/medium), 1.5×
            (cinematic).
          </p>
        </div>
      </section>

      <section className="animate-in stagger-6">
        <h2 className="text-title fg-horizon mb-6 text-balance">Built With</h2>
        <div className="text-body fg-zenith space-y-4 max-w-2xl">
          <ul className="space-y-2">
            <li>
              <strong>Framework:</strong> Next.js 15 (App Router, Server Components by default)
            </li>
            <li>
              <strong>UI Runtime:</strong> React 19
            </li>
            <li>
              <strong>Language:</strong> TypeScript (strict:{' '}
              <code className="font-mono text-sm fg-thread">noUncheckedIndexedAccess</code>,{' '}
              <code className="font-mono text-sm fg-thread">
                noPropertyAccessFromIndexSignature
              </code>
              )
            </li>
            <li>
              <strong>Styling:</strong> Tailwind CSS v4 (OKLCH tokens, @theme, CSS-first config)
            </li>
            <li>
              <strong>Content:</strong> Contentlayer (MDX, type-safe generated collections)
            </li>
            <li>
              <strong>Animation:</strong> GSAP 3.15 (ScrollTrigger), Lenis 1.3 (smooth scroll),
              Framer Motion 15 (UI transitions)
            </li>
            <li>
              <strong>3D:</strong> Three.js 0.187, @react-three/fiber 9, @react-three/drei 10
            </li>
            <li>
              <strong>Audio:</strong> Native Web Audio API (generative, zero samples)
            </li>
            <li>
              <strong>Deployment:</strong> Vercel (as stated in the footer —{' '}
              <code className="font-mono text-sm fg-thread">Deployed on Vercel</code>)
            </li>
            <li>
              <strong>Fonts:</strong> Inter Tight (100–900), JetBrains Mono (100–800) via
              next/font/google
            </li>
            <li>
              <strong>Code Quality:</strong> Biome (lint/format), tsc --noEmit (typecheck), Husky
              (pre-commit)
            </li>
          </ul>
          <p className="pt-4 font-mono text-sm fg-muted">
            Source available on{' '}
            <a
              href="https://github.com/yashaswi/yashaswi.life"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline fg-thread hover:fg-zenith"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </section>
    </SubPageShell>
  );
}
