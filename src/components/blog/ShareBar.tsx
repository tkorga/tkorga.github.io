'use client';

import { useEffect, useState } from 'react';

/** Copy link, native share sheet (phones), LinkedIn and X. */
export default function ShareBar({ title }: { title: string }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setUrl(window.location.href.split('#')[0].split('?')[0]);
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link:', url);
    }
  };

  const btn =
    'inline-flex min-h-[44px] items-center text-[13px] text-ink underline decoration-hairline underline-offset-4 transition-[text-decoration-color] duration-500 hover:decoration-ink';
  const enc = encodeURIComponent;

  return (
    <div className="flex flex-wrap items-center gap-x-5">
      <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-stone">Share</span>
      <button type="button" onClick={copy} className={btn}>
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
      {canShare && (
        <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})} className={btn}>
          Share…
        </button>
      )}
      <a className={btn} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}>
        LinkedIn<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a className={btn} target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}`}>
        X<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
