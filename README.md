# Disha_portfolio

One-page marketing portfolio for Disha Kulmeti, in a pink scrapbook style. Built with Next.js, TypeScript and
Tailwind CSS, and exported as a static site.

Most details are filled in. Anything in `[square brackets]` on the page is still waiting for real details.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` | Static site in `out/` |
| `npm test` | Unit tests |
| `npm run lint` / `npm run typecheck` | Code checks |

## Edit the content

1. Edit `src/content/site.ts`. All text, numbers and links are there; no component needs changing.
2. Put photos in `public/images/` and set their paths, e.g. `portrait: "/images/portrait.jpg"`.
   A `null` image shows a labelled blank frame.
3. Set `seo.url` to the live address.
4. Set `published: true` and run `npm test`. The test fails and lists every placeholder that is left.
   Until then the site tells search engines not to index it.

The contact form opens the visitor's email app with the message filled in, so it needs no server.

More detail is in [docs/](docs/).
