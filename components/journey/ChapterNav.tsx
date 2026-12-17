'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Chapter {
  id: string;
  label: string;
  href: string;
  color: string;
}

const chapters: Chapter[] = [
  { id: 'origin', label: 'Origin', href: '#origin', color: 'oklch(0.55 0.12 60)' },
  { id: 'struggles', label: 'Struggles', href: '#struggles', color: 'oklch(0.48 0.14 280)' },
  { id: 'craft', label: 'Craft', href: '#craft', color: 'oklch(0.58 0.16 145)' },
  { id: 'future', label: 'Future', href: '#future', color: 'oklch(0.72 0.18 75)' },
];

export function ChapterNav() {
  const [activeChapter, setActiveChapter] = useState('origin');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );

    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={cn(
        'relative',
        isScrolled && 'bg-void/80 backdrop-blur-thread border-b border-border/50'
      )}
      aria-label="Chapter navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center justify-center gap-1 md:gap-2" role="tablist">
          {chapters.map((chapter, _index) => (
            <li key={chapter.id} role="presentation">
              <button
                role="tab"
                aria-selected={activeChapter === chapter.id}
                aria-controls={`${chapter.id}-panel`}
                id={`${chapter.id}-tab`}
                onClick={() => {
                  const el = document.getElementById(chapter.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={cn(
                  'relative flex items-center gap-2 px-3 py-2 text-sm font-mono transition-all duration-meso',
                  'hover:fg-horizon hover:bg-card/50 rounded-lg',
                  activeChapter === chapter.id ? 'fg-thread' : 'fg-muted'
                )}
                style={
                  {
                    '--chapter-color': chapter.color,
                  } as React.CSSProperties
                }
              >
                <span className="font-sans">{chapter.label}</span>
                <AnimatePresence mode="wait">
                  {activeChapter === chapter.id && (
                    <motion.span
                      key={chapter.id}
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: '100%', opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="absolute bottom-0 left-0 h-[2px] bg-thread origin-left"
                      style={{ width: '100%' }}
                      aria-hidden="true"
                    />
                  )}
                </AnimatePresence>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
