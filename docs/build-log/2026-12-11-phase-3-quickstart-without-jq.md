---
title: "11 Dec 2026: Phase 3, the API quickstart works without jq"
sidebar_label: "11 Dec 2026: Quickstart without jq"
sidebar_position: 0.004
---

## Goal

Let a reader finish the [API quickstart](../api/quickstart.md) without installing `jq`, and say plainly what happens when they skip it.

## Why

Bach started his own run of the quickstart for DOCS-10, in WSL with Ubuntu 24.04. `sudo apt-get install jq` failed with `404 Not Found`, because the package list had not been updated since the install. The page only linked to the jq download page, so a reader who can't install `jq` had no way through step 3. Bach also asked that the page not assume everyone uses `jq`.

## What was done

1. "Before you start" now offers 3 ways to read the JSON: `jq`, Python 3, or nothing. It gives the `apt-get update` step for Ubuntu and WSL, and says what each choice shows.
2. Every `jq` command has a "Without jq" Python command next to it, 6 in all.
3. The step 1 check now also covers a Python `Traceback`.

Without a filter, `curl` prints the whole JSON response, indented 2 spaces by the API, so steps 1 and 2 stay readable. In step 3, the `markdown` field prints as one line with `\n` escapes, which is why the page sends readers to `jq` or Python there.

## Result

All 6 Python commands were run against a local copy of the Worker built from `main`. Each printed the same values as its `jq` version, without quotation marks; the page keys print as a Python list. The page link check, markdownlint and Vale passed; lychee runs on the pull request.

## Next

- Bach finishes his run with either `jq` or Python, and reports where he got stuck. DOCS-10 closes when a person finishes without help.

## Related pages

- [Quickstart run 5](./2026-12-11-phase-3-quickstart-run-5.md): the agent run earlier the same day.
- [Errors and limits](../api/errors.md): what each API error means.
