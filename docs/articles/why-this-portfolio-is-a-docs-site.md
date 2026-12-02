---
title: Why this portfolio is a documentation site
sidebar_position: 2
description: Why docs.bachwidy.site is built as a docs-as-code Docusaurus repository with decision records, build logs, and CI gates.
---

`docs.bachwidy.site` is built as a docs-as-code repository so hiring managers and clients can inspect how the documentation system works rather than reading claims on a static marketing page. Every decision, style rule, and automated check lives in the same public repository as the pages themselves.

## Showing the workflow instead of summarizing it

A typical portfolio site presents finished links without showing how drafts are structured, reviewed, or maintained. The [documentation plan](../about-this-build/docs-plan.md) sets a different goal for this site: keep plain Markdown in Git as the single source of truth, run on free tiers with a $0 budget, and document the build as it happens.

Moving the domain from `portfolio.bachwidy.site` to `docs.bachwidy.site` on 27 Nov 2026 reflected that structure, as recorded in [ADR-0003](../adr/0003-domain.md). Readers arriving at a `docs.` subdomain expect structured navigation, decision records, and build logs.

## Choosing Docusaurus for functional fit

Before picking a framework, Bach analyzed 1,003 technical writer job listings across 825 companies in the [job-listings research](../research/technical-writer-tools-2026.md). Only 286 of those 1,003 listings (28.5%) named any documentation tool, and static site generators appeared at sampling-noise levels.

As documented in [ADR-0001](../adr/0001-docusaurus.md), Docusaurus appeared in 7 listings and MkDocs in 8. Because no generator showed clear market demand, the selection relied on functional fit: Docusaurus 3.10.1 provides built-in versioning, blog support, and an OpenAPI plugin path while parsing `.md` files as plain CommonMark with GitHub-style alerts for portability.

## Enforcing quality with ADRs, build logs, and CI gates

Documentation teams rely on repeatable review gates rather than manual proofreading alone. Every structural choice on this site has an Architecture Decision Record (ADR), every work session has a build log entry, and every pull request to `main` runs 4 automated checks in GitHub Actions:

- **Build and types:** Docusaurus builds the site with `onBrokenLinks: 'throw'` and TypeScript checks types.
- **Markdown formatting:** `markdownlint-cli2` enforces consistent Markdown structure.
- **Prose rules:** Vale checks house rules (including banning em dashes and vague link text) alongside the Microsoft Writing Style Guide base.
- **External links:** `lychee` verifies that outbound URLs stay reachable.

Putting those rules in public configuration files makes the documentation standards testable by anyone who reads the repository. You can run the exact same checks locally by following [the local checks guide](../guides/run-docs-checks-locally.md).
