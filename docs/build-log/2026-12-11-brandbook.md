---
title: "11 Dec 2026: A brand book for all Bach Widy sites"
sidebar_label: "11 Dec 2026: Brand book"
sidebar_position: 0.002
---

## Goal

Build one brand book for Bach Widy at [`/brandbook`](pathname:///brandbook), after Bach shared a brand book made as an artifact by another creator and asked for one of his own.

## What was done

1. Read the shared brand book for its structure only: cover, contents, numbered chapters with divider bands, and an appendix of small tools. None of its content was reused.
2. Collected the brand from its live sources: the 4 color states and the fonts in `public/design.css` of the bachwidy.site repository, the logo and the 9 design rules in its `public/logo.svg` and `docs/HANDOVER.md`, this site's palette from [ADR-0005](../adr/0005-shared-brand.md), and Bach's writing rules.
3. Wrote the page: 8 chapters (brand, logo, color, typography, voice, covers and charts, samples and docs, checklist) and 4 tools (a voice checker, a cover studio that exports a 1920 × 1080 PNG, design tokens as CSS or JSON, and a block to paste into Claude).
4. Computed 12 contrast ratios with the WCAG formula and added `npm run check:brand-contrast` to the **Build site** job.
5. Replaced this site's temporary logo and favicon with the current bachwidy.site logo, and added the Plus Jakarta Sans font that Copy mode uses for body text.
6. Linked the page from the footer and the [style guide](../about-this-build/style-guide.md), and recorded the decision in [ADR-0013](../adr/0013-brandbook.md).

## Findings

- White text on the Copy orange `#EA580C` has a contrast ratio of 3.6:1. Body text needs 4.5:1, and bachwidy.site uses this pair for the small text on its Copy badge. Dark ink on the same orange reaches 4.9:1.
- Every "Do" example in the voice chapter is a line from one of Bach's published LinkedIn articles. The "Don't" examples were written for the page.

## Result

The build, the type check, the page link check, the contrast check, markdownlint and Vale passed locally; lychee runs on the pull request. The page was then checked in the Cloudflare preview.

## Next

- Done: Bach approved both new rules and the ink-on-orange fix for the Copy badge on 11 Dec 2026.
- A blind test, like the one in the shared brand book, needs pairs of real covers and posts; it can be added once Bach picks them.

## Related pages

- [ADR-0013](../adr/0013-brandbook.md): why the brand book is a React page with one data file.
- [ADR-0005](../adr/0005-shared-brand.md): the shared palette it documents.
- [LinkedIn post checks in the voice checker](./2026-12-11-voice-post-checks.md): the post checks added later the same day.
