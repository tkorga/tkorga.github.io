'use client';

import { useContact } from './ContactModal';

/** "Get in touch" button that opens the contact form. */
export default function GetInTouch({ className = '' }: { className?: string }) {
  const openContact = useContact();
  return (
    <button
      type="button"
      onClick={openContact}
      className={`group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink px-6 text-[14px] font-semibold text-ink transition-colors duration-500 hover:bg-ink hover:text-paper ${className}`}
    >
      Get in touch
      <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-0.5">
        →
      </span>
    </button>
  );
}
