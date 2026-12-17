import { SubPageShell } from '@/components/layout/PageShell';
import { allWorkProjects } from 'contentlayer/generated';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected projects — from design systems to collaborative canvases, 3D autobiographies to static site generators.',
};

export default function WorkPage() {
  const projects = [...allWorkProjects].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return Number(b.year) - Number(a.year);
  });

  return (
    <SubPageShell title="Work" path="/work">
      <section className="space-y-16 sm:space-y-20 animate-in">
        <header className="space-y-4">
          <div className="chapter-marker stagger-1" aria-hidden="true">
            <span>Selected work</span>
          </div>
          <h1 className="text-display font-light tracking-tight fg-horizon text-balance stagger-2">
            Work that matters
          </h1>
          <p className="fg-muted text-body max-w-2xl stagger-3">
            Four projects spanning design systems, realtime collaboration, creative coding, and
            developer tooling. Each taught me something that changed how I build.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="card-base group stagger-4"
              style={{ animationDelay: `${((index % 6) + 1) * 100}ms` }}
            >
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-title font-medium fg-horizon group-hover:fg-thread transition-colors duration-micro">
                    {project.title}
                  </h2>
                  <span className="ritual-badge shrink-0">{project.year}</span>
                </div>

                <p className="fg-morning text-body line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-2" aria-label="Tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chapter-marker text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-border/50">
                  <Link
                    href={`/work/${project.slug}`}
                    className="link-underline inline-flex items-center gap-1.5 text-sm fg-thread hover:fg-zenith font-medium"
                  >
                    View case study
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SubPageShell>
  );
}
