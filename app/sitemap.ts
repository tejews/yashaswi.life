export const dynamic = 'force-static';

import fs from 'node:fs';
import path from 'node:path';
import { type WorkProject, allWorkProjects } from 'contentlayer/generated';
import type { MetadataRoute } from 'next';

const BASE = 'https://yashaswi.life';

function workEntries(): MetadataRoute.Sitemap {
  return allWorkProjects.map((project: WorkProject) => {
    const filePath = path.join(process.cwd(), 'content', 'work', `${project.slug}.mdx`);
    const fileStat = fs.statSync(filePath);
    return {
      url: `${BASE}/work/${project.slug}`,
      lastModified: fileStat.mtime,
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });
}

export default function getSitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: new Date(2026, 0, 1),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE}/colophon`,
      lastModified: new Date(2026, 0, 1),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE}/philosophy`,
      lastModified: new Date(2026, 0, 1),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${BASE}/work`,
      lastModified: new Date(2026, 0, 1),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  return [...staticRoutes, ...workEntries()];
}
