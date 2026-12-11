---
title: "11 Dec 2026: Phase 3, a fifth cold-reader run of the API quickstart"
sidebar_label: "11 Dec 2026: Quickstart run 5"
sidebar_position: 0.005
---

## Goal

Fix what a fifth cold reader found in the [API quickstart](../api/quickstart.md). This run counts toward DOCS-10, the cold-reader check for Phase 3 in the [roadmap](../about-this-build/roadmap.md).

## The run

Bach gave a fresh agent in Google Antigravity only the live quickstart page. Unlike the [4 runs on 9 Dec 2026](./2026-12-09-phase-3-quickstart-agent-test.md), this agent came from another tool, read the published page instead of the Markdown file, and called the live API.

| Steps done | Guesses | Links checked | Issues flagged |
| --- | --- | --- | --- |
| 3 of 3, every output as documented | 0 | All returned 200 | 3 on troubleshooting and scripting, plus 4 suggestions |

## What it found, and the check

Each finding was checked against production from a GitHub Actions runner, because the cloud workspace can't reach `docs.bachwidy.site`.

| Finding | Confirmed | Fix |
| --- | --- | --- |
| Python's built-in `urllib` gets `403 Forbidden` with its default `User-Agent`; a custom one gets `200` | Yes. The `403` is a short plain-text body from Cloudflare, sent before the request reaches the Worker. `curl`, Node.js `fetch` and an empty `User-Agent` got `200` | A note at the end of the quickstart, and a new [403 section](../api/errors.md#403-forbidden-from-cloudflare) with a Python example on the errors page |
| Step 1's check describes errors that the `jq` pipe hides: a path typo prints `null` and a `jq: error` line | Yes, exactly as reported | The check now says to run the command without `\| jq ...` and lists 4 cases, including a `curl:` error line |
| An HTML page is not the only sign of a wrong path: `/api` redirects with an empty body, and `/api/pages` returns JSON `not_found` | Yes: `301` with no body, and JSON `not_found` | Both cases are in the step 1 check |
| `curl -s` hides network errors | Yes, by design of `-s` | Every command uses `-sS`, explained once under Before you start |
| 2 commands had no example output | Yes | Example output for the sections list and for `.page \| keys`, both printed with `jq -c` to keep them short |
| `head -20` is not the POSIX form | Yes | `head -n 20` |

The example outputs now show the site on 11 Dec 2026. The `adr` section still has 13 pages, and its first 3 ids are unchanged.

## Decisions

- The `403` comes from a Cloudflare security setting on the `bachwidy.site` zone, not from the API. Changing that setting affects every site on the zone, so it is documented here and left for Bach to decide.
- DOCS-10 stays open. The roadmap asks for a person to follow the quickstart, and this reader was an agent.

## Problems

- The temporary probe ran from a branch with a one-off workflow. The workflow run was deleted afterward, but the cloud workspace's GitHub access could not delete the branch `tmp-probe-quickstart-claims`. It was deleted from the GitHub web page after the merge.

## Result

The page link check, markdownlint and Vale passed locally. The build wrote API data for all pages, and lychee runs on the pull request.

## Next

- Bach decides whether to relax the Cloudflare rule that rejects `Python-urllib`.
- A person follows the quickstart to close DOCS-10.

## Related pages

- [Errors and limits](../api/errors.md): the new section on `403` from Cloudflare.
- [The 4 agent runs on 9 Dec 2026](./2026-12-09-phase-3-quickstart-agent-test.md): the runs before this one.
