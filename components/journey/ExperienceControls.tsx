'use client';

import { cn } from '@/lib/utils';
import type { QualityTier } from '@/types';
import { Gauge, Settings2, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { useJourney } from './JourneyProvider';

const TIERS: QualityTier[] = ['lite', 'medium', 'high', 'cinematic'];

const TIER_LABELS: Record<QualityTier, string> = {
  lite: 'Lite',
  medium: 'Medium',
  high: 'High',
  cinematic: 'Cinematic',
};

/**
 * A quiet control cluster, docked bottom-right:
 * quality tier, sound, and reduced motion.
 * Collapsed to a single gear by default so it never competes with the story.
 */
export function ExperienceControls() {
  const { state, updatePreferences } = useJourney();
  const [open, setOpen] = useState(false);
  const p = state.preferences;

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2"
      role="group"
      aria-label="Experience controls"
    >
      {open && (
        <div className="card-base p-4 w-56 space-y-4 animate-in">
          <div>
            <div className="flex items-center gap-2 mb-2.5 text-xs fg-muted font-mono uppercase tracking-wider">
              <Gauge className="w-3.5 h-3.5" aria-hidden="true" />
              Quality
            </div>
            <div className="grid grid-cols-4 gap-1" role="radiogroup" aria-label="Quality tier">
              {TIERS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  role="radio"
                  aria-checked={p.tier === tier}
                  onClick={() => updatePreferences({ tier })}
                  className={cn(
                    'px-1 py-1.5 text-[0.6rem] font-mono rounded-md border transition-colors',
                    p.tier === tier
                      ? 'border-thread/60 text-thread bg-thread/10'
                      : 'border-border/40 text-muted hover:border-thread/40'
                  )}
                >
                  {TIER_LABELS[tier]}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => updatePreferences({ soundEnabled: !p.soundEnabled })}
            aria-pressed={p.soundEnabled}
            className={cn(
              'w-full flex items-center justify-between px-3 py-2 rounded-md border text-xs font-mono transition-colors',
              p.soundEnabled
                ? 'border-thread/50 text-thread bg-thread/10'
                : 'border-border/40 text-muted hover:border-thread/40'
            )}
          >
            <span>{p.soundEnabled ? 'Sound on' : 'Sound off'}</span>
            {p.soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => updatePreferences({ reducedMotion: !p.reducedMotion })}
            aria-pressed={p.reducedMotion}
            className={cn(
              'w-full flex items-center justify-between px-3 py-2 rounded-md border text-xs font-mono transition-colors',
              p.reducedMotion
                ? 'border-thread/50 text-thread bg-thread/10'
                : 'border-border/40 text-muted hover:border-thread/40'
            )}
          >
            <span>Reduce motion</span>
            <span
              className={cn(
                'w-8 h-4 rounded-full relative transition-colors',
                p.reducedMotion ? 'bg-thread/50' : 'bg-border'
              )}
              aria-hidden="true"
            >
              <span
                className={cn(
                  'absolute top-0.5 w-3 h-3 rounded-full bg-foreground transition-all duration-micro',
                  p.reducedMotion ? 'left-4' : 'left-0.5'
                )}
              />
            </span>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close experience controls' : 'Open experience controls'}
        className={cn(
          'card-base w-11 h-11 flex items-center justify-center rounded-full transition-transform',
          open && 'rotate-45'
        )}
      >
        <Settings2 className="w-4 h-4 fg-morning" aria-hidden="true" />
      </button>
    </div>
  );
}
