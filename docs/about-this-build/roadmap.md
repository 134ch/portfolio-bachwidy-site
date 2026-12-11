---
title: Roadmap and toolchain
sidebar_position: 2
description: The full build plan for docs.bachwidy.site, Phases 0 to 7 with their done-when checks and status, the toolchain by tier, and the skills ledger.
---

This site is built in 8 phases, from an empty repository to a site with an API, an MCP server, Jira and Confluence work, a DITA sample and a daily update habit. Phases 0 to 3, Phase 5 and Phase 6 are done. Phase 4, the MCP server, is live and waiting for its last checks, and Phase 7 is in progress.

Status as of 9 Dec 2026. The plan was first written on 27 Nov 2026 and moved into this repository so anyone, person or agent, can see the whole plan without outside documents.

## Phases and status

A phase is done only when its **Done when** check is true. Each phase ends with a build log entry and a check of the [documentation plan](./docs-plan.md).

```mermaid
flowchart TB
    subgraph first ["Phases 0 to 3"]
        direction LR
        p0["0 Foundations"]:::done --> p1["1 Quality gate"]:::done --> p2["2 Content MVP"]:::done --> p3["3 API"]:::done
    end
    subgraph second ["Phases 4 to 7"]
        direction LR
        p4["4 MCP"]:::now --> p5["5 Jira and Confluence"]:::done --> p6["6 DITA"]:::done --> p7["7 Launch and rhythm"]:::now
    end
    first --> second
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
    classDef now fill:#dbeafe,stroke:#0969da,color:#0c2d6b
    classDef todo fill:#f3f4f6,stroke:#9ca3af,color:#374151
```

Green phases are done, blue is in progress, grey has not started.

| Phase | Goal | Done when | Status on 9 Dec 2026 |
| --- | --- | --- | --- |
| 0 Foundations | Repository, docs plan, style guide, first deploy | The empty Docusaurus site is live from `main`; ADR-0001 and the first build log entry are merged | Done 27 Nov 2026. The first deploy took 4 builds ([build log](../build-log/2026-11-27-phase-0-foundations.md)) |
| 1 Quality gate | Checks that fail a bad pull request | A pull request with a broken link or a banned phrase fails CI and passes after the fix; both runs are recorded | Done 30 Nov 2026 with branch protection ([build log](../build-log/2026-11-30-phase-1-branch-protection.md)). The first CI run caught a real dead link, and a banned phrase failed CI on 9 Dec 2026 ([build log](../build-log/2026-12-09-phase-1-banned-phrase.md)) |
| 2 Content MVP | First real content in a Diátaxis structure | 3 pages are live and pass CI; each template is documented with an example | Done 6 Dec 2026 ([build log](../build-log/2026-12-06-phase-2-close.md)) |
| 3 API | Read-only `/api/v1/` with reference docs | The spec lints clean; the collection passes against the live API; a cold reader can finish the quickstart without help | Done 11 Dec 2026, when Bach followed the [quickstart](../api/quickstart.md) to the end without help ([build log](../build-log/2026-12-11-phase-3-quickstart-bach-run.md)). Bach owns the site, so an outside reader is still worth a run |
| 4 MCP | Read-only `/mcp` server with docs | MCP Inspector lists and calls every tool; each doc step was followed and checked | Built 9 Dec 2026 ([build log](../build-log/2026-12-09-phase-4-mcp.md)). Merged and live the same day. MCP Inspector listed and called all 4 tools against a local Worker; production answered every tool from a browser. Open: MCP Inspector against production, and a person following the Claude and Cursor steps |
| 5 Jira and Confluence | Real use of both, with an honest decision on syncing | The ADR on the Confluence pattern is merged; evidence (screenshots, exported pages) is saved; no skill is claimed beyond what was done | Started 9 Dec 2026: Jira Free added to the Atlassian site, with a Kanban project whose 8 Epics are these phases. A Confluence space for the build's working notes was set up the same day, with a Jira issues list, a page tree and one template. Bach connected the repository to Jira with the GitHub for Atlassian app the same day, and his first smart commit moved DOCS-14 ([build log](../build-log/2026-12-09-phase-5-smart-commit.md)). Done 9 Dec 2026: md2conf mirrored 3 pages to Confluence ([test report](./md2conf-test.md)) and [ADR-0012](../adr/0012-confluence-pattern.md) sets the pattern: Git is the source, chosen pages are mirrored on demand, working notes are written in Confluence ([build log](../build-log/2026-12-09-phase-5-md2conf.md)) |
| 6 Structured authoring | Learn DITA by building a small set | DITA-OT builds the output from a clean checkout; the comparison article is published | Done 9 Dec 2026: 7 topics and one map build to HTML5 and PDF in CI on every pull request ([DITA sample](./dita-sample.md), [ADR-0011](../adr/0011-dita-sample-with-dita-ot.md)); the [comparison article](../articles/dita-vs-markdown.md) is published as a Claude draft for Bach to rewrite |
| 7 Launch and rhythm | Public launch and the daily habit | 14 consecutive daily log entries exist | Started 9 Dec 2026: local search, a feedback link on every page and a [changelog](../changelog.md) are live ([build log](../build-log/2026-12-09-phase-7-launch.md)). Cloudflare Web Analytics was already counting the site through the zone's automatic setup. Open: the public launch post and 14 daily log entries in a row |

