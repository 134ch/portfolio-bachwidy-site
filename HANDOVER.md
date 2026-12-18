# Handover

The state of the docs.bachwidy.site build at the end of the last work session. The [roadmap](docs/about-this-build/roadmap.md) has the full plan and the [build log](docs/build-log/index.md) has the detail of each session. A detailed handover in Indonesian goes to Bach by email.

## 18 Dec 2026 (account-wide handover snapshot)

No build session since 15 Dec. This section collects the state from the Tecnical Writer handover (Claude Doc, updated 15 Dec) and the account-wide handover.

### State

- Phases 0 to 3 are done. The API is live at `/api/v1`, the MCP server at `/mcp`, the brand book at `/brandbook`. The API smoke test runs daily at 08:17 WIB.
- [#32](https://github.com/134ch/portfolio-bachwidy-site/pull/32) merged 15 Dec: Bach's World of Technical Writing contributor role (since 8 December 2026) on About and in All writing and sites.
- The second World of Technical Writing article went live on 15 Dec: [How to Build a Technical Writing Portfolio With AI](https://tech-writing.hashnode.dev/how-to-build-a-technical-writing-portfolio-with-ai).
- [#31](https://github.com/134ch/portfolio-bachwidy-site/pull/31) is still open.

### Next steps

1. Add the second World of Technical Writing article to All writing and sites.
2. Fill the voice checker data: export LinkedIn posts to `data/linkedin-posts.csv`, then run `npm run build:voice-evidence`.
3. Phase 4: MCP Inspector against production (DOCS-12) and a person following the Claude or Cursor steps (DOCS-13).
4. Update the skills ledger: Claude built the OpenAPI, Redocly and Bruno parts, and Bach decides how to claim them.

### Waiting on Bach

1. The Cloudflare rule that returns `403` to Python's `urllib` (see 11 Dec).
2. List, label as spec, or hide `proposal.bachwidy.site` and `paragon.bachwidy.site`.
3. Wording of the Services page, navbar order, and ADR-0009.
4. Whether `demo.bachwidy.site` can become a case study.
5. Review PR #31.

## 11 Dec 2026

### Done on 11 Dec 2026

| Pull request | What it did | Phase |
| --- | --- | --- |
| [#26](https://github.com/134ch/portfolio-bachwidy-site/pull/26) | Fixed the API quickstart after a fifth cold-reader run (an agent in Google Antigravity): `curl -sS`, a step 1 check that shows what `jq` hides, 2 more example outputs, and a note and errors section on `403` from Cloudflare for Python `urllib` | 3 |
| [#28](https://github.com/134ch/portfolio-bachwidy-site/pull/28) | The quickstart works without `jq`: a Python command for every step, and what skipping `jq` shows. Prompted by Bach's own run, where `apt-get install jq` failed until `apt-get update` | 3 |
| [#29](https://github.com/134ch/portfolio-bachwidy-site/pull/29) | Bach finished the quickstart with Python: steps 1 to 3 in 1 min 26 s. Explains the `curl: (23)` error from running a `jq` command without `jq`. Closes DOCS-10 and Phase 3 | 3 |
| [#30](https://github.com/134ch/portfolio-bachwidy-site/pull/30) (open) | Brand book at `/brandbook`. Includes 9 LinkedIn post checks in the voice checker, with a measured value each and a slot for Bach's own data (`scripts/build-voice-evidence.mjs`, empty until his posts are exported) | None |

### New items waiting on Bach

1. Decide whether to relax the Cloudflare rule on `bachwidy.site` that returns `403` to Python's default `urllib` client. It sits in front of every site on the zone, not just the API.
2. DOCS-10 is done: Bach followed the quickstart to the end with Python on 11 Dec 2026. Item 4 in the 9 Dec list is done; the rest is unchanged.
3. PR #30: Bach approved both new rules and the Copy badge fix on 11 Dec 2026. The badge fix is 134ch/bachwidy.site PR #3, waiting for Bach to approve its preview. To fill the data lines, export LinkedIn posts to `data/linkedin-posts.csv` (columns `date`, `likes`, `text`) and run `npm run build:voice-evidence`.

## 9 Dec 2026

### Done today

| Pull request | What it did | Phase |
| --- | --- | --- |
| [#16](https://github.com/134ch/portfolio-bachwidy-site/pull/16), [#17](https://github.com/134ch/portfolio-bachwidy-site/pull/17) | Read-only MCP server at `/mcp`, diagrams across the docs, production check, Phase 5 start | 4, 5 |
| [#18](https://github.com/134ch/portfolio-bachwidy-site/pull/18) | GitHub for Atlassian connected; Bach's first smart commit moved DOCS-14 | 5 |
| [#19](https://github.com/134ch/portfolio-bachwidy-site/pull/19) | A banned phrase failed Vale and markdownlint, then passed after the fix | 1 |
| [#20](https://github.com/134ch/portfolio-bachwidy-site/pull/20) | DITA sample (7 topics, one map) built to HTML5 and PDF in CI; ADR-0011; DITA vs Markdown article | 6 |
| [#21](https://github.com/134ch/portfolio-bachwidy-site/pull/21) | Local search, a feedback link on every page, changelog | 7 |
| [#22](https://github.com/134ch/portfolio-bachwidy-site/pull/22) | Recorded that Cloudflare Web Analytics already counts the docs site | 7 |
| [#23](https://github.com/134ch/portfolio-bachwidy-site/pull/23) | md2conf mirrored 3 pages to Confluence; ADR-0012 on the Confluence pattern | 5 |

Outside the repository: Jira Free added with a DOCS Kanban board (Epics DOCS-1 to DOCS-8 are the phases), and a Confluence space `DOCS` with a Jira issues list, a page tree, a template and Bach's first page.

### Phase status

| Phase | Status |
| --- | --- |
| 0, 1, 2, 5, 6 | Done |
| 3 API | Done 11 Dec 2026 (DOCS-10) |
| 4 MCP | Open: MCP Inspector against production (DOCS-12) and a person following the Claude or Cursor steps (DOCS-13) |
| 7 Launch and rhythm | In progress: launch post and 14 daily log entries in a row |

### Waiting on Bach

1. Review ADR-0011 (DITA) and ADR-0012 (Confluence pattern), both decided by Claude.
2. Rewrite the [DITA vs Markdown article](docs/articles/dita-vs-markdown.md) in his own words.
3. Connect Claude or Cursor to `https://docs.bachwidy.site/mcp` once, following the [connect guide](docs/mcp/connect.md).
4. Find one cold reader for the [API quickstart](docs/api/quickstart.md).
5. Write and post the launch post.
6. Start the daily build log entries; Phase 7 needs 14 in a row.
7. Optional: write one DITA topic himself, so the skills ledger can count his own DITA work.

### Notes for the next session

- Docs pages are served under `/docs/`. Preview links come from the Cloudflare bot comment on each pull request; the cloud sandbox cannot reach them, so check them in a browser.
- Workers Builds shares its build cache across branches. `scripts/build-api-data.mjs` now skips page metadata whose source file is missing.
- Smart commits: Jira matched Bach's GitHub web commits and squash merges, but not Claude's own commits. To close two issues in one message, write `DOCS-16 DOCS-17 #done`; `DOCS-16 #done DOCS-17 #done` only closed the first.
- `CONFLUENCE_API_TOKEN` is set in the project's cloud environment and is read only by sessions started after it was added.
