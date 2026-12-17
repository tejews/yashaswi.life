import { JsonLd } from '@/components/JsonLd';
import { SubPageShell } from '@/components/layout/PageShell';
import { cn } from '@/lib/utils';
import { type WorkProject, allWorkProjects } from 'contentlayer/generated';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

function sortedProjects(): WorkProject[] {
  return [...allWorkProjects].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return Number(b.year) - Number(a.year);
  });
}

export function generateStaticParams() {
  return allWorkProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = allWorkProjects.find((p) => p.slug === slug);
  if (!project) {
    throw notFound();
  }
  return {
    title: `${project.title} — Work`,
    description: project.description,
  };
}

export default async function WorkProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = sortedProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prev = currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const next =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : undefined;

  return (
    <SubPageShell title="Work" path="/work">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: project.title,
          description: project.description,
          url: `https://yashaswi.life/work/${project.slug}`,
          datePublished: `${project.year}-01-01`,
          author: {
            '@type': 'Person',
            name: 'Yashaswi',
            url: 'https://yashaswi.life',
            jobTitle: project.role,
          },
          about: project.description,
          keywords: project.tags.join(', '),
          isPartOf: { '@type': 'WebSite', url: 'https://yashaswi.life', name: 'Yashaswi' },
        }}
      />
      <article className="space-y-12 animate-in">
        <header className="space-y-5">
          <div className="chapter-marker stagger-1" aria-hidden="true">
            <span>Case study — {project.year}</span>
          </div>
          <h1 className="text-headline font-light tracking-tight fg-horizon text-balance stagger-2">
            {project.title}
          </h1>
          {project.featured && <span className="ritual-badge stagger-3">Featured project</span>}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm stagger-3">
            <span className="fg-muted font-mono">{project.role}</span>
            <span className="ritual-badge">{project.year}</span>
            {project.tags.map((tag) => (
              <span key={tag} className="chapter-marker text-xs">
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="space-y-8 stagger-4">
          <div
            className={cn('prose prose-invert max-w-3xl fg-zenith')}
            dangerouslySetInnerHTML={{ __html: project.body }}
          />
        </div>

        <div className="flex flex-wrap gap-4 stagger-5 pt-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ritual"
            >
              View on GitHub
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ritual bg-transparent"
            >
              Visit project
            </a>
          )}
        </div>

        {prev && (
          <div className="pt-8 border-t border-border/50 stagger-5">
            <div className="chapter-marker mb-4" aria-hidden="true">
              <span>Previous project</span>
            </div>
            <Link
              href={`/work/${prev.slug}`}
              rel="prev"
              className="text-headline font-light tracking-tight fg-horizon hover:fg-thread transition-colors duration-micro"
            >
              <span aria-hidden="true">←</span> {prev.title}
            </Link>
            <p className="fg-muted text-body mt-2">{prev.description}</p>
          </div>
        )}
        {next && (
          <div className="pt-8 border-t border-border/50 stagger-6">
            <div className="chapter-marker mb-4" aria-hidden="true">
              <span>Next project</span>
            </div>
            <Link
              href={`/work/${next.slug}`}
              rel="next"
              className="text-headline font-light tracking-tight fg-horizon hover:fg-thread transition-colors duration-micro"
            >
              {next.title} <span aria-hidden="true">→</span>
            </Link>
            <p className="fg-muted text-body mt-2">{next.description}</p>
          </div>
        )}
      </article>
    </SubPageShell>
  );
}