The rebuild of the EULER help-center sample at `/euler` comes after Phase 2 and is not scheduled yet.

## What each phase delivers

| Phase | Tools used or learned | Documented output |
| --- | --- | --- |
| 0 | Git, GitHub, VS Code, Docusaurus, Cloudflare | README, CONTRIBUTING, docs plan, content inventory, style guide v0, ADR-0001, build log entry 1 |
| 1 | Vale with a Microsoft or Google base plus Bach's rules, markdownlint, lychee, GitHub Actions | A page on how the docs are checked, a rule changelog, a pull request template |
| 2 | Docusaurus, Mermaid, cspell | Page templates (case study, article, how-to), an information architecture note, 3 live pages |
| 3 | OpenAPI 3.1, Spectral or Redocly CLI, Postman or Bruno, Cloudflare Worker | OpenAPI file, quickstart, endpoint reference, error guide, Postman or Bruno collection |
| 4 | MCP Inspector, Cloudflare Worker | Setup guide, tool reference, an explanation of what MCP is and why |
| 5 | Jira (Epics are phases, smart commits), Confluence (a hand-authored space), md2conf | Jira board, Confluence space, md2conf test report, ADR on the Confluence pattern |
| 6 | DITA, DITA-OT, the Oxygen trial or a free editor | 5 to 8 DITA topics, one map, HTML5 and PDF output, an article comparing DITA with Markdown |
| 7 | Cloudflare Web Analytics, search, changelog | Launch note, changelog, feedback link, daily log |

Where the build differed from this table, a decision record says why. Phase 3 used Redocly CLI and Bruno, and wrote the reference in Markdown instead of the Docusaurus OpenAPI plugin ([ADR-0009](../adr/0009-read-only-api.md)). Phase 1 ran the "how the docs are checked" content in CONTRIBUTING and a [how-to guide](../guides/run-docs-checks-locally.md) instead of a separate page.

## How a technical writer builds docs from scratch

The phases follow the 9 stages a technical writer goes through for any doc set, big or small.

| # | Stage | What the writer does | Tools | In this build |
| --- | --- | --- | --- | --- |
| 1 | Plan | Defines audience, goal, scope and success measure; lists existing content | Docs plan, content inventory, Jira | Phase 0: docs plan and inventory |
| 2 | Research | Learns the product by using it; interviews experts; reads specs and code | The product, curl, Postman or Bruno, Git history | Phases 3 and 4: the site's own API and MCP server |
| 3 | Structure | Picks content types, navigation, naming and templates | Diátaxis, DITA topic types, Docusaurus sidebars | Phase 0, expanded in Phase 2 |
| 4 | Draft | Writes in the source format | VS Code, Markdown, OpenAPI YAML, DITA XML | Every phase |
| 5 | Illustrate | Adds diagrams, screenshots, recordings, code samples | Mermaid, draw.io or Excalidraw, screenshot tools | Phase 2 onward |
| 6 | Review | Gets technical and peer review | GitHub pull requests, Confluence comments, Jira | A pull request for every change, with a self-review checklist |
| 7 | Check | Enforces style, terms, links, spelling, accessibility | Vale, markdownlint, lychee, cspell, Lighthouse | Phase 1: the CI gate |
| 8 | Publish | Builds, deploys and versions the docs | Docusaurus, GitHub Actions, Cloudflare; DITA-OT for DITA | Phases 0 and 6 |
| 9 | Maintain | Reads feedback and analytics; updates with each product change | Cloudflare Web Analytics, GitHub issues, changelog | Phase 7: the daily loop |

