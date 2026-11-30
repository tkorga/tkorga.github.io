'use client';

import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { useId, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { experience, journey, leadership, type OrgMark as Mark } from '@/content/story';
import { BLOG, type PostMeta } from '@/lib/blog-shared';
import Chapter, { Pair, SectionHead } from './Chapter';
import OrgMark from './OrgMark';
import Reveal, { EASE } from './Reveal';

/** One compact list entry: optional org mark, title, a muted meta line, and a short description. */
function Entry({ title, meta, mark, children }: { title: string; meta: string; mark?: Mark; children?: ReactNode }) {
  return (
    <li className="border-b border-hairline py-3.5 first:pt-0 last:border-b-0">
      <div className={mark ? 'grid grid-cols-[20px_1fr] gap-x-3' : ''}>
        {mark && (
          <span className="pt-[1px]">
            <OrgMark {...mark} />
          </span>
        )}
        <div>
          <h3 className="text-[15px] font-semibold leading-snug text-ink md:text-[16px]">{title}</h3>
          <p className="mt-0.5 text-[12px] leading-snug text-stone">{meta}</p>
          {children && <div className="mt-1.5 text-[14px] leading-relaxed text-graphite">{children}</div>}
        </div>
      </div>
    </li>
  );
}

/** Shows `top` entries, with the rest behind a "See more" / "See less" toggle. */
function Expandable({ top, rest, listClass = '' }: { top: ReactNode[]; rest: ReactNode[]; listClass?: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();
  return (
    <>
      <ul className={listClass}>{top}</ul>
      <div id={id}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            key="more"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className={`overflow-hidden border-t border-hairline pt-3.5 ${listClass}`}
          >
            {rest}
          </motion.ul>
        )}
      </AnimatePresence>
      </div>
      {rest.length > 0 && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="group mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-ink"
        >
          <span className="underline decoration-hairline underline-offset-4 transition-[text-decoration-color] duration-500 group-hover:decoration-ink">
            {open ? 'See less' : 'See more'}
          </span>
          <span aria-hidden="true" className={`inline-block transition-transform duration-500 ${open ? 'rotate-180' : ''}`}>
            ↓
          </span>
        </button>
      )}
    </>
  );
}

/** My Journey (left) and the latest from the blog, Connecting the Dots. (right). */
export function JourneyAndBlog({ posts }: { posts: PostMeta[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  // the thread between stops draws itself as you read down
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });

  return (
    <Pair>
      <section id="journey" aria-labelledby="journey-title">
        <SectionHead id="journey" title="My Journey" />
        <ol ref={ref} className="relative">
          <span aria-hidden="true" className="absolute bottom-1 left-[4px] top-1.5 w-px bg-hairline" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
            className="absolute bottom-1 left-[4px] top-1.5 w-px origin-top bg-ink"
          />
          {journey.map((s, i) => (
            <Reveal as="li" key={s.place} y={8} className="relative pb-4 pl-6 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[5px] h-[9px] w-[9px] rounded-full border border-ink ${
                  i === journey.length - 1 ? 'bg-ink' : 'bg-paper'
                }`}
              />
              <h3 className="text-[15px] font-semibold leading-snug text-ink">
                {s.place} <span className="ml-1 text-[12px] font-normal text-stone">{s.when}</span>
              </h3>
              <p className="mt-0.5 text-[14px] leading-relaxed text-graphite">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="writing" aria-labelledby="writing-title">
        <SectionHead id="writing" title={BLOG.name} intro={BLOG.subtitle} />
        <ul>
          {posts.map((p) => (
            <Entry key={p.slug} title={p.title} meta={p.status === 'published' ? `${p.category} · ${p.readingMinutes} min read` : `${p.category} · Coming soon`}>
              <p>{p.description}</p>
              {p.status === 'published' && (
                <Link href={`/blog/${p.slug}/`} className="mt-1 inline-flex min-h-[44px] items-center text-[13px] font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink">
                  Read article <span aria-hidden="true">&nbsp;→</span>
                  <span className="sr-only">: {p.title}</span>
                </Link>
              )}
            </Entry>
          ))}
        </ul>
        <Link
          href="/blog/"
          className="group mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-ink"
        >
          <span className="underline decoration-hairline underline-offset-4 transition-[text-decoration-color] duration-500 group-hover:decoration-ink">Explore the blog</span>
          <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-0.5">→</span>
        </Link>
      </section>
    </Pair>
  );
}

// two columns of entries on desktop (one on phones); rows start level and drop the dividers
const GRID = 'md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-6 lg:gap-x-16 md:[&>li]:border-b-0 md:[&>li]:py-0';

/** 02 Experience: full width, above Selected Work. */
export function Experience() {
  const roles = experience.map((r) => (
    <Entry key={r.title + r.org} title={r.title} meta={`${r.org} · ${r.when}`} mark={r}>
      <p>{r.points.join(' ')}</p>
    </Entry>
  ));
  return (
    <Chapter id="experience" number="02" title="Experience">
      <Reveal y={8}>
        <Expandable
          listClass={GRID}
          top={roles.filter((_, i) => experience[i].featured)}
          rest={roles.filter((_, i) => !experience[i].featured)}
        />
      </Reveal>
    </Chapter>
  );
}

/** 04 Leadership & Impact: full width, after My Journey and the blog. */
export function Leadership() {
  const leads = leadership.map((l) => (
    <Entry key={l.org} title={l.role} meta={l.when ? `${l.org} · ${l.when}` : l.org} mark={l}>
      <p>{l.text}</p>
    </Entry>
  ));
  return (
    <Chapter id="leadership" number="04" title="Leadership & Impact">
      <Reveal y={8}>
        <Expandable
          listClass={GRID}
          top={leads.filter((_, i) => leadership[i].featured)}
          rest={leads.filter((_, i) => !leadership[i].featured)}
        />
      </Reveal>
    </Chapter>
  );
}
