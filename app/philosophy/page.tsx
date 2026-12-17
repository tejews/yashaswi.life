import { JsonLd } from '@/components/JsonLd';
import { SubPageShell } from '@/components/layout/PageShell';
import { type Philosophy, allPhilosophies } from 'contentlayer/generated';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Philosophy',
  description:
    'The principles that guide how I build — clarity over cleverness, reliability as a feature, shipping small, and leaving the path lit.',
};

export default function PhilosophyPage() {
  const principles = [...allPhilosophies].sort((a, b) => a.order - b.order);

  return (
    <SubPageShell title="Philosophy" path="/philosophy">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': 'https://yashaswi.life/philosophy',
              url: 'https://yashaswi.life/philosophy',
              name: 'Philosophy — Yashaswi',
              description:
                'The principles that guide how Yashaswi builds: clarity over cleverness, reliability as a feature, shipping small, and leaving the path lit.',
              isPartOf: { '@type': 'WebSite', url: 'https://yashaswi.life', name: 'Yashaswi' },
            },
            {
              '@type': 'CreativeWork',
              name: 'Four Principles of Building',
              author: { '@type': 'Person', name: 'Yashaswi', url: 'https://yashaswi.life' },
              about: 'Software engineering philosophy and guiding principles',
              workFormat: 'https://schema.org/WebPageElement',
            },
          ],
        }}
      />
      <section className="space-y-16 sm:space-y-20 animate-in">
        <header className="space-y-6">
          <div className="chapter-marker stagger-1" aria-hidden="true">
            <span>Guiding principles</span>
          </div>
          <h1 className="text-display font-light tracking-tight fg-horizon text-balance stagger-2">
            How I build
          </h1>
          <p className="fg-muted text-body max-w-2xl stagger-3">
            Four principles forged across fifteen years — through failed startups, midnight pages,
            and the quiet work of mentoring the next generation. They're not abstract; they're scars
            and compasses.
          </p>
        </header>

        <div className="space-y-12 sm:space-y-16">
          {principles.map((doc: Philosophy, _index: number) => (
            <article key={doc.id} className="space-y-6 animate-in stagger-4">
              <div className="chapter-marker" aria-hidden="true">
                <span className="text-sm font-mono">
                  {doc.order}. {doc.title}
                </span>
              </div>
              <h2 className="text-title font-medium fg-horizon text-balance">{doc.principle}</h2>
              <div
                className="prose prose-invert max-w-3xl fg-zenith"
                dangerouslySetInnerHTML={{ __html: doc.body }}
              />
            </article>
          ))}
        </div>
      </section>
    </SubPageShell>
  );
}
