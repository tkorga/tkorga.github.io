import Image from 'next/image';
import type { PostMeta } from '@/lib/blog-shared';

/** Article cover in its original colors; a quiet typographic panel when there is no image. */
export default function Cover({ post, sizes, priority = false }: { post: PostMeta; sizes: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] border border-hairline bg-shade">
      {post.cover ? (
        <Image src={post.cover} alt={post.coverAlt} fill sizes={sizes} priority={priority} className="shot-zoom object-cover" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 flex items-end p-4">
          <span className="font-serif text-[15px] italic text-stone">{post.category}</span>
        </div>
      )}
    </div>
  );
}
