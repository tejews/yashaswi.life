import { ChapterNav } from '@/components/journey/ChapterNav';
import { ExperienceControls } from '@/components/journey/ExperienceControls';
import { Hero } from '@/components/journey/Hero';
import { JourneyContent } from '@/components/journey/JourneyContent';
import { JourneyProvider } from '@/components/journey/JourneyProvider';
import { ScrollThread } from '@/components/journey/ScrollThread';
import { Footer } from '@/components/layout/Footer';
import { PrakashaScene } from '@/components/three/PrakashaScene';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'A Life Told in Light',
  description:
    'An interactive digital autobiography — from childhood curiosity to craft that outlives me.',
  openGraph: {
    title: 'Yashaswi — A Life Told in Light',
    description:
      'An interactive digital autobiography woven as a luminous thread through procedural terrain.',
    images: ['/og-home.png'],
  },
};

export default function HomePage() {
  return (
    <JourneyProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8">
          <nav
            className="mx-auto max-w-7xl flex h-16 items-center justify-between"
            aria-label="Main navigation"
          >
            <a
              href="/"
              className="text-headline font-light tracking-tight fg-horizon"
              aria-label="Yashaswi — Home"
            >
              Yashaswi
            </a>
            <ChapterNav />
          </nav>
        </header>

        <main id="main-content" className="pt-16 min-h-screen">
          <Hero />
          <JourneyContent />
        </main>

        <Footer />
      </div>
      <PrakashaScene />
      <ScrollThread />
      <ExperienceControls />
    </JourneyProvider>
  );
}
