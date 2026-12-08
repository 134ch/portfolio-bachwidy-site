---
title: "9 Dec 2026: The full roadmap moves into the repository"
sidebar_label: "9 Dec 2026: Roadmap in the repo"
sidebar_position: 0.3
---

## Goal

Put the whole build plan in the repository, so a reader or another agent can see every phase without documents outside GitHub.

## What was done

1. Moved the build plan, first written on 27 Nov 2026 outside the repository, into a new [Roadmap and toolchain](../about-this-build/roadmap.md) page: Phases 0 to 7 with their done-when checks, the 9 stages of building docs, the daily loop, the toolchain by tier, the skills ledger and the open decisions.
2. Updated every status to 9 Dec 2026 from the build log, and noted where the build differed from the plan, with the decision record that explains it.
3. Changed the [documentation plan](../about-this-build/docs-plan.md) to point to the roadmap. Day-to-day status (blockers, decisions waiting for Bach) stays in a handover note outside the repository, because it can name clients.
4. Linked the roadmap from [Start here](../intro.md), and added 4 tool names to the Vale vocabulary.

## Decisions

- The skills ledger in the repository records evidence, not claims. It says the work was built with Claude as a pair; Bach decides what to claim.

## Result

The page link check passed for 50 pages, the build wrote API data for 50 pages, and markdownlint and Vale passed with 0 errors. lychee runs on the pull request.

## Next

- Phase 4: the MCP server.

## Related pages

- [Phase 3 build log](./2026-12-06-phase-3-api.md): the session before this one.
- [Roadmap and toolchain](../about-this-build/roadmap.md): the page this session added.
