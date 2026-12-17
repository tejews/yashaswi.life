'use client';

import { playRitualChime, resumeAudio } from '@/lib/audio';
import { cn } from '@/lib/utils';
import type { JourneyChapterData, Ritual } from '@/types';
import { Check, Flame, Layers, PenLine, Sprout } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useJourney } from './JourneyProvider';

interface ChapterSectionProps {
  chapter: JourneyChapterData;
}

const RITUAL_ICONS = {
  diya: Flame,
  stone: Layers,
  signature: PenLine,
  seed: Sprout,
  letter: PenLine,
} as const;

export function ChapterSection({ chapter }: ChapterSectionProps) {
  const { id, title, subtitle, ritual, ritualLabel, color, bgColor, body } = chapter;
  const { state, markChamberVisited } = useJourney();
  const ref = useRef<HTMLElement>(null);

  // Record a chamber visit when it scrolls into view, and let the audio
  // drone shift to this chapter's register.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markChamberVisited(id);
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, markChamberVisited]);

  const RitualIcon = RITUAL_ICONS[ritual as keyof typeof RITUAL_ICONS] ?? PenLine;
  const completed = state.ritualsCompleted.some((r) => r.chamberId === id && r.type === ritual);

  return (
    <section
      ref={ref}
      id={id}
      data-chapter
      data-chapter-title={`#${id} h2`}
      className={cn('relative min-h-[90vh] px-4 sm:px-6 lg:px-8', id === 'origin' && 'pt-20')}
      aria-labelledby={`${id}-title`}
      style={
        {
          '--chapter-color': color,
          '--chapter-bg': bgColor,
        } as React.CSSProperties
      }
    >
      <div
        className="absolute inset-0 -z-10 opacity-0 pointer-events-none transition-opacity duration-macro"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto py-20 sm:py-28">
        <div className="space-y-8">
          <div className="chapter-marker" aria-hidden="true">
            <span className="text-sm font-mono" style={{ color: 'var(--chapter-color)' }}>
              {title}
            </span>
          </div>

          <div className="space-y-4">
            <h2
              id={`${id}-title`}
              data-chapter-title
              className="text-headline font-light tracking-tight fg-horizon text-balance"
            >
              {subtitle}
            </h2>

            <div
              className="prose prose-invert max-w-none fg-morning text-balance"
              style={{
                color: 'var(--color-morning)',
              }}
              dangerouslySetInnerHTML={{ __html: body }}
            />
          </div>

          <RitualTrigger
            chamberId={id}
            ritualType={ritual}
            ritualLabel={ritualLabel}
            color={color}
            completed={completed}
            icon={<RitualIcon className="w-4 h-4" aria-hidden="true" />}
          />
        </div>
      </div>
    </section>
  );
}

interface RitualTriggerProps {
  chamberId: string;
  ritualType: string;
  ritualLabel: string;
  color: string;
  completed: boolean;
  icon: React.ReactNode;
}

/**
 * The ritual: press-and-hold to complete a chamber's act.
 *
 * Holding charges a radial progress; releasing early resets it. On
 * completion the journey state records the ritual, a chime sounds, and
 * the badge blooms into a "completed" state that persists across visits.
 */
function RitualTrigger({
  chamberId,
  ritualType,
  ritualLabel,
  color,
  completed,
  icon,
}: RitualTriggerProps) {
  const { completeRitual, state } = useJourney();
  const [progress, setProgress] = useState(0);
  const [justCompleted, setJustCompleted] = useState(false);
  const holding = useRef(false);
  const raf = useRef(0);
  const start = useRef(0);

  const HOLD_MS = 1400;

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const begin = () => {
    if (completed) return;
    resumeAudio();
    holding.current = true;
    start.current = performance.now();
    const tick = () => {
      if (!holding.current) return;
      const p = Math.min(1, (performance.now() - start.current) / HOLD_MS);
      setProgress(p);
      if (p < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };
    raf.current = requestAnimationFrame(tick);
  };

  const cancel = () => {
    if (!holding.current) return;
    holding.current = false;
    cancelAnimationFrame(raf.current);
    // Ease back out rather than snap.
    const easeOut = () => {
      setProgress((prev) => {
        if (prev <= 0) return 0;
        const next = prev * 0.72;
        if (next > 0.01) requestAnimationFrame(easeOut);
        return next;
      });
    };
    requestAnimationFrame(easeOut);
  };

  const finish = () => {
    holding.current = false;
    setJustCompleted(true);
    completeRitual({
      type: ritualType as Ritual['type'],
      chamberId,
      timestamp: Date.now(),
      data: {},
    } satisfies Ritual);
    if (state.preferences.soundEnabled) {
      playRitualChime(ritualType as Parameters<typeof playRitualChime>[0]);
    }
  };

  const ring = progress * 360;

  return (
    <div data-ritual-badge className="flex flex-col items-center gap-5 sm:gap-6">
      <button
        type="button"
        disabled={completed}
        onPointerDown={begin}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={
          completed ? `${ritualLabel} — completed` : `Hold to ${ritualLabel.toLowerCase()}`
        }
        className={cn(
          'ritual-badge group relative flex items-center gap-3 select-none touch-none',
          'focus-visible:outline-none',
          completed && 'opacity-90 cursor-default'
        )}
        style={
          {
            '--ritual-color': color,
            borderColor: `color-mix(in oklch, var(--ritual-color) ${completed ? 55 : 40}%, transparent)`,
            backgroundColor: `color-mix(in oklch, var(--ritual-color) ${completed ? 20 : 15}%, transparent)`,
            color: 'var(--ritual-color)',
            transform: justCompleted ? 'scale(1.03)' : 'scale(1)',
            transition: 'transform 500ms var(--ease-bloom)',
          } as React.CSSProperties
        }
      >
        {/* Charging ring */}
        <span
          className="absolute -inset-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{
            background: `conic-gradient(from -90deg, color-mix(in oklch, var(--ritual-color) 70%, transparent) ${ring}deg, transparent 0deg)`,
            mask: 'radial-gradient(circle, transparent 68%, black 70%)',
            WebkitMask: 'radial-gradient(circle, transparent 68%, black 70%)',
            opacity: progress > 0 ? 1 : 0,
          }}
          aria-hidden="true"
        />

        <span
          className="relative w-10 h-10 flex items-center justify-center rounded-full border"
          style={{
            borderColor: 'color-mix(in oklch, var(--ritual-color) 45%, transparent)',
          }}
          aria-hidden="true"
        >
          {icon}
        </span>

        <span className="text-sm font-mono tracking-wide">
          {completed ? 'Completed' : justCompleted ? 'Completed' : ritualLabel}
        </span>

        {completed ? (
          <span
            className="inline-flex items-center justify-center w-5 h-5 rounded-full"
            style={{ backgroundColor: 'color-mix(in oklch, var(--ritual-color) 25%, transparent)' }}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        ) : (
          <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-[0.65rem] fg-muted bg-void/50 rounded font-mono">
            Press & Hold
          </kbd>
        )}
      </button>

      {justCompleted && (
        <p className="text-xs fg-muted font-mono animate-in" aria-live="polite">
          The chamber remembers this act.
        </p>
      )}
    </div>
  );
}
