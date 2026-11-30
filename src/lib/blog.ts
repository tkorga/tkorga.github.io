// =====================================================================
//  Blog: "Connecting the Dots."
//  Articles are Markdown files in /content/blog (one file per article).
//  The front matter at the top of each file holds the metadata; see
//  content/blog/README.md for the fields and how to publish.
//  Runs at build time only (server side).
// =====================================================================
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

import { CATEGORIES, type Category, type PostMeta, type Status } from './blog-shared';

export * from './blog-shared';

export type Post = PostMeta & { html: string };

const DIR = path.join(process.cwd(), 'content', 'blog');
const WORDS_PER_MINUTE = 225;

function readingMinutes(markdown: string) {
  // ignore HTML comments (the writing outline) and Markdown syntax when counting words
  const text = markdown.replace(/<!--[\s\S]*?-->/g, ' ').replace(/[#>*_`\[\]()!-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return words === 0 ? 0 : Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function toDateString(v: unknown) {
  if (!v) return '';
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v);
}

function load(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const { data, content } = matter(raw);
  const slug = String(data.slug || file.replace(/\.md$/, ''));
  const category = data.category as Category;
  if (!CATEGORIES.includes(category)) throw new Error(`${file}: unknown category "${data.category}"`);
  const status = (data.status || 'draft') as Status;
  if (!['published', 'upcoming', 'draft'].includes(status)) throw new Error(`${file}: unknown status "${data.status}"`);
  if (status === 'published' && !data.date) throw new Error(`${file}: a published article needs a date`);
  return {
    slug,
    title: String(data.title || ''),
    subtitle: String(data.subtitle || ''),
    description: String(data.description || ''),
    category,
    author: String(data.author || 'Tigistu Korga'),
    date: toDateString(data.date),
    updated: toDateString(data.updated),
    cover: String(data.cover || ''),
    coverAlt: String(data.coverAlt || ''),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    status,
    readingMinutes: readingMinutes(content),
    html: marked.parse(content, { async: false }) as string,
  };
}

let cache: Post[] | null = null;
function all(): Post[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith('.md') && !f.startsWith('_') && f !== 'README.md')
      .map(load);
  }
  return cache;
}

const strip = ({ html: _html, ...meta }: Post): PostMeta => meta;

/** Published articles, newest first. */
export function getPublishedPosts(): PostMeta[] {
  return all()
    .filter((p) => p.status === 'published')
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(strip);
}

/** What the blog lists: featured first, then published (newest first), then upcoming. Never drafts. */
export function getListedPosts(): PostMeta[] {
  const published = getPublishedPosts();
  const upcoming = all()
    .filter((p) => p.status === 'upcoming')
    .map(strip);
  return [...published, ...upcoming].sort((a, b) => Number(b.featured) - Number(a.featured));
}

/** Pages that get built: published + upcoming. */
export function getPageSlugs(): string[] {
  return all()
    .filter((p) => p.status !== 'draft')
    .map((p) => p.slug);
}

export function getPost(slug: string): Post | undefined {
  return all().find((p) => p.slug === slug && p.status !== 'draft');
}

/** Up to three published articles, same category first. */
export function getRelated(post: PostMeta, n = 3): PostMeta[] {
  const others = getPublishedPosts().filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, n);
}

