'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CATEGORIES, type PostMeta } from '@/lib/blog-shared';
import PostCard from './PostCard';

/** Category filter + article list. The chosen category is kept in the URL (?category=…) so it can be shared. */
export default function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const [cat, setCat] = useState<string>('All');
  const reduce = useReducedMotion();

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('category');
    if (q && CATEGORIES.includes(q as (typeof CATEGORIES)[number])) setCat(q);
  }, []);

  const choose = (c: string) => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', c);
    window.history.replaceState(null, '', url);
  };

  const shown = cat === 'All' ? posts : posts.filter((p) => p.category === cat);
  const [lead, ...rest] = shown;

  return (
    <>
      <div role="group" aria-label="Filter by category" className="-mx-1 mb-7 flex flex-wrap gap-x-1 gap-y-1 border-b border-hairline pb-3">
        {['All', ...CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => choose(c)}
            className={`min-h-[40px] rounded-full px-3 text-[13px] transition-colors duration-300 ${
              cat === c ? 'bg-ink text-paper' : 'text-graphite hover:text-ink'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={cat}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
        >
          {!lead ? (
            <p className="py-10 text-center text-[14px] text-stone">Nothing in {cat} yet. More is on the way.</p>
          ) : (
            <>
              <PostCard post={lead} feature={lead.featured && cat === 'All'} />
              {rest.length > 0 && (
                <ul className="mt-8 divide-y divide-hairline border-t border-hairline">
                  {rest.map((p) => (
                    <li key={p.slug} className="py-6">
                      <PostCard post={p} />
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
