'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/config/site';
import { EASE } from './Reveal';
import ThemeToggle from './ThemeToggle';

// Which nav item owns each section. Sections not listed clear the underline.
const OWNER: Record<string, string> = { work: 'work', writing: 'blog', contact: 'contact' };

/**
 * Fixed top bar, always visible.
 * Desktop: one row. Phones: name, Résumé and theme toggle on top; the section links below.
 */
export default function Nav() {
  const [active, setActive] = useState('');
  const reduce = useReducedMotion();
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';

  useEffect(() => {
    // on blog pages, Blog is the current item; the scroll tracking below is for the home page only
    if (!isHome) {
      setActive(pathname.startsWith('/blog') ? 'blog' : pathname.startsWith('/recruiters') ? 'recruiters' : '');
      return;
    }
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const contactTop = document.getElementById('contact')?.getBoundingClientRect().top ?? Infinity;
      if (atBottom && contactTop < window.innerHeight * 0.7) return setActive('contact');
      let id = '';
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((el) => {
        if (el.getBoundingClientRect().top <= line) id = el.id;
      });
      // the hero holds the About introduction: underline About once the visitor has scrolled into it
      if (id === 'top') return setActive(window.scrollY > 40 ? 'about' : '');
      setActive(OWNER[id] ?? '');
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome, pathname]);

  const linkCls = (id: string) =>
    `link-draw inline-flex min-h-[40px] items-center whitespace-nowrap bg-[position:0_calc(50%+0.8em)] text-[12px] uppercase tracking-[0.1em] transition-colors duration-300 md:min-h-[44px] md:text-[13px] md:tracking-[0.12em] ${
      active === id ? 'text-ink !bg-[length:100%_1px]' : active ? 'text-stone hover:text-ink' : 'text-ink'
    }`;

  const sectionLinks = nav.map((n) => {
    const current = active === n.id ? ('section' in n ? 'location' : 'page') : undefined;
    return (
      <li key={n.id}>
        {'section' in n ? (
          // on the home page a plain #anchor scrolls smoothly; elsewhere, go home first
          <a href={isHome ? `#${n.section}` : `/#${n.section}`} aria-current={current} className={linkCls(n.id)}>
            {n.label}
          </a>
        ) : (
          <Link href={n.href} aria-current={current} className={linkCls(n.id)}>
            {n.label}
          </Link>
        )}
      </li>
    );
  });

  const resume = (
    <a
      href={site.resume.technical}
      target="_blank"
      rel="noopener noreferrer"
      className="link-draw inline-flex min-h-[44px] items-center whitespace-nowrap bg-[position:0_calc(50%+0.8em)] text-[12px] uppercase tracking-[0.1em] text-ink md:text-[13px] md:tracking-[0.12em]"
    >
      Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
    </a>
  );

  return (
    <motion.header
      initial={reduce ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-paper pt-[env(safe-area-inset-top)]"
    >
      <nav aria-label="Main" className="frame">
        <div className="flex h-12 items-center justify-between gap-3 md:h-[68px]">
          <a
            href={isHome ? '#top' : '/'}
            aria-label={`${site.name}, back to top`}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.14em] text-ink md:text-[14px] md:tracking-[0.16em]"
          >
            {site.name}
          </a>
          <div className="flex items-center gap-4 md:gap-6">
            <ul className="hidden items-center gap-6 md:flex">{sectionLinks}</ul>
            <span aria-hidden="true" className="hidden h-4 w-px bg-hairline md:block" />
            {resume}
            <ThemeToggle />
          </div>
        </div>
        {/* phones: section links on their own row */}
        <ul className="-mt-1 flex h-10 items-center justify-between md:hidden">{sectionLinks}</ul>
      </nav>
    </motion.header>
  );
}
