import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { getPublishedPosts } from '@/lib/blog';

export const dynamic = 'force-static';

// Published articles only; drafts and upcoming essays are left out.
// URLs become absolute once site.url is set in src/config/site.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, '');
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/blog/`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/recruiters/`, changeFrequency: 'monthly', priority: 0.8 },
    ...getPublishedPosts().map((p) => ({
      url: `${base}/blog/${p.slug}/`,
      lastModified: p.updated || p.date,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
