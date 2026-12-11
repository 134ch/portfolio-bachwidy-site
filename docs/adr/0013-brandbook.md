---
title: "ADR-0013: Publish one brand book for all Bach Widy sites"
sidebar_label: "ADR-0013: Brand book"
sidebar_position: 14
---

**Status:** Accepted, for Bach to review. **Date:** 11 Dec 2026. **Decided by:** Claude, at Bach's request.

## Context

Bach's brand lived in four places: the CSS of bachwidy.site (two modes, each with a light and a dark theme), its handover notes (logo and design rules), [ADR-0005](./0005-shared-brand.md) and this site's CSS, and his writing rules for LinkedIn articles. A new page, a cover or a draft by an agent had to piece the brand together from all four.

This site's own logo was also out of date. ADR-0005 used a temporary orange BW mark; on 8 Dec 2026 bachwidy.site moved to a BW monogram on a tile split blue (B, Technical Content) and orange (W, Technical Copy).

## Options considered

| Option | For | Against |
| --- | --- | --- |
| A Markdown page in the docs | Checked by Vale and markdownlint like every page | Can't show live swatches, a voice checker or a cover generator |
| A React page at `/brandbook`, data in one TypeScript file | Interactive tools; tokens and the text for Claude are generated from the same data, so they can't drift apart | Not checked by Vale; needs its own check for the numbers it states |
| A separate artifact outside the site | Quick to make | A second source of truth, outside the repository and its review |

## Decision

- Publish the brand book as a React page at [`/brandbook`](pathname:///brandbook), as [ADR-0006](./0006-interactive-data-pages.md) allows for interactive pages. All brand data lives in `src/pages/brandbook/_brand.ts`.
- Take every color, font and rule from its live source: `public/design.css`, `public/logo.svg` and `docs/HANDOVER.md` in the bachwidy.site repository, and this site's `src/css/custom.css`. The voice chapter quotes Bach's published LinkedIn articles and links to each one.
- Add `scripts/check-brand-contrast.mjs` to the **Build site** job. It recomputes each contrast ratio the page states and fails if one is off by more than 0.1.
- Replace this site's logo and favicon with the current bachwidy.site logo file, as ADR-0005 planned for when the final logo arrived.

## Consequences

- A change to the brand starts on the live site, then in `_brand.ts`; the page, the design tokens and the block for Claude follow from that one file.
- The page adds 2 rules, approved by Bach on 11 Dec 2026: the clear space around the logo, and a limit of 35 words a sentence.
- The contrast table found that white text on the Copy orange is 3.6:1, below the 4.5:1 that body text needs. Text on that orange is now dark ink (4.9:1), and the Copy badge on bachwidy.site was changed to match (134ch/bachwidy.site pull request 3).
- The page is not linted for prose. Its text is reviewed in the pull request.

## Related pages

- [ADR-0005](./0005-shared-brand.md): the shared palette this decision builds on.
- [Style guide](../about-this-build/style-guide.md): the writing rules for docs pages.
- [Build log, 11 Dec 2026](../build-log/2026-12-11-brandbook.md): the session that made the brand book.
