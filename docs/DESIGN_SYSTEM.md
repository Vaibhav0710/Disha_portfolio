# Design system

Pink scrapbook: striped awning, lace edges, paper cards, tape, bows and flowers. Tokens are in `src/app/globals.css`.

| Colour | Hex | Use |
|---|---|---|
| oxblood | `#4a0d1d` | Text, primary buttons, dark bands |
| rose | `#a64b63` | Script headings, labels, links on cream |
| plum / mauve | `#5c2231` / `#7d3e4e` | Secondary text / borders |
| pink / blush | `#ffd1e3` / `#ffe6f0` | Page background / secondary buttons |
| cream | `#fcf6eb` | Cards |
| line | `#d99bb2` | Thin dividers |
| gold, leaf, petal | `#d9a938`, `#5a7d3a`, `#f7b2c8` | Small accents |

**Type.** Anton for headings and numbers, Courier Prime for text, Great Vibes for script accents. Use `heading-xl`,
`heading-lg`, `heading-md`, `script-lg`, `script-md` and `eyebrow`.

**Layout.** 1280px maximum width, 48px side margins (24px on phones), three columns from 1024px.

**Shape.** 4px corners on cards and buttons. No shadows: depth comes from borders and colour.

**Motion.** Decorations move slowly, and all of it stops when the visitor prefers reduced motion.

**Accessibility.** Visible focus ring, real buttons and links, decorations hidden from screen readers, native dialog.
Keep small text oxblood or plum on pink; rose on pink is only for large script text.
