import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const base = site.url.replace(/\/$/, '');
  return { rules: { userAgent: '*', allow: '/' }, ...(base ? { sitemap: `${base}/sitemap.xml` } : {}) };
}
