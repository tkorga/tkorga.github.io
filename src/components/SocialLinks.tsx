'use client';

import type { ReactElement } from 'react';
import { socials, type SocialId } from '@/config/site';
import { useContact } from './ContactModal';

// Brand-shaped marks, drawn in currentColor so they follow the monochrome palette.
const paths: Record<SocialId, ReactElement> = {
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
  email: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
      <rect x="1.5" y="4.25" width="21" height="15.5" rx="1.6" />
      <path d="m2.5 5.5 9.5 7.25 9.5-7.25" />
    </g>
  ),
  github: (
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
  ),
  instagram: (
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.3.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
  ),
};

export default function SocialLinks({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const lg = size === 'lg';
  const openContact = useContact();
  return (
    <ul className={`flex items-center justify-center ${lg ? 'gap-3' : 'gap-1'} ${className}`} aria-label="Elsewhere">
      {socials
        .filter((s) => s.href)
        .map((s) => {
          const cls = `group grid place-items-center rounded-full transition-colors duration-300 hover:text-ink focus-visible:text-ink ${lg ? 'h-12 w-12' : 'h-11 w-11'} text-ink`;
          const icon = (
            <svg
              viewBox="0 0 24 24"
              width={lg ? 28 : 18}
              height={lg ? 28 : 18}
              fill="currentColor"
              aria-hidden="true"
              className="transition duration-700 ease-out group-hover:-translate-y-px group-hover:opacity-60"
            >
              {paths[s.id]}
            </svg>
          );
          return (
            <li key={s.id}>
              {s.href === 'contact-form' ? (
                // email opens the contact form, not the visitor's mail app
                <button type="button" onClick={openContact} aria-label="Email: open the contact form" title="Send a message" className={cls}>
                  {icon}
                </button>
              ) : (
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} title={s.label} className={cls}>
                  {icon}
                </a>
              )}
            </li>
          );
        })}
    </ul>
  );
}
