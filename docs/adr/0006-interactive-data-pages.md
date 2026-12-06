---
title: "ADR-0006: Build interactive data pages as React pages"
sidebar_label: "ADR-0006: Interactive data pages"
sidebar_position: 7
---

**Status:** Accepted. **Date:** 30 Nov 2026. **Decided by:** Bach.

## Context

The research section holds 1,003 job listings. A reader who wants to check a claim, such as "XML is the most named docs tool in the EU", needs to search, filter and sort the listings. A Markdown table of 1,003 rows can't do that, and [ADR-0001](./0001-docusaurus.md) keeps content pages in plain Markdown with no MDX components.

## Options considered

| Option | For | Against |
| --- | --- | --- |
| A long Markdown table | Stays in plain Markdown | No search or filters; a page of 1,003 rows is hard to read |
| MDX components inside the research pages | Filters sit next to the text | Breaks the plain Markdown rule for content pages |
| A separate React page in `src/pages` that reads the CSV | Full search and filters; content pages stay Markdown; the CSV stays the one data file | One page of TypeScript to maintain |
| An embedded spreadsheet or a third-party table tool | No code | Data leaves the site; depends on another service |

## Decision

Build interactive data pages as React pages in `src/pages`. Each page reads a data file from `static/data/` at run time. Content pages stay plain Markdown and link to the interactive page.

The first page is the [listings explorer](pathname:///research/listings). It reads `static/data/technical-writer-job-listings-2021-2026.csv`.

## Consequences

- The CSV is the source of truth. The research pages, the explorer and the downloadable file all use the same rows.
- Filters are kept in the address, such as `/research/listings?region=EU`, so a research page can link to a filtered view.
- Markdown pages link to the explorer with `pathname:///`, because the explorer isn't a docs page. These links open in a new tab.
- `npx tsc` in CI type-checks the page. Vale and markdownlint don't check it, so its interface text is reviewed by hand.

## Related pages

- [Docs tools in 1,003 job listings](../research/technical-writer-tools-2026.md): the research that the explorer serves.
- [Research source of truth and listings explorer](../build-log/2026-11-30-research-source-of-truth.md): the build log entry for this decision.
