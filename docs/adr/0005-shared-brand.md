---
title: "ADR-0005: Share one brand across the Bach Widy sites"
sidebar_label: "ADR-0005: Shared brand"
sidebar_position: 6
---

**Status:** Accepted. **Date:** 30 Nov 2026. **Decided by:** Bach.

## Context

The site still used the Docusaurus defaults: a green palette, the dinosaur logo and the default favicon. Bach has three sites that should read as one person's work: [bachwidy.site](https://bachwidy.site), [workwith.bachwidy.site](https://workwith.bachwidy.site) and this site. bachwidy.site has two modes, a copywriting mode in cream and orange and a technical mode in GitHub-style greys and blue. workwith.bachwidy.site combines the two.

## Options considered

| Option | For | Against |
| --- | --- | --- |
| Copy the technical mode of bachwidy.site | Matches the docs subject | Drops the orange that ties the sites together |
| Copy workwith.bachwidy.site | Already combines both modes; one palette for copy and docs work | None found |
| Design a new brand for this site | Freedom | A third look for the same person |

## Decision

Use the workwith.bachwidy.site palette and type:

- Neutrals: GitHub-style greys, white and `#0d1117` backgrounds.
- Accent for links and controls: blue `#0969da`, and `#58a6ff` in dark mode.
- Highlight: orange `#c2410c`, and `#fb923c` in dark mode, used sparingly.
- Type: Fraunces for headings, Inter for body text, JetBrains Mono for code.
- Logo and favicon: the orange BW mark from bachwidy.site. This is temporary until Bach designs a final logo.

## Consequences

- The palette lives in `src/css/custom.css` and the fonts load from Google Fonts in `docusaurus.config.ts`.
- Charts and images for articles use the same colors, so a chart on LinkedIn and on this site look the same.
- A final logo needs only `static/img/logo.svg` and `static/img/favicon.svg` replaced.

## Related pages

- [Research page and shared brand](../build-log/2026-11-30-research-page.md): the build log entry where the brand was applied.
- [All writing and sites](../writing-and-sites.md): the other Bach Widy sites that share this brand.
