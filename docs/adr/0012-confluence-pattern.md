---
title: "ADR-0012: Keep Git as the source and mirror chosen pages to Confluence on demand"
sidebar_label: "ADR-0012: Confluence pattern"
sidebar_position: 13
---

**Status:** Accepted. **Date:** 9 Dec 2026. **Decided by:** Claude, after the md2conf test in Phase 5, for Bach to review. **Jira:** DOCS-17.

## Context

The [roadmap](../about-this-build/roadmap.md) left one Phase 5 decision open: how this site and Confluence relate. The 3 options on the list were mirroring from GitHub, making Confluence the source, or keeping Confluence as a separate space for learning and working notes.

Two things were already true on 9 Dec 2026:

- The public docs live in Git. CI checks every page with Vale, markdownlint and lychee, the API and MCP server read the same Markdown, and every change goes through a pull request.
- A Confluence space, `DOCS`, holds the build's working notes: the Phase 5 plan, a decision page, meeting notes and a template. Bach wrote his first page there by hand.

The [md2conf test](../about-this-build/md2conf-test.md) then showed that md2conf mirrors pages well once links are rewritten, that a repeat run changes nothing, and that a manual edit in Confluence is overwritten at the next sync.

## Options considered

| Option | For | Against |
| --- | --- | --- |
| Confluence as the source for the docs | Familiar to many teams; edit in the browser | Loses the CI checks, the pull request history, the API and the MCP server, which all read Git |
| Mirror every page from Git on every merge, in CI | Confluence always matches the site | Stores an Atlassian token as a repository secret; about 20 seconds per page per run; a Free space with no readers gains little |
| Git as the source; mirror chosen pages on demand; hand-author working notes in Confluence | Keeps one source for the docs; shows both docs-as-code publishing and real Confluence authoring; no secret in CI | The mirror can fall behind the site until someone runs it |
| Confluence only as a separate learning space, no mirror | Simplest | Leaves the md2conf skill untested in practice |

## Decision

- **Git is the only source for the published docs.** No docs page is written or edited in Confluence.
- **Confluence holds the build's working notes**, authored there by hand: plans, decision pages before they become ADRs, meeting notes and templates. These pages have no copy in Git.
- **Chosen pages are mirrored to Confluence with md2conf on demand**, under the "md2conf test" parent page, using `scripts/prepare-confluence-mirror.mjs` and the commands in the [test report](../about-this-build/md2conf-test.md#commands). Each mirrored page carries a banner that says to edit the source in Git.
- **No CI job runs md2conf for now.** The Atlassian token stays out of GitHub.

## Consequences

- The mirrored pages can be older than the site. The banner and the "Updated" date in Confluence show this; rerun the commands after changing a mirrored page.
- An edit made to a mirrored page in Confluence is lost at the next sync. Comments or questions on those pages should go to the GitHub feedback link or a Jira issue instead.
- Renaming a mirrored page's title in Git leaves the old Confluence page behind; delete it by hand after the next sync.
- If a team or a reader ever needs Confluence to match the site at all times, a new ADR can add a CI job that runs md2conf on merges to `main`, with the token as a repository secret.
- This record closes the open decision on the Confluence pattern in the roadmap.