## Daily loop

From Phase 7, the site changes in one small step a day:

1. Pick one task from the Jira board or the backlog.
2. Write the change in a branch.
3. Run the checks locally ([how](../guides/run-docs-checks-locally.md)).
4. Open a pull request and read it as a reviewer would.
5. Merge; the site deploys.
6. Add a build log entry: what, why, tools, result.

## Toolchain

Tiers say when a tool is needed: **Core** by Phase 1, **Next** in Phases 2 to 5, **Later** in Phases 6 and 7. **Concept** tools are paid suites worth understanding but not buying.

| Category | Tool | Role | Tier | Cost |
| --- | --- | --- | --- | --- |
| Source control | Git, GitHub | Version history, pull request review, branches | Core | Free |
| Editor | VS Code with markdownlint, Vale and Prettier extensions | Writing and checking in one place | Core | Free |
| Format | Markdown (CommonMark, GitHub alerts) | Source format for all pages | Core | Free |
| Method | Diátaxis | Four content types: tutorial, how-to, reference, explanation | Core | Free |
| Style guide | Microsoft Writing Style Guide, Google developer documentation style guide, Bach's voice rules | The written standard that Vale enforces | Core | Free |
| Site | Docusaurus | Builds the site | Core | Free |
| Hosting and CI | Cloudflare, GitHub Actions | Deploys on merge and runs the checks | Core | Free tier |
| Decisions | Architecture decision records | One short file per decision | Core | Free |
| Prose linter | Vale | Checks style and terms against YAML rules | Core | Free |
| Markdown linter | markdownlint | Consistent headings, lists and line rules | Core | Free |
| Link checker | lychee | Finds broken links in Markdown and HTML | Core | Free |
| Spell check | cspell | Catches typos and unknown terms | Next | Free |
| Accessibility and speed | Lighthouse | Scores the built site | Next | Free |
| API spec | OpenAPI 3.1 in YAML | Machine-readable description of `/api/v1/` | Next | Free |
| API spec linting | Spectral or Redocly CLI | Lints the spec | Next | Free |
| API testing | Postman or Bruno | Sends requests, saves collections, tests the API | Next | Free tier |
| MCP testing | MCP Inspector | Calls the MCP server's tools by hand | Next | Free |
| Diagrams | Mermaid, draw.io, Excalidraw | Diagrams as code or as drawings | Next | Free |
| Screenshots and recording | Flameshot or ShareX, OBS Studio, ScreenToGif | Annotated screenshots and short recordings | Next | Free |
| Tracking | Jira | Backlog, board, roadmap | Next | Free tier |
| Knowledge base | Confluence | Hand-authored space with templates, macros and page trees | Next | Free tier |
| Sync | md2conf | One-way Markdown to Confluence mirror | Later | Free |
| Structured authoring | DITA, DITA-OT | Topic-based XML published to HTML5 and PDF. DITA-OT 4.4.2 was released on 14 Nov 2026 and needs Java 17 or later | Later | Free |
| DITA editor | Oxygen XML Editor or Author | Visual DITA editing with validation; 30-day trial | Later | Paid |
| Translation | Docusaurus i18n, Crowdin | Localized copies of the docs | Later | Free tier |
| Search | Docusaurus local search, Algolia DocSearch | Site search | Later | Free tier |
| Analytics | Cloudflare Web Analytics | Which pages are read | Later | Free |
| Help authoring suites | MadCap Flare, FrameMaker, RoboHelp, Paligo | Enterprise authoring and publishing | Concept | Paid |

Costs and free tiers were noted on 27 Nov 2026, mostly from general knowledge. Confirm a tool's current price before relying on it.

## Skills ledger

A tool counts as a skill only when its evidence exists, and it is not claimed in applications, profiles or this portfolio before then. This ledger records the evidence, not the claim; Bach decides what to claim. The work so far was built with Claude as a pair, and the build log says who did what.

