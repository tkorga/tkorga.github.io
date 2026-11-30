'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { contactForm, email as myEmail } from '@/config/site';

/*
 * Contact form in a modal <dialog>. Any "Get in touch" button or email icon calls openContact().
 * Delivery goes through Formspree (see contactForm in src/config/site.ts): it validates and filters
 * spam on its side, and success is shown only after it answers with HTTP 200.
 */

const ContactContext = createContext<() => void>(() => {});
export const useContact = () => useContext(ContactContext);

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'email' | 'subject' | 'message', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: { email: string; subject: string; message: string }): Errors {
  const e: Errors = {};
  if (!v.email.trim()) e.email = 'Please fill out this field.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.subject.trim()) e.subject = 'Please fill out this field.';
  if (!v.message.trim()) e.message = 'Please fill out this field.';
  return e;
}

export function ContactProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [values, setValues] = useState({ email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');

  const open = useCallback(() => {
    opener.current = document.activeElement as HTMLElement;
    if (status === 'sent') {
      setStatus('idle');
      setValues({ email: '', subject: '', message: '' });
    }
    dialog.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
  }, [status]);

  const close = useCallback(() => dialog.current?.close(), []);

  // runs for every way of closing (button, Escape, backdrop): restore scrolling and focus
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.style.overflow = '';
      opener.current?.focus();
    };
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const honeypot = (e.currentTarget.elements.namedItem('_gotcha') as HTMLInputElement).value;
    if (honeypot) return; // a bot filled the hidden field; drop silently

    if (!contactForm.endpoint) {
      setStatus('error');
      setServerError('This form isn’t connected yet.');
      return;
    }

    setStatus('sending');
    setServerError('');
    try {
      // plain form data (no CORS preflight); Formspree replies with JSON because of the Accept header
      const body = new FormData();
      body.append('email', values.email.trim()); // Formspree uses this as the reply-to address
      body.append('subject', values.subject.trim());
      body.append('_subject', `Portfolio: ${values.subject.trim()}`);
      body.append('message', values.message.trim());
      const res = await fetch(contactForm.endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body });
      if (res.ok) {
        setStatus('sent');
        return;
      }
      const data = await res.json().catch(() => null);
      const msg = data?.errors?.map((x: { message: string }) => x.message).join(' ');
      setStatus('error');
      setServerError(msg || 'The message could not be sent.');
    } catch {
      setStatus('error');
      setServerError('The message could not be sent. Check your connection and try again.');
    }
  }

  const field = (name: keyof typeof values) => ({
    id: `cf-${name}`,
    name,
    value: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `cf-${name}-error` : undefined,
    onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [name]: ev.target.value }));
      if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    },
    className:
      'mt-1.5 w-full rounded-[4px] border bg-paper px-3 py-2.5 text-[15px] text-ink placeholder:text-stone/80 outline-none transition-colors duration-300 focus:border-ink ' +
      (errors[name] ? 'border-accent' : 'border-hairline'),
  });

  const ErrorText = ({ name }: { name: keyof Errors }) =>
    errors[name] ? (
      <p id={`cf-${name}-error`} className="mt-1 text-[12px] text-accent">
        {errors[name]}
      </p>
    ) : null;

  return (
    <ContactContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="cf-title"
        onClick={(e) => e.target === dialog.current && close()} // click on the backdrop closes
        className="contact-dialog m-auto w-[min(520px,calc(100vw-24px))] rounded-[8px] border border-hairline bg-paper p-0 text-ink shadow-[0_24px_80px_-20px_rgba(0,0,0,0.35)]"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <h2 id="cf-title" className="font-serif text-[19px] font-semibold text-accent">
              Send a message
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-2.5 -mt-2.5 grid h-11 w-11 place-items-center rounded-full text-graphite transition-colors hover:text-ink"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {status === 'sent' ? (
            <div role="status" className="py-6">
              <p className="text-[16px] font-semibold text-ink">Thank you. Your message was sent.</p>
              <p className="mt-1 text-[14px] text-graphite">I’ll reply to the email address you gave.</p>
              <button
                type="button"
                onClick={close}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-[4px] border border-hairline px-4 text-[14px] text-ink hover:border-ink"
              >
                Close
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="mt-4 space-y-4">
              {/* spam trap: hidden from people, often filled in by bots */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                <label>
                  Leave this empty
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div>
                <label htmlFor="cf-email" className="text-[13px] font-medium text-ink">
                  Your email
                </label>
                <input type="email" autoComplete="email" inputMode="email" placeholder="Enter your email address" required {...field('email')} />
                <ErrorText name="email" />
              </div>
              <div>
                <label htmlFor="cf-subject" className="text-[13px] font-medium text-ink">
                  Subject
                </label>
                <input type="text" placeholder="Subject of your message" required maxLength={150} {...field('subject')} />
                <ErrorText name="subject" />
              </div>
              <div>
                <label htmlFor="cf-message" className="text-[13px] font-medium text-ink">
                  Message
                </label>
                <textarea rows={6} placeholder="Type your message here" required maxLength={5000} {...field('message')} />
                <ErrorText name="message" />
              </div>

              {status === 'error' && (
                <div role="alert" className="rounded-[4px] border border-accent/40 px-3 py-2.5 text-[13px] leading-relaxed text-ink">
                  {serverError} You can also email me directly at <span className="font-medium">{myEmail}</span>.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] bg-accent px-5 text-[14px] font-semibold text-paper transition-opacity duration-300 hover:opacity-90 disabled:opacity-60 sm:w-auto"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </ContactContext.Provider>
  );
}
