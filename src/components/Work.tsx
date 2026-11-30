'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { archive, flagships, type Flagship } from '@/content/projects';
import Chapter from './Chapter';
import Reveal, { EASE } from './Reveal';

function Preview({ p }: { p: Flagship }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // the screenshot drifts a couple of pixels inside its frame as it passes; restrained on purpose
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-2%', '2%']);
  const href = p.links[0]?.href;

  const inner = (
    <motion.div style={{ y }} className="absolute inset-[-3%]">
      <Image
        src={p.preview.src}
        alt={p.preview.alt}
        fill
        sizes="(min-width: 768px) 40vw, 100vw"
        className="shot-zoom object-cover object-top"
      />
    </motion.div>
  );

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.8, ease: EASE }}
      className="group relative aspect-[16/10] overflow-hidden rounded-[3px] border border-hairline bg-shade"
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title} (opens in a new tab)`} className="absolute inset-0">
          {inner}
        </a>
      ) : (
        inner
      )}
    </motion.div>
  );
}

function ProjectLinks({ links }: { links: Flagship['links'] }) {
  if (!links.length) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-x-5">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium text-ink underline decoration-hairline decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-500 hover:decoration-ink"
          >
            {l.label}
            <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function FlagshipProject({ p }: { p: Flagship }) {
  const rows = [
    ['Problem', p.problem],
    ['Approach', p.approach],
    ['Impact', p.impact],
  ] as const;
  return (
    <article
      aria-labelledby={`p-${p.slug}`}
      className="grid grid-cols-1 gap-x-10 gap-y-4 border-b border-hairline py-6 first:pt-0 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14"
    >
      <div>
        <Preview p={p} />
        {p.note && <p className="mt-1.5 text-[12px] leading-snug text-stone">{p.note}</p>}
      </div>

      <Reveal>
        <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-[12px] leading-snug text-stone">
          <span>
            <span className="font-mono text-ink">{p.index}</span> · {p.kicker} · {p.period}
          </span>
          <span className="font-medium uppercase tracking-[0.08em]">{p.status}</span>
        </p>
        <h3 id={`p-${p.slug}`} className="mt-1.5 font-serif text-[17px] font-semibold leading-snug text-ink">
          {p.title}
        </h3>
        <p className="mt-0.5 text-[15px] leading-relaxed text-ink">{p.lede}</p>

        <dl className="mt-3 space-y-1.5 text-[14px] leading-relaxed">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[72px_1fr] gap-3">
              <dt className="pt-[2px] text-[12px] text-stone">{k}</dt>
              <dd className="text-graphite">{v}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink" aria-label="Verified outcomes">
          {p.outcomes.map((o) => (
            <li key={o} className="before:mr-1.5 before:text-stone before:content-['—']">
              {o}
            </li>
          ))}
        </ul>
        <p className="mt-2 font-mono text-[12px] text-stone">{p.stack.join(' / ')}</p>
        <ProjectLinks links={p.links} />
      </Reveal>
    </article>
  );
}

export default function Work() {
  return (
    <Chapter id="work" number="03" title="Selected Work">
      <div>
        {flagships.map((p) => (
          <FlagshipProject key={p.slug} p={p} />
        ))}
      </div>

      <div className="pt-6">
        <h3 className="mb-3 text-[12px] font-medium uppercase tracking-[0.16em] text-stone">More projects</h3>
        <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {archive.map((a) => (
            <Reveal as="li" key={a.title} y={8} className="border-t border-hairline py-3">
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-serif text-[16px] font-semibold leading-snug text-ink">
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="underline decoration-hairline underline-offset-4 hover:decoration-ink">
                      {a.title} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    a.title
                  )}
                </h4>
                <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.08em] text-stone">{a.status}</span>
              </div>
              <p className="mt-0.5 text-[12px] text-stone">
                {a.field} · {a.period}
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-graphite">
                {a.summary} {a.detail}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}