| Tool | Evidence that counts | Evidence on 9 Dec 2026 |
| --- | --- | --- |
| Docusaurus | The live site built from the repository | Live since 27 Nov 2026 |
| Vale | Config and rules in the repository, a failing and a passing CI run | Config and house rules in the repository ([ADR-0004](../adr/0004-vale-microsoft-base.md)); runs on every pull request. A recorded banned-phrase failure and its fix: [build log](../build-log/2026-12-09-phase-1-banned-phrase.md) (9 Dec 2026) |
| lychee, markdownlint | The CI workflow and a recorded failure that was fixed | Both run on every pull request. lychee's first run caught a dead link, fixed and recorded |
| cspell | The same as above | Not set up |
| OpenAPI and Swagger tools | Spec in the repository, a clean lint run, a reference page | `api/openapi.yaml` lints clean with Redocly CLI on every pull request; the [reference](../api/reference.md) is hand-written |
| Postman or Bruno | A collection in the repository and a passing run against the live API | Bruno collection in `api/bruno/`; passed 11 of 11 requests against production on 6 Dec 2026; 14 requests, including 3 for MCP, pass against a local Worker on 9 Dec 2026 |
| MCP Inspector | Every tool listed and called | MCP Inspector 2.18.0 listed and called all 4 tools on 9 Dec 2026, from the command line in both protocol eras and in the web interface ([screenshots](../mcp/connect.md#mcp-inspector)) |
| Jira | Board and Epics screenshot, a smart-commit transition in the commit history | Kanban project with 8 Epics and 9 tasks created 9 Dec 2026. Repository connected with GitHub for Atlassian on 9 Dec 2026. Bach's first smart commit the same day added a comment to DOCS-14 and moved it to In Progress ([build log](../build-log/2026-12-09-phase-5-smart-commit.md)). No board screenshot yet (never used before this build) |
| Confluence | A hand-authored space, exported or screenshot pages, the Phase 5 ADR | A space set up by Claude through the REST API on 9 Dec 2026, and the first page written by Bach in the editor the same day, from a space template ([screenshot](../build-log/2026-12-09-phase-4-mcp.md#first-confluence-page)). The Phase 5 ADR, [ADR-0012](../adr/0012-confluence-pattern.md), merged 9 Dec 2026, and 3 mirrored pages are screenshot in the [md2conf test report](./md2conf-test.md). No export yet (never used before this build) |
| md2conf | A test report: what converted, what broke | [Test report](./md2conf-test.md), 9 Dec 2026: 3 pages mirrored by Claude with md2conf 0.6.6, one link problem found and fixed with a script, repeat runs and manual edits tested |
| DITA and DITA-OT | Topic set, map, and output built from a clean checkout | 7 topics, a map with keys, content references and a relationship table; HTML5 and PDF built by the DITA build CI job from a clean checkout (9 Dec 2026). Written by Claude; Bach has not authored a DITA topic yet |

## Open decisions

| Decision | When | Status |
| --- | --- | --- |
| Hosting | Phase 0 | Decided 27 Nov 2026: Workers static assets ([ADR-0002](../adr/0002-hosting.md)) |
| Vale base style | Phase 1 | Decided: Microsoft ([ADR-0004](../adr/0004-vale-microsoft-base.md)) |
| Confluence pattern: mirror from GitHub, Confluence as source, or a separate learning space | Phase 5, after the md2conf test | Decided 9 Dec 2026: Git is the source, chosen pages are mirrored on demand ([ADR-0012](../adr/0012-confluence-pattern.md)) |
| When to start the 30-day Oxygen trial | When Phase 6 begins | Closed 9 Dec 2026: not needed for the sample ([ADR-0011](../adr/0011-dita-sample-with-dita-ot.md)) |

## Sources

Pages opened on 27 Nov 2026 when the plan was written:

- [Vale](https://vale.sh/): what it is, its licence, formats, styles and CI use.
- [DITA-OT release notes](https://www.dita-ot.org/dev/release-notes/): the current version and its Java requirement.
- [Diátaxis](https://diataxis.fr/): the 4 kinds of documentation.
- [lychee](https://github.com/lycheeverse/lychee): what it checks, file types, GitHub Action, licence.

## Related pages

- [Documentation plan](./docs-plan.md): goals, audience and the status of each section.
- [Content inventory](./content-inventory.md): what content exists and what is planned per phase.
- [Build log](../build-log/index.md): what happened in each session.
