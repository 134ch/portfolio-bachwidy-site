---
title: "3 Dec 2026: Phase 2 Content MVP, information architecture, and templates"
sidebar_label: "3 Dec 2026: Phase 2 Content MVP"
sidebar_position: 1
---

## Goal

Ship the Phase 2 Content MVP: define the Diátaxis folder layout and reusable page templates, keep the `Bach Widy Portfolio` site title on `docs.bachwidy.site`, and publish the first reader-facing pages (About, Case studies, How-to guides, and Articles) passing all 4 checks.

## What was done

1. Created [ADR-0007](../adr/0007-phase-2-information-architecture.md) recording the decision to keep `blog: false` and organize Phase 2 content types as folders under `docs/` while keeping the `Bach Widy Portfolio` site title.
2. Documented the folder structure and content-type boundaries in [Information architecture](../about-this-build/information-architecture.md) and added 3 reusable templates under `docs/about-this-build/templates/` (case study, how-to guide, and article).
3. Published 4 reader-facing sections with verified source data:
   - [About](../about.md): engineering background, web writing work, and documentation workflow.
   - [Benchmarking three Markdown converters for LLM doc ingestion](../case-studies/markdown-converters-benchmark.md): case study of the 25 Nov 2026 converter test across 12 fixture pages and 36 questions.
   - [Run the documentation checks locally](../guides/run-docs-checks-locally.md): step-by-step guide covering Docusaurus build, TypeScript, markdownlint, Vale, and lychee.
   - [Articles](../articles/index.md) and [Why this portfolio is a documentation site](../articles/why-this-portfolio-is-a-docs-site.md): reference index of published articles plus an explanation of the repository architecture.
4. Updated `docusaurus.config.ts` navigation and footer links, [Start here](../intro.md), [Documentation plan](../about-this-build/docs-plan.md), and [Content inventory](../about-this-build/content-inventory.md).
5. Installed Node.js `v22.23.5`, Vale `3.28.1`, and lychee `0.24.2` locally in WSL, ran all 4 CI checks, added `Madalex`, `Firecrawl`, `Jina`, `Brevo`, and `Deionizing` to the Portfolio Vale vocabulary, and added HTTP `999` to `lychee.toml` so LinkedIn profile checks pass.

## Decisions

- Keep all written content under `docs/` with `_category_.json` ordering instead of enabling the Docusaurus `blog` plugin ([ADR-0007](../adr/0007-phase-2-information-architecture.md)).
- Keep `Bach Widy Portfolio` as the site and navbar title on `docs.bachwidy.site`.
- Accept HTTP `999` in `lychee.toml` alongside `403` and `429` because LinkedIn profile URLs return `999` to automated link checkers.

## Result

- Docusaurus production build (`npm run build`) and `npx tsc` passed.
- `npx markdownlint-cli2` passed with 0 issues.
- Vale passed with 0 errors after updating the Portfolio vocabulary.
- `lychee` passed across all scanned files after accepting HTTP `999`.

## Next

Open the Phase 2 pull request from `phase-2-content-mvp` to `main`, confirm all 4 GitHub Actions checks and the Cloudflare preview build pass, and add case studies for the remaining "To confirm" projects plus Services and Contact pages as source material is confirmed.
