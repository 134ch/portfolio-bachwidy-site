---
title: "9 Dec 2026: Phase 7 starts with search, feedback and a changelog"
sidebar_label: "9 Dec 2026: Phase 7 start"
sidebar_position: 0.03
---

## Goal

Start Phase 7 of the [roadmap](../about-this-build/roadmap.md), launch and rhythm: give readers search, a way to send feedback, and a record of what changed, before the public launch.

## What was done

1. Added local search with `@easyops-cn/docusaurus-search-local` 0.55.3. The search index is built with the site, so search needs no third-party service, account or key. Algolia DocSearch was the other option in the toolchain; it needs an application and an approval, and its index lives on Algolia's servers.
2. Added a feedback link under every docs page by wrapping the theme's `DocItem/Footer` component. The link opens a GitHub issue form, `docs-feedback.yml`, with the page title and address already filled in.
3. Started a [changelog](../changelog.md) that lists reader-facing changes since the first deploy, each with its pull request.
4. Linked the changelog from the footer and from [Start here](../intro.md).

## Checks

| Check | Result |
| --- | --- |
| Search on a local build | See the pull request: query, results page and keyboard shortcut |
| Feedback link | Opens the issue form with the page filled in |
| Build, type check, page links | Pass |

## Cloudflare Web Analytics

Web Analytics was already on. The `bachwidy.site` zone has Web Analytics with automatic setup, and Cloudflare adds its beacon to every proxied hostname in the zone, including `docs.bachwidy.site`. A check in the dashboard on 9 Dec 2026 showed page views from both hosts in the last 24 hours, with paths such as `/docs/about-this-build/roadmap/`. No code change or new setting was needed.

The beacon sets no cookies. Readers can see which data it collects in [Cloudflare's Web Analytics documentation](https://developers.cloudflare.com/web-analytics/).

## Still open in Phase 7

- **Public launch.** A launch post in Bach's own words, on LinkedIn.
- **Daily rhythm.** 14 daily build log entries in a row. The count starts with the first day Bach logs one himself.
