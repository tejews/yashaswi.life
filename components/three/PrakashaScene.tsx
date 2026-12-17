'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { QUALITY_CONFIGS, detectQualityTier } from '../../lib/quality';
import { useJourney } from '../journey/JourneyProvider';

/**
 * The Prakāsha Sūtra — a procedural landscape traced by a thread of light
 * that advances as the reader scrolls the journey.
 *
 * Mounts a full R3F canvas on demand (client only, no SSR), sized to the
 * active quality tier, and driven by the shared journey progress value.
 *
 * The heavy modules (three / fiber / drei) are dynamically imported so the
 * initial page payload stays lean; the scene fades in once ready.
 */

const PrakashaCanvas = dynamic(() => import('./PrakashaCanvas').then((m) => m.PrakashaCanvas), {
  ssr: false,
  loading: () => <div aria-hidden className="absolute inset-0" />,
});

export function PrakashaScene() {
  const { state, updatePreferences } = useJourney();
  const progressRef = useRef(0);

  const tier = state.preferences.tier;
  const config = QUALITY_CONFIGS[tier];

  useEffect(() => {
    progressRef.current = state.threadPosition;
  }, [state.threadPosition]);

  // Auto-detect tier once on mount; only ever downgrade a silent "high"
  // default to match the actual device.
  useEffect(() => {
    if (tier !== 'high') return;
    const detected = detectQualityTier();
    if (detected !== 'high') {
      updatePreferences({ tier: detected });
    }
  }, [tier, updatePreferences]);

  return (
    <div className="fixed inset-0 -z-10" style={{ contain: 'strict' }} data-tier={tier}>
      <PrakashaCanvas config={config} progressRef={progressRef} tier={tier} />
    </div>
  );
}
