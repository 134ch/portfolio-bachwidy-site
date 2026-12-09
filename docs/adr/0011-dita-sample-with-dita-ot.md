---
title: "ADR-0011: Build the DITA sample with DITA-OT in CI and commit the output"
sidebar_label: "ADR-0011: DITA sample"
sidebar_position: 12
---

**Status:** Accepted. **Date:** 9 Dec 2026. **Decided by:** Claude, during Phase 6, for Bach to review.

## Context

Phase 6 of the [roadmap](../about-this-build/roadmap.md) is done when DITA-OT builds the output from a clean checkout and an article comparing DITA with Markdown is published. The set is meant for learning, so it should use the core of DITA (topic types, a map, keys, content references) and stay small.

The site is deployed by Cloudflare Workers Builds, which runs `npm run build` and has no Java. DITA-OT 4.4.2 needs Java 17 or later.

## Options considered

| Option | For | Against |
| --- | --- | --- |
| Build DITA in the Cloudflare build | Output always matches the source | No Java there; would need a custom build image |
| Build in CI and commit the output to `static/dita/` | Works with the current deploy; CI still proves a clean build | Output and source can drift if someone skips the script |
| Build in CI and upload the output as an artifact only | Nothing generated in Git | Readers of the live site can't see the output |
| Oxygen XML Editor trial | Visual editing and validation | Paid after 30 days; the done-when check in the roadmap needs DITA-OT anyway |

## Decision

- The source lives in `dita/`: one map and 7 topic files (3 tasks, 2 concepts, 2 references, plus one resource-only file for reused content).
- The subject is this site's API, the same content as the Markdown API pages, so the [comparison article](../articles/dita-vs-markdown.md) compares formats on one subject.
- `scripts/build-dita.sh` pins DITA-OT 4.4.2, builds HTML5 and PDF in strict processing mode and writes them to `static/dita/`.
- A **DITA build** CI job runs the script on every pull request. The output is committed so the live site serves it at `/dita/`.
- The Oxygen trial is not started. A text editor and DITA-OT's strict mode were enough for 7 topics.

## Consequences

- A change to `dita/` needs `./scripts/build-dita.sh` and a commit of `static/dita/`. The CI job proves the source builds; it does not compare the committed output with a fresh build.
- The **DITA build** job adds about a minute to CI and downloads about 54 MB per run. If that becomes slow, the download can be cached.
- The "When to start the 30-day Oxygen trial" question in the roadmap is closed: not needed for this set.
