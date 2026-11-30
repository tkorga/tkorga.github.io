import Link from 'next/link';
import { formatDate, type PostMeta } from '@/lib/blog-shared';
import Cover from './Cover';

export function PostMetaLine({ post, className = '' }: { post: PostMeta; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-[12px] text-stone ${className}`}>
      <span className="font-medium uppercase tracking-[0.08em] text-graphite">{post.category}</span>
      <span aria-hidden="true">·</span>
      {post.status === 'published' ? (
        <>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.readingMinutes > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </>
          )}
        </>
      ) : (
        <span>Coming soon</span>
      )}
    </p>
  );
}

/**
 * Article preview. Published articles link to the article; an upcoming essay is shown
 * with its description but no link, so it never reads as finished work.
 */
export default function PostCard({ post, feature = false, headingLevel = 'h2' }: { post: PostMeta; feature?: boolean; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  const live = post.status === 'published';
  const href = `/blog/${post.slug}/`;
  const title = live ? (
    <Link href={href} className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-500 hover:decoration-ink">
      {post.title}
    </Link>
  ) : (
    post.title
  );

  return (
    <article
      className={`group grid grid-cols-1 gap-x-8 gap-y-3 ${
        feature ? 'md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center' : 'sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'
      }`}
    >
      {live ? (
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Cover post={post} priority={feature} sizes={feature ? '(min-width: 768px) 56vw, 100vw' : '(min-width: 640px) 36vw, 100vw'} />
        </Link>
      ) : (
        <Cover post={post} priority={feature} sizes={feature ? '(min-width: 768px) 56vw, 100vw' : '(min-width: 640px) 36vw, 100vw'} />
      )}
      <div>
        {feature && <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone">Featured</p>}
        <PostMetaLine post={post} />
        <H className={`mt-1.5 font-serif font-semibold leading-snug text-ink ${feature ? 'text-[19px]' : 'text-[17px]'}`}>{title}</H>
        {post.subtitle && <p className="mt-0.5 font-serif text-[15px] italic text-graphite">{post.subtitle}</p>}
        <p className="mt-2 text-[14px] leading-relaxed text-graphite">{post.description}</p>
        {live ? (
          <Link
            href={href}
            className="mt-1 inline-flex min-h-[44px] items-center gap-1 text-[13px] font-medium text-ink underline decoration-hairline underline-offset-4 transition-[text-decoration-color] duration-500 hover:decoration-ink"
          >
            Read article <span aria-hidden="true">→</span>
            <span className="sr-only">: {post.title}</span>
          </Link>
        ) : (
          <p className="mt-3 text-[13px] text-stone">Being written. Check back soon.</p>
        )}
      </div>
    </article>
  );
}
