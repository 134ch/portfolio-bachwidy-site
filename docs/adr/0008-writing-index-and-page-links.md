---
title: "ADR-0008: Keep one writing index and require links between pages"
sidebar_label: "ADR-0008: Writing index and page links"
sidebar_position: 9
---

**Status:** Accepted. **Date:** 6 Dec 2026. **Decided by:** Claude, at Bach's request, for Bach to review.

## Context

By 6 Dec 2026, published writing was listed in two places: the [Articles](../articles/index.md) index named 5 LinkedIn articles, and the [About](../about.md) page linked some sites. A sixth LinkedIn article from 9 Mar 2025 was missing from both, and no page listed the sites under `bachwidy.site`.

Pages were also poorly connected. A script that counted relative links between pages found that 22 of 37 pages linked to 0 or 1 other page. A reader who landed on a research page or a decision record from search had few ways to reach the rest of the site.

## Options considered

| Option | For | Against |
| --- | --- | --- |
| One page, [All writing and sites](../writing-and-sites.md), lists every article and site; other pages link to it | A new article is added in one place; one link answers "what has he published?" | The Articles section becomes small |
| Keep the LinkedIn list on the Articles index and add sites to About | No new page | Two lists that drift apart, as the missing 2025 article showed |
| Add links between pages by hand, with no check | No new tooling | Nothing stops the next page from being an island |
| Add links and a check in the **Build site** job | Every new page must be connected before it can merge | One more script to maintain |

## Decision

- Create [All writing and sites](../writing-and-sites.md) as the single list of published articles (LinkedIn, this site, abo.co.id) and public sites under `bachwidy.site`. The Articles index lists only articles hosted on this site and points to the full list.
- Leave out sites that are private to a client or that do not label themselves as a sample. Leave out sites used only for email delivery or file hosting.
- Require every page under `docs/` to link to at least 2 other pages and to be linked from at least 1. `scripts/check-page-links.mjs` checks this in the **Build site** job, so the required checks in branch protection stay the same 4.
- End pages with a **Related pages** section, and add links in the text where they help the reader.

## Consequences

- Adding an article means editing one table on one page.
- A new page fails the build until it is linked from somewhere and links out. The script prints the pages to fix.
- Links inside fenced code blocks do not count, so the template snippets don't satisfy the rule by accident.
- The rule checks the count of links, not their quality. Review still decides whether a link helps.
- The sidebar order from ADR-0007 gains 3 pages. All writing and sites sits at position 3, after About, and Services and Contact sit at 8 and 9, after Research. The folders below them move down by one to three places. The [Information architecture](../about-this-build/information-architecture.md) page has the full order.

## Related pages

- [ADR-0007](./0007-phase-2-information-architecture.md): the folder layout this decision builds on.
- [Style guide](../about-this-build/style-guide.md): where the link rule is written down.
- [Build log, 6 Dec 2026](../build-log/2026-12-06-phase-2-close.md): the session that made this change.
