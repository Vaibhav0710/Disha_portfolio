# Testing

Vitest. Run everything with `npm test`, or one file with `npx vitest run src/lib/work.test.ts`.

| File | Covers |
|---|---|
| `src/lib/placeholders.test.ts` | Finding placeholders; none may remain when `published` is true; unique ids |
| `src/lib/enquiry.test.ts` | Enquiry email: recipient, encoding, call and quote versions |
| `src/lib/work.test.ts` | Work filter; filters without any work are hidden |

Before a release also run `npm run lint`, `npm run typecheck` and `npm run build`, then check by hand at phone and
desktop width: filters, project dialog (open, Escape, close), package choice reaching the form, and form submission.
