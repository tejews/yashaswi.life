'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { useJourney } from './JourneyProvider';

gsap.registerPlugin(ScrollTrigger);

/**
 * The scroll layer:
 *
 * 1. Installs Lenis for inertial, iOS-like scrolling.
 * 2. Maps page scroll → journey thread position (0..1) and writes it to
 *    the shared journey state, which drives the 3D camera + thread reveal.
 * 3. Runs GSAP ScrollTrigger choreography on the chapter sections:
 *    titles settle, ritual badges bloom in, and the hero dissolves.
 *
 * Respects reduced-motion: everything degrades to native scroll.
 */
export function ScrollThread() {
  const { state, updateThreadPosition } = useJourney();
  const reduced = state.preferences.reducedMotion;

  useEffect(() => {
    if (reduced) return; // native scroll, no transforms

    let lenis: Lenis | null = null;
    let raf = 0;

    const startLenis = () => {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
      });
      lenis.on('scroll', (e: { scroll: number; limit: number }) => {
        const limit = Math.max(1, e.limit);
        updateThreadPosition(Math.min(1, e.scroll / limit));
      });
      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    // Hero dissolve + chapter choreography
    const tweens: gsap.core.Tween[] = [];

    const hero = document.querySelector('[data-hero]');
    if (hero) {
      tweens.push(
        gsap.to(hero, {
          opacity: 0,
          yPercent: -12,
          filter: 'blur(6px)',
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: document.querySelector('[data-journey]'),
            start: 'top 70%',
            end: 'top 10%',
            scrub: 0.6,
          },
        })
      );
    }

    document.querySelectorAll('[data-chapter]').forEach((el) => {
      const title = el.querySelector('[data-chapter-title]');
      const badge = el.querySelector('[data-ritual-badge]');
      if (title) {
        tweens.push(
          gsap.from(title, {
            opacity: 0,
            y: 34,
            filter: 'blur(8px)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 78%',
              once: false,
            },
          })
        );
      }
      if (badge) {
        tweens.push(
          gsap.from(badge, {
            opacity: 0,
            scale: 0.86,
            duration: 0.8,
            ease: 'back.out(1.6)',
            delay: 0.15,
            scrollTrigger: {
              trigger: el,
              start: 'top 68%',
              once: false,
            },
          })
        );
      }
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      updateThreadPosition(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    startLenis();

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      lenis?.destroy();
      tweens.forEach((t) => t.scrollTrigger?.kill());
      tweens.forEach((t) => t.kill());
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [reduced, updateThreadPosition]);

  // When reduced motion is on, still keep the thread position in sync.
  useEffect(() => {
    if (!reduced) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      updateThreadPosition(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced, updateThreadPosition]);

  return null;
}
