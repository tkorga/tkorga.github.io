import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReadingProgress from '@/components/blog/ReadingProgress';
import ShareBar from '@/components/blog/ShareBar';
import PostCard, { PostMetaLine } from '@/components/blog/PostCard';
import { BLOG, formatDate, getPageSlugs, getPost, getRelated } from '@/lib/blog';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    // an essay that isn't published yet stays out of search results
    robots: post.status === 'published' ? undefined : { index: false, follow: true },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      authors: [post.author],
      ...(post.date ? { publishedTime: post.date } : {}),
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      ...(post.cover && !post.cover.endsWith('.svg') ? { images: [{ url: post.cover, alt: post.coverAlt }] } : {}),
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const live = post.status === 'published';
  const related = live ? getRelated(post) : [];

  return (
    <>
      <ReadingProgress />
      <article className="frame pb-8 pt-[calc(var(--nav-h)+24px)] md:pt-[calc(var(--nav-h)+40px)]">
        <div className="mx-auto max-w-[680px]">
          <Link href="/blog/" className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] text-graphite hover:text-ink">
            <span aria-hidden="true">←</span> {BLOG.name.replace(/\.$/, '')}
          </Link>

          <header className="mt-2">
            <PostMetaLine post={post} />
            <h1 className="mt-2 font-serif text-[19px] font-semibold leading-snug text-ink md:text-[19px]">{post.title}</h1>
            {post.subtitle && <p className="mt-1 font-serif text-[16px] italic leading-relaxed text-graphite">{post.subtitle}</p>}
            <p className="mt-3 text-[13px] text-stone">
              By <span className="text-ink">{post.author}</span>
              {post.updated && post.updated !== post.date && <> · Updated {formatDate(post.updated)}</>}
            </p>
          </header>
        </div>

        {post.cover && (
          <figure className="mx-auto mt-6 max-w-[880px]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] border border-hairline bg-shade">
              <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(min-width: 920px) 880px, 100vw" className="object-cover" />
            </div>
          </figure>
        )}

        <div className="mx-auto mt-8 max-w-[680px]">
          {live ? (
            <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          ) : (
            <div className="border-y border-hairline py-6">
              <p className="text-[15px] leading-relaxed text-graphite">{post.description}</p>
              <p className="mt-4 text-[14px] text-stone">This essay is being written. Check back soon.</p>
            </div>
          )}

          <div className="mt-10 border-t border-hairline pt-5">
            <ShareBar title={post.title} />
          </div>

          {related.length > 0 && (
            <section aria-labelledby="related-title" className="mt-10">
              <h2 id="related-title" className="mb-4 font-serif text-[17px] font-semibold text-ink">
                Keep reading
              </h2>
              <ul className="divide-y divide-hairline border-t border-hairline">
                {related.map((r) => (
                  <li key={r.slug} className="py-5">
                    <PostCard post={r} headingLevel="h3" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <Link href="/blog/" className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink">
            <span aria-hidden="true">←</span> All articles
          </Link>
        </div>
      </article>
    </>
  );
}
