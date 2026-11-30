# Tigistu Koste Korga: portfolio

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion. Builds to a plain static site.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished static site to ./out
```

Upload `./out` to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

## Where to edit

| What | File |
| --- | --- |
| Name, statement, intro, domain, résumé paths | `src/config/site.ts` |
| LinkedIn / Email / GitHub / Instagram links | `src/config/site.ts` → `socials` |
| Projects (3 flagships + archive) | `src/content/projects.ts` |
| Journey, experience, leadership, writing | `src/content/story.ts` |
| Colors, fonts | `src/app/globals.css` (`:root`) and `tailwind.config.ts` |
| Images and PDFs | `public/img`, `public/files` |

Things still marked `TODO(Tigistu)` in the code: the site domain, confirming the Instagram link, and the Tabitha's Closet URL.

## Notes

- The dot background (`src/components/DotField.tsx`) only redraws the area around the cursor and stops completely when idle. Touch screens and reduced-motion users get a still version.
- Every animation respects `prefers-reduced-motion`.
- Fonts are self-hosted (Instrument Serif, Hanken Grotesk, JetBrains Mono); no calls to Google.
