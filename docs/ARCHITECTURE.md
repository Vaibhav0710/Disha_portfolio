# Architecture

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. `output: "export"` writes plain files to `out/`, so
any static host works. Fonts are downloaded at build time and served with the site.

```
src/content/site.ts ──> section components ──> src/app/page.tsx ──> out/
```

| Path | Owns |
|---|---|
| `src/content/` | Site content and its types |
| `src/app/` | Page, metadata, fonts, design tokens (`globals.css`) |
| `src/components/` | One component per section, plus shared photo, icon and decoration parts |
| `src/lib/` | Plain functions: placeholder check, work filter, enquiry email |
| `public/images/` | Photos |

Only `Work`, `CaseStudyDialog`, `Packages`, `EnquiryForm` and `EnquiryProvider` run code in the browser.
`EnquiryProvider` shares the chosen package between the package cards and the form.

## Decisions

- **Content in a typed file, not a CMS:** one page that changes rarely; mistakes are caught at build time.
- **`mailto:` form:** no server, no stored personal data. Limit: the visitor needs an email app set up. A form
  service can replace it in `EnquiryForm.tsx`.
- **`published` flag:** keeps the unfinished site out of search results and makes the tests reject leftover placeholders.
