import type { ReactNode } from 'react';
import Reveal from './Reveal';

/*
 * Type scale (whole site, hero included):
 *   hero statement     19px serif
 *   section heading    19px serif semibold
 *   project title      17px serif semibold
 *   role / org title   15–16px sans semibold
 *   body               14–15px sans, 1.6 line height
 *   nav                13px uppercase
 *   meta / dates       11–12px
 */

/** "02 / Selected Work": number, name, optional one-line intro. */
export function SectionHead({
  id,
  number,
  title,
  intro,
  className = '',
}: {
  id: string;
  number?: string;
  title: string;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal y={8} className={`mb-6 border-t border-hairline pt-4 ${className}`}>
      <h2 id={`${id}-title`} className="flex items-baseline gap-3 font-serif text-[19px] font-semibold leading-snug text-ink">
        {number && (
          <span className="font-mono text-[12px] font-normal tracking-[0.08em] text-stone">
            {number} <span aria-hidden="true">/</span>
          </span>
        )}
        {title}
      </h2>
      {intro && <p className="mt-2 max-w-[64ch] text-[15px] leading-relaxed text-graphite">{intro}</p>}
    </Reveal>
  );
}

/** A full-width section with one heading. */
export default function Chapter({
  id,
  number,
  title,
  intro,
  children,
}: {
  id: string;
  number?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-8 md:py-12">
      <div className="frame">
        <SectionHead id={id} number={number} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}

/** Two sections side by side on desktop (stacked on phones), both starting at the same line. */
export function Pair({ children }: { children: ReactNode }) {
  return (
    <div className="relative py-8 md:py-12">
      <div className="frame grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-x-16">{children}</div>
    </div>
  );
}
