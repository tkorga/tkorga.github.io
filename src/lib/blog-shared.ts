// Blog types and helpers that are safe to use in the browser (no file system access).

export const BLOG = {
  name: 'Connecting the Dots.',
  subtitle: 'Thoughts on technology, humanity, and the things I’m still figuring out.',
};

export const CATEGORIES = ['Technology & AI', 'Personal', 'Engineering', 'Research', 'Culture & Philosophy'] as const;
export type Category = (typeof CATEGORIES)[number];

/**
 * published: listed everywhere, readable, in the sitemap.
 * upcoming:  listed as "Coming soon" (no date, no read link), page is noindex. For an essay being written.
 * draft:     an idea. Never listed, no page, not in the sitemap.
 */
export type Status = 'published' | 'upcoming' | 'draft';

export type PostMeta = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: Category;
  author: string;
  date: string; // YYYY-MM-DD, publication date ('' until published)
  updated: string; // YYYY-MM-DD or ''
  cover: string; // path under /public, e.g. /blog/my-cover.jpg ('' for none)
  coverAlt: string;
  tags: string[];
  featured: boolean;
  status: Status;
  readingMinutes: number;
};

export function formatDate(iso: string) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
