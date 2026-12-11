---
title: "11 Dec 2026: Phase 3 closes after Bach follows the API quickstart"
sidebar_label: "11 Dec 2026: Bach's quickstart run"
sidebar_position: 0.003
---

## Goal

Close DOCS-10, the last check of Phase 3 in the [roadmap](../about-this-build/roadmap.md): a person follows the [API quickstart](../api/quickstart.md) to the end without help.

## The run

Bach followed the live page in WSL with Ubuntu 24.04 on his Windows PC, after the page gained its Python commands ([build log](./2026-12-11-phase-3-quickstart-without-jq.md)). He chose the Python path because `jq` was not installed.

| Step | Result |
| --- | --- |
| Before you start | `apt-get install jq` had failed with `404 Not Found` before the page explained `apt-get update`. That failure led to the Python commands; with them, he went on without `jq` |
| 1. Check that the API answers | Version `1.0.0` and the 5 endpoint paths, as on the page |
| 2. List the pages in one section | 13 pages in `adr`, ids as on the page. The sections list matched, except `build-log` had 20 pages instead of the example's 18, which the page says can happen |
| 3. Search, then read a page | The Vale decision record ranked first; its Markdown, the 11 field names and the `page_not_found` error all matched |
| Time | 1 min 26 s for steps 1 to 3 on a stopwatch, under the page's "about 5 minutes" |

## What it found

In step 2, Bach first ran the `jq` command, the one shown first, without `jq` installed. The shell printed `Command 'jq' not found` and then `curl: (23) Failure writing output to destination`. The page did not explain the second line, which looks like an API or network failure. It means only that `curl` had nowhere to write once `jq` was missing.

The fix is one paragraph under "Before you start" that names both lines and says to use the "Without jq" command.

## Decisions

- DOCS-10 and Phase 3 are closed. The reader was Bach, who owns the site and knew the API existed, so this was not a fully cold read. With the [agent runs](./2026-12-11-phase-3-quickstart-run-5.md) from another tool on the same day, it meets the check in the roadmap as written; a run by an outside reader would still add evidence.

## Result

The page link check, markdownlint and Vale passed locally; lychee runs on the pull request.

## Related pages

- [The quickstart without jq](./2026-12-11-phase-3-quickstart-without-jq.md): the change Bach's run started.
- [Roadmap and toolchain](../about-this-build/roadmap.md): Phase 3 is now done.
