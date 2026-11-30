'use client';

import { useContact } from './ContactModal';
import SocialLinks from './SocialLinks';
import Reveal from './Reveal';

/** Final section: centered and compact. "Get in touch" opens the contact form. */
export default function Contact() {
  const openContact = useContact();
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-10 md:py-14">
      <div className="frame">
        <Reveal y={8} className="mx-auto flex max-w-[520px] flex-col items-center border-t border-hairline pt-8 text-center">
          <h2 id="contact-title" className="font-serif text-[19px] font-semibold leading-snug text-ink">
            Let’s connect.
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-graphite">
            Have a project in mind or want to discuss potential opportunities?
          </p>
          <button
            type="button"
            onClick={openContact}
            className="group mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink px-6 text-[14px] font-semibold text-ink transition-colors duration-500 hover:bg-ink hover:text-paper"
          >
            Get in touch
            <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-0.5">
              →
            </span>
          </button>
          <p className="mt-6 text-[13px] text-stone">Or connect with me on</p>
          <SocialLinks className="mt-1" />
        </Reveal>
      </div>
    </section>
  );
}
