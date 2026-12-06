---
title: "30 Nov 2026: Research source of truth and listings explorer"
sidebar_label: "30 Nov 2026: Listings explorer"
sidebar_position: 3
---

## Goal

Turn the research page into the source of truth for the job listings data. The first page repeated the LinkedIn article, so a reader who clicked through learned nothing new. The section now holds every count, the method, the corrections and all 1,003 listings in a form a reader can search.

## What was done

1. Rebuilt the CSV with four new columns: `location`, `region`, `has_description` and `same_text_as`. The region comes from the location text, with the job board as a fallback when the location is empty.
2. Split the research into an overview and seven pages:
    - Tools ranking: all 32 docs tools that appear, the six that don't, categories, pairs and counts by year.
    - Regions: tools by region and how the region was assigned.
    - Microsoft Office: the Office counts and how they overlap with docs tools.
    - Required or nice to have: the 11 listings that state it, read from snippets.
    - API documentation roles: the API stack and the pay context.
    - Adjacent skills: skill words and the AI assistants named.
    - Method and sources: sources, counting rules, corrections, duplicates and limits.
3. Built the [listings explorer](pathname:///research/listings) as a React page. It searches company, title, location and source, and filters by region, year, docs tool, Microsoft Office, source and description. It sorts by row, company, year or number of tools. The tool counts update for the filtered rows.
4. Added Research and Listings explorer to the navbar, and the explorer to the footer.

## Decisions

- Interactive data pages are React pages in `src/pages`, and content pages stay Markdown. See [ADR-0006](../adr/0006-interactive-data-pages.md).
- The overview keeps its address, `/docs/research/technical-writer-tools-2026`, because the LinkedIn article links to it.
- Rows with the same text as an earlier row stay in the data and are marked. The counts don't drop them, and the method page shows how the ranking changes without them.

## Result

- `npm run build`, `npx tsc`, markdownlint and Vale pass locally.
- A browser test of the local build checked:
  - All 1,003 rows load.
  - The EU filter shows 119 rows, with XML first at 17.
  - `?id=57` shows one row.
  - A link from a research page opens the explorer on that row.
  - The page loads with no script errors.
- The explorer in the light theme:

![The listings explorer with the search box, six filters, the tool counts and the first rows of the table](./img/2026-11-30-listings-explorer.png)

- The explorer in the dark theme, filtered to the EU:

![The listings explorer in the dark theme showing 119 EU listings, with XML as the most named docs tool](./img/2026-11-30-listings-explorer-dark.png)

## Next

- Link the explorer from the LinkedIn article when it is published.

## Related pages

- [ADR-0006](../adr/0006-interactive-data-pages.md): why the explorer is a React page.
- [Method and sources](../research/method-and-sources.md): the counting rules this session wrote down.
- [Research page and shared brand](./2026-11-30-research-page.md): the first version of the research page.
