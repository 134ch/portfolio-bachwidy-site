---
title: Documentation plan
sidebar_position: 1
---

This plan says who the site is for, what it covers and how it is organised. It is the first document a technical writer produces for a doc set, and it is revised when the goals change.

## Purpose

The site shows how a technical writer creates documentation from scratch, using its own build as the subject. It also holds case studies, articles, services and contact details for Bachtiar Widyantoro.

## Audience

| Reader | What they need | Where they land |
| --- | --- | --- |
| Hiring managers and recruiters for remote direct-hire roles | Quick proof of writing samples, process and tools | Case studies, build log |
| B2B clients | Services, past results, how to start | Services, case studies |
| Developers and AI agents | A documented read-only API and MCP server | API and MCP sections (Phases 3 and 4) |
| The author | A record of what was built and why | Build log, decision records |

## Goals

- Keep one source of truth: Markdown files in Git.
- Document every step of the build, as it happens.
- Use each tool for real before claiming it as a skill.
- Serve the same content to the site, the API and the MCP server.

## Out of scope for now

- The Euler help-center rebuild at `/euler`. It starts after Phase 2.
- Paid tools. Every piece runs on free tiers.
- Two-way sync between Git and Confluence.

## Content types

The site follows the Diátaxis split of four documentation types, plus three types specific to this project.

| Type | Purpose | Example |
| --- | --- | --- |
| Tutorial | Teach by doing | API quickstart |
| How-to guide | Reach one goal | Connect an MCP client |
| Reference | Look up facts | Endpoint reference |
| Explanation | Give context and reasons | What MCP is and why it exists |
| Case study | Show a result with evidence | Markdown converter test |
| Decision record | Record one decision | Why Docusaurus |
| Build log entry | Record one work session | Phase 0 foundations |

## Planned structure

The Phase 2 layout keeps all pages under `docs/` using Diátaxis and project-specific folders ([ADR-0007](../adr/0007-phase-2-information-architecture.md), [Information architecture](./information-architecture.md)).

| Section | Status as of 6 Dec 2026 | Phase |
| --- | --- | --- |
| Start here (`intro.md`) | Live | Phase 0 (updated Phase 2) |
| About (`about.md`) | Live | Phase 2 |
| All writing and sites (`writing-and-sites.md`) | Live | Phase 2 |
| Services and Contact (`services.md`, `contact.md`) | Live | Phase 2 |
| Case studies (`case-studies/`) | First case study live | Phase 2 |
| How-to guides (`guides/`) | First guide live | Phase 2 |
| Articles (`articles/`) | Index and first article live | Phase 2 |
| Research (`research/` and `/research/listings`) | Live (30 Nov 2026) | Between Phases 1 and 2 |
| About this build (`about-this-build/`, including IA and templates) | Live | Phase 0 (expanded Phase 2) |
| Decision records and build log (`adr/`, `build-log/`) | Live | Phase 0 onward |
| API (`api/` and `/api/v1`) | Live | Phase 3 |
| MCP (`mcp/` and `/mcp`) | Live | Phase 4 |
| Jira and Confluence, DITA sample, launch and daily loop | Planned | Phases 5 to 7 ([roadmap](./roadmap.md)) |

## Constraints

- Budget is $0.
- Content is plain Markdown. Pages avoid MDX components so they stay portable.
- The repository is public. Git history is permanent, so nothing private goes into a commit.

## How the plan is kept current

- Each phase ends with a check of this plan.
- A change to goals, audience or structure gets a decision record.
- The [roadmap](./roadmap.md) holds the full phase plan, the toolchain and the skills ledger, and is updated when a phase closes.
- Day-to-day status between work sessions (blockers, decisions waiting for Bach) lives in a handover note outside this repository, because it can mention clients and other private details.

## Open questions

As of 6 Dec 2026, Phase 2 is closed and the Phase 3 API is live at [`/api/v1`](../api/index.md). In Phase 2, every planned Content MVP page went live, and every page was linked to related pages ([ADR-0008](../adr/0008-writing-index-and-page-links.md)). The open items are:

- Success measures beyond the phase checks. Bach sets these.
- Which backlog case studies in the [content inventory](./content-inventory.md) to write next. Each needs source material or a go-ahead from Bach.
- Phase 5: Jira and Confluence. The Phase 4 MCP server went live on 9 Dec 2026 ([ADR-0010](../adr/0010-read-only-mcp-server.md)).
