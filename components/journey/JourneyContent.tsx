'use client';

import { setSoundEnabled, startChapterDrone, stopChapterDrone } from '@/lib/audio';
import { useEffect, useRef, useState } from 'react';
import { ChapterSection } from './ChapterSection';
import { useJourney } from './JourneyProvider';
import { chaptersData } from './chapters.data';

export function JourneyContent() {
  return (
    <>
      <DroneLayer />
      <JourneyRegion />
    </>
  );
}

/** The journey region with its chapters and horizon. */
function JourneyRegion() {
  return (
    <div className="relative" data-journey role="region" aria-label="Life journey chapters">
      {chaptersData.map((chapter) => (
        <ChapterSection key={chapter.id} chapter={chapter} />
      ))}

      <div
        id="horizon"
        className="relative min-h-[60vh] flex items-center justify-center px-4"
        aria-hidden="true"
      >
        <div className="text-center max-w-2xl space-y-6">
          <div className="chapter-marker justify-center" aria-hidden="true">
            <span className="text-sm fg-thread font-mono">Future</span>
          </div>
          <h2 className="text-headline font-light tracking-tight fg-horizon text-balance">
            What&rsquo;s next
          </h2>
          <p className="text-body fg-morning text-balance">
            The thread continues beyond this horizon. Building work that outlives me — products,
            communities, and people who go further.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="mailto:hello@yashaswi.life" className="btn-ritual">
              Begin a Conversation
            </a>
            <a
              href="https://github.com/yashaswi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ritual bg-transparent border-border/50 hover:border-thread/50"
            >
              View Source
            </a>
            <a
              href="https://linkedin.com/in/yashaswi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ritual bg-transparent border-border/50 hover:border-thread/50"
            >
              Connect
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Single owner of the chapter drone.
 *
 * One IntersectionObserver (rootMargin biased to the upper-middle of the
 * viewport) decides which chapter register is "current" — so sections never
 * fight over the synth, and the drone shifts pitch at chapter boundaries.
 * Also keeps the audio module's sound-enabled flag in sync with the journey
 * preferences.
 */
function DroneLayer() {
  const { state } = useJourney();
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);
  activeRef.current = activeChapter;
  const p = state.preferences;

  useEffect(() => {
    setSoundEnabled(p.soundEnabled);
    if (!p.soundEnabled) stopChapterDrone();
  }, [p.soundEnabled]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    if (sections.length === 0) return;

    const visible = new Map<string, number>();
    const pick = () => {
      let best: string | null = null;
      let bestScore = Number.POSITIVE_INFINITY;
      visible.forEach((frac, id) => {
        if (frac <= 0) return;
        const el = document.getElementById(id);
        if (!el) return;
        // The chapter whose top edge is closest to the middle of the
        // observation band wins — that's the one the reader is on.
        const score = Math.abs(el.getBoundingClientRect().top - window.innerHeight * 0.35);
        if (score < bestScore) {
          bestScore = score;
          best = id;
        }
      });
      if (best !== activeRef.current) setActiveChapter(best);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.intersectionRatio);
        });
        pick();
      },
      { threshold: [0.1, 0.3, 0.5, 0.7, 0.9], rootMargin: '-15% 0px -45% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    pick();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!p.soundEnabled || !activeChapter) return;
    startChapterDrone(activeChapter, p.tier === 'cinematic');
    return stopChapterDrone;
  }, [activeChapter, p.soundEnabled, p.tier]);

  return null;
}
