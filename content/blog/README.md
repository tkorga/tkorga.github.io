# Connecting the Dots. (blog content)

One Markdown file per article. The file name doesn't matter; the `slug` sets the URL (`/blog/<slug>`).

## Front matter fields

| Field | What it is |
| --- | --- |
| `title` | Article title |
| `slug` | URL part, lowercase-with-dashes |
| `subtitle` | One line under the title |
| `description` | 1–3 sentences for previews and search results |
| `category` | One of: `Technology & AI`, `Personal`, `Engineering`, `Research`, `Culture & Philosophy` |
| `author` | Defaults to Tigistu Korga |
| `date` | Publication date, `YYYY-MM-DD` (required to publish) |
| `updated` | Optional, `YYYY-MM-DD` |
| `cover` | Image path under `public/`, e.g. `/blog/my-photo.jpg` (put the file in `public/blog/`) |
| `coverAlt` | Describe the image for screen readers |
| `tags` | e.g. `[ai, education]` |
| `featured` | `true` pins it first on the blog |
| `status` | `draft` (hidden idea) · `upcoming` (listed as "Coming soon", page hidden from search) · `published` |

Reading time is calculated automatically. Drafts never appear on the site or in the sitemap.

## Publishing an article

1. Write the body under the `---` line in Markdown (`## Subheading`, `> quote`, blank lines between paragraphs).
2. Set `status: published` and `date: 2026-12-01` (today's date).
3. Run `npm run build` and upload `out/`.
