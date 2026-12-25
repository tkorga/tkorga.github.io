import type { Metadata } from 'next';
import GetInTouch from '@/components/GetInTouch';
import { shareImage, site, socials } from '@/config/site';
import { recruiters as r } from '@/content/recruiters';
import { leadership } from '@/content/story';

const description = `Graduating ${r.graduation}. Open to software engineering, AI/ML, data analyst and research roles, starting ${r.start}.`;

export const metadata: Metadata = {
  title: 'For recruiters',
  description,
  alternates: { canonical: '/recruiters/' },
  openGraph: { type: 'website', images: [shareImage], title: `For recruiters · ${site.name}`, description, url: '/recruiters/' },
  twitter: { card: 'summary_large_image', images: [shareImage.url], title: `For recruiters · ${site.name}`, description },
};

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Heading({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="font-serif text-[19px] font-semibold leading-snug text-ink">
      <span aria-hidden="true" className="mr-1.5 font-mono text-[14px] font-normal text-stone">
        /
      </span>
      {children}
    </h2>
  );
}

export default function RecruitersPage() {
  const facts = [
    ['Graduating', `${r.graduation} · ${r.degree} · GPA ${r.gpa}`],
    ['Looking for', `${r.lookingFor} in software engineering, AI/ML, data analysis and research`],
    ['Can start', r.start],
    [
      'On GitHub',
      <>
        <a href={r.github.profile} {...ext} className="link-draw">
          {r.github.contributions} contributions in the last year
          <span className="sr-only"> (opens in a new tab)</span>
        </a>{' '}
        <span className="text-stone">(as of {r.github.asOf})</span>
      </>,
    ],
  ] as const;

  return (
    <div className="frame pb-12 pt-[calc(var(--nav-h)+32px)] md:pt-[calc(var(--nav-h)+48px)]">
      <div className="max-w-[720px]">
        <header>
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-stone">For recruiters</p>
          <h1 className="mt-1 font-serif text-[26px] font-semibold leading-tight text-ink md:text-[30px]">
            Thanks for stopping by.
          </h1>
          <p className="mt-2 text-[15px] leading-[1.7] text-graphite">
            Here is a quick overview of what I’ve worked on and what I’m looking for. Wherever I can, I’ve linked the
            project or demo behind a claim, so you can check it yourself.
          </p>
        </header>

        <section aria-label="Availability" className="mt-7">
          <dl className="divide-y divide-hairline border-y border-hairline">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-0.5 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-4">
                <dt className="text-[12px] font-medium uppercase tracking-[0.12em] text-stone sm:pt-[3px]">{k}</dt>
                <dd className="text-[15px] leading-[1.6] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
            <a href={site.resume.technical} {...ext} className="link-draw text-ink">
              Technical résumé<span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <a href={site.resume.business} {...ext} className="link-draw text-ink">
              Business résumé<span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </div>
        </section>

        <section aria-labelledby="areas" className="mt-10">
          <Heading id="areas">What I’m looking for</Heading>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-graphite">
            Four areas I’d love to work in, each with the work behind it:
          </p>
          <div className="mt-5 space-y-7">
            {r.areas.map((area) => (
              <div key={area.title}>
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink">{area.title}</h3>
                <ul className="mt-2.5 space-y-2.5 border-l border-hairline pl-4">
                  {area.items.map((item) => (
                    <li key={item.name} className="text-[15px] leading-[1.65] text-graphite">
                      <strong className="font-semibold text-ink">{item.name}</strong>: {item.text}
                      {item.links && (
                        <span className="ml-1 inline-flex flex-wrap gap-x-3">
                          {item.links.map((l) => (
                            <a key={l.href} href={l.href} {...ext} className="link-draw text-[14px] text-ink">
                              {l.label}
                              <span aria-hidden="true"> ↗</span>
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ))}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="leadership" className="mt-10">
          <Heading id="leadership">Leadership</Heading>
          <ul className="mt-4 space-y-3 border-l border-hairline pl-4">
            {leadership.map((l) => (
              <li key={l.org}>
                <p className="text-[15px] font-semibold leading-snug text-ink">{l.role}</p>
                <p className="mt-0.5 text-[12px] text-stone">{l.when ? `${l.org} · ${l.when}` : l.org}</p>
                <p className="mt-1 text-[15px] leading-[1.65] text-graphite">{l.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {r.quotes.length > 0 && (
          <section aria-labelledby="quotes" className="mt-10">
            <Heading id="quotes">What people I’ve worked with say</Heading>
            <div className="mt-4 space-y-5">
              {r.quotes.map((q) => (
                <figure key={q.name} className="border-l border-hairline pl-4">
                  <blockquote className="font-serif text-[17px] italic leading-[1.6] text-ink">“{q.text}”</blockquote>
                  <figcaption className="mt-1.5 text-[13px] text-stone">
                    {q.name}, {q.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="skills" className="mt-10">
          <Heading id="skills">Skills</Heading>
          <dl className="mt-4 space-y-3">
            {r.skills.map((g) => (
              <div key={g.label} className="grid gap-1.5 sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="text-[12px] font-medium uppercase tracking-[0.12em] text-stone sm:pt-[5px]">{g.label}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <li key={it} className="rounded-full border border-hairline px-2.5 py-[3px] text-[13px] text-ink">
                        {it}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[14px] leading-[1.6] text-graphite">
            {r.degree}, {r.graduation}. GPA {r.gpa}.
          </p>
        </section>

        <section aria-labelledby="contact-links" className="mt-10">
          <Heading id="contact-links">Contact</Heading>
          <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            {socials
              .filter((s) => s.id === 'github' || s.id === 'linkedin')
              .map((s) => (
                <li key={s.id}>
                  <a href={s.href} {...ext} className="link-draw text-ink">
                    {s.label}
                    <span aria-hidden="true"> ↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            <li>
              <GetInTouch label="Email" />
            </li>
            {r.bookCall && (
              <li>
                <a href={r.bookCall} {...ext} className="link-draw text-ink">
                  Book a call<span aria-hidden="true"> ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            <li>
              <a href={site.resume.technical} {...ext} className="link-draw text-ink">
                Résumé (PDF)<span aria-hidden="true"> ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="faq" className="mt-10">
          <Heading id="faq">FAQ</Heading>
          <div className="mt-3 divide-y divide-hairline border-y border-hairline">
            {r.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2.5 text-[15px] text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="font-mono text-[16px] text-stone transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-3 pr-8 text-[15px] leading-[1.65] text-graphite">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="text-[15px] text-graphite">Something else? Send me a message.</p>
            <GetInTouch />
          </div>
        </section>
      </div>
    </div>
  );
}
