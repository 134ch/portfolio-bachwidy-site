---
title: "30 Nov 2026: Research page and shared brand"
sidebar_label: "30 Nov 2026: Research page"
sidebar_position: 4
---

## Goal

Publish the job listings research as a page on this site, so the LinkedIn article about it can link to the data. Replace the default Docusaurus look with the shared brand from [ADR-0005](../adr/0005-shared-brand.md).

## What was done

1. Recounted the docs tools in the 1,003 listings and read every ambiguous match. The recount changed three counts:
    - Markdown: 90 to 67. The first count also matched "MD", and all 26 of those matches were the US state Maryland.
    - Salesforce: 7 to 4. Three listings named Salesforce only in a customer list.
    - HTML: 61 to 59. Two matches were web addresses ending in `.html`.
2. Counted Microsoft Office on its own, as a tool that is not a docs tool. Each ambiguous "Word", "Excel" and "Outlook" match was read by hand, and 30 random Word matches were checked in full context.
3. Exported the listings to `static/data/technical-writer-job-listings-2021-2026.csv`. The file holds company, job title, source, link, year and the tools named. It leaves out the text of the job descriptions, which belongs to each company.
4. Drew the two charts in the shared palette and saved them next to the page in `docs/research/img/`. The same files are used in the LinkedIn article.
5. Wrote the [research page](../research/technical-writer-tools-2026.md) as a reference page.
6. Applied the palette and fonts in `src/css/custom.css` and `docusaurus.config.ts`, and replaced the logo and favicon with the BW mark.

## Decisions

- The research page states the data and the method only. Advice on what to learn stays in the LinkedIn article, so the page keeps one content type.
- Microsoft Office is reported in its own section and not ranked with the docs tools.
- The brand decision is [ADR-0005](../adr/0005-shared-brand.md).

## Result

- `npm run build`, `npx tsc`, markdownlint and Vale pass locally. Vale needed 11 product names added to the vocabulary, such as Snagit and Glassdoor.
- The CSV is served at `/data/technical-writer-job-listings-2021-2026.csv` and returns `200 OK` from a local build.
- The first CI run failed the link check. lychee could not resolve the root-relative image paths on the research page (`/img/research/...`). The two images moved next to the page and use relative paths (`./img/...`), which lychee checks as local files.
- The research page in the new palette, light mode:

![The research page in the light theme, with the BW mark, the page title and the At a glance table](/img/build-log/2026-11-30-research-page.png)

## Next

- Link the research page from the LinkedIn article and publish the article.
- Turn on branch protection for `main`, the last open item of Phase 1.
