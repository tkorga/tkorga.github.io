'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function apply(t: Theme, animate: boolean) {
  const root = document.documentElement;
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('theme-fade');
    window.setTimeout(() => root.classList.remove('theme-fade'), 500);
  }
  root.dataset.theme = t;
}

/** Sun/moon switch. Saves the choice; until a choice is made, follows the system setting. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) || 'light');
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onSystem = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('theme');
      } catch {}
      if (saved) return;
      const t: Theme = mq.matches ? 'dark' : 'light';
      apply(t, true);
      setTheme(t);
    };
    mq.addEventListener('change', onSystem);
    return () => mq.removeEventListener('change', onSystem);
  }, []);

  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={() => {
        apply(next, true);
        setTheme(next);
        try {
          localStorage.setItem('theme', next);
        } catch {}
      }}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="group -mr-3 grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink transition-opacity duration-300 hover:opacity-70"
    >
      {/* both icons stacked; the inactive one rotates and fades out */}
      <span className="relative block h-[17px] w-[17px]" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className={`absolute inset-0 h-full w-full transition-all duration-500 ease-out ${
            theme === 'dark' ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
          }`}
        >
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className={`absolute inset-0 h-full w-full transition-all duration-500 ease-out ${
            theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
          }`}
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </svg>
      </span>
    </button>
  );
}
