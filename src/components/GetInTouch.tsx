'use client';

import { useContact } from './ContactModal';

/** "Get in touch" button that opens the contact form. */
export default function GetInTouch({ className = '', label }: { className?: string; label?: string }) {
  const openContact = useContact();
  // with a label: a plain text link that opens the form (e.g. "Email")
  if (label)
    return (
      <button type="button" onClick={openContact} className={`link-draw align-baseline text-[length:inherit] leading-[inherit] text-ink ${className}`}>
        {label}
      </button>
    );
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
