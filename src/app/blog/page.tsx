import type { Metadata } from 'next';
import { shareImage } from '@/config/site';
import BlogIndex from '@/components/blog/BlogIndex';
import { BLOG, getListedPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Connecting the Dots. Blog',
  description: BLOG.subtitle,
  alternates: { canonical: '/blog/' },
  openGraph: { type: 'website', images: [shareImage], title: `${BLOG.name} · Tigistu Korga`, description: BLOG.subtitle, url: '/blog/' },
  twitter: { card: 'summary_large_image', images: [shareImage.url], title: BLOG.name, description: BLOG.subtitle },
};

export default function BlogPage() {
  const posts = getListedPosts();
  return (
    <div className="frame pb-10 pt-[calc(var(--nav-h)+32px)] md:pt-[calc(var(--nav-h)+48px)]">
      <header className="mb-6 max-w-[640px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-stone">Blog</p>
        <h1 className="mt-1 font-serif text-[26px] font-semibold leading-tight text-ink md:text-[30px]">{BLOG.name}</h1>
        <p className="mt-1 font-serif text-[16px] italic leading-relaxed text-graphite">{BLOG.subtitle}</p>
      </header>
      <BlogIndex posts={posts} />
    </div>
  );
}
