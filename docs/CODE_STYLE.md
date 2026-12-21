# Code style

- TypeScript strict mode; 2-space indent, double quotes, lines up to about 120 characters.
- Components in `PascalCase.tsx`, functions in `camelCase.ts`, tests next to the code as `*.test.ts`.
- No visible content in components beyond fixed labels; it belongs in `src/content/site.ts`.
- Logic goes into plain functions in `src/lib/` so it can be tested without a browser.
- Server components by default; `"use client"` only where there is interaction.
- Use the design tokens, not raw colour values.
- Add a dependency only when a few lines of code will not do.
- Commit messages: `<type>: <description>` with feat, fix, refactor, docs, test or chore.
