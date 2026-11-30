import { news } from "@/content/news";

// Dated list of recent updates, shown in the hero.
export default function News({ id = "news" }: { id?: string }) {
  const headingId = `${id}-heading`;
  return (
    <section aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="font-serif text-[15px] font-semibold leading-snug text-ink"
      >
        Latest
      </h2>
      <ul className="mt-3 space-y-3.5 border-l border-hairline pl-4">
        {news.map((item) => (
          <li key={item.when + item.text.slice(0, 20)}>
            <p className="text-[12px] text-stone">{item.when}</p>
            <p className="mt-0.5 text-[13.5px] leading-[1.6] text-graphite">
              {item.text}
              {item.link && (
                <>
                  {" "}
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw text-ink"
                  >
                    {item.link.label}
                    <span aria-hidden="true"> ↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  {item.text.endsWith(".") ? "" : "."}
                </>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
