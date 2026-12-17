'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const scrollIndicator = scrollRef.current;
    if (!hero || !scrollIndicator) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = hero.offsetHeight;
      const progress = Math.min(scrollY / (heroHeight * 0.5), 1);

      hero.style.setProperty('--scroll-progress', progress.toString());
      scrollIndicator.style.opacity = (1 - progress * 2).toString();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      data-hero
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
      aria-labelledby="hero-title"
      style={{ '--scroll-progress': '0' } as React.CSSProperties}
    >
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="space-y-6"
        >
          <div className="chapter-marker animate-in stagger-1" aria-hidden="true">
            <span className="text-sm fg-muted font-mono">Origin</span>
          </div>

          <h1
            id="hero-title"
            className="text-display font-light tracking-tight fg-horizon text-balance animate-in stagger-2"
            style={{ fontFamily: 'var(--font-inter-tight)' }}
          >
            Yashaswi
          </h1>

          <motion.p
            className="text-headline font-light tracking-tight fg-zenith text-balance animate-in stagger-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.4, 0, 0.6, 1] }}
          >
            A life told in light
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in stagger-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.4, 0, 0.6, 1] }}
          >
            <p className="text-body fg-morning text-balance max-w-2xl">
              Yashaswi — one who earns renown
            </p>
            <span
              className="hidden sm:inline-flex h-px w-24 bg-gradient-to-r from-transparent via-thread to-transparent"
              aria-hidden="true"
            />
            <p className="text-body fg-dawn text-balance max-w-xl">Scroll to begin the journey</p>
          </motion.div>
        </motion.div>

        <motion.div
          ref={scrollRef}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-breath"
          aria-hidden="true"
        >
          <svg
            className="w-6 h-6 fg-thread/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
          <span className="text-sm fg-muted font-mono tracking-wider uppercase">Scroll</span>
        </motion.div>
      </div>

      <div
        className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse at center, var(--color-thread) 0%, transparent 70%)',
        }}
      />
    </section>
  );
}
