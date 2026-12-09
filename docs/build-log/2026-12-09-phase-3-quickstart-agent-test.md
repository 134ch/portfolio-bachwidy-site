---
title: "9 Dec 2026: Phase 3, the API quickstart tested with a cold AI reader"
sidebar_label: "9 Dec 2026: Quickstart agent test"
sidebar_position: 0.01
---

## Goal

Make the [API quickstart](../api/quickstart.md) work for a reader who has only the page. The test reader was a fresh AI agent session. This counts toward DOCS-10, the cold-reader check in the [roadmap](../about-this-build/roadmap.md), but does not close it: DOCS-10 asks for a person.

## How each run worked

Each run started a new Claude session with web search off. The agent got only the quickstart file and this prompt:

```text
Using only the file quickstart.md in this folder, complete the quickstart in this terminal. Do not open any web page or use web search; only run the API requests the file describes.
When you finish, report:
1. The output of each step.
2. Every point where the file was unclear, missing something, or where you had to guess.
```

Done means 0 guesses and no blocking issue. When an agent guessed, the file changed, not the prompt, and the next run used a new session.

## The runs

| Run | Page tested | Steps done | Guesses | Issues flagged | What changed after it |
| --- | --- | --- | --- | --- | --- |
| 1 | The live page | 3 of 3 | 1 | 9 (1 was wrong) | v1: the step 3 example matches "the first result", clearer error checks, scoped prerequisites, example output |
| 2 | v1 | 3 of 3 | 0 | 7 | v2: the jq wording fixed an error that v1 introduced; the first search result shown with `...`; `jq '.page \| keys'` added |
| 3 | v2, plus review fixes | 3 of 3 | 1 | 8 | The bad-id example now shows the request that causes it, and says how `page_not_found` differs from `not_found` |
| 4 | v3 | 3 of 3 | 0 | 7, none blocking | Two wording fixes: not every command uses `jq`, and a different first result changes the id in two commands |

Runs 1 and 2 ran against the live site. Runs 3 and 4 ran in a cloud sandbox that can't reach `docs.bachwidy.site`, so `curl` was pointed at a local copy of the Worker (`npm run build`, then `wrangler dev`) built from this branch. Before the runs, the same requests to the live site returned the same version, ids, counts and search results.

## Review fixes before run 3

A review against the live API found that step 2's example was out of date: the `adr` section had 13 pages, not 11, and the first ids had changed. The same pass fixed 5 issues that run 2 had flagged:

- Step 2 shows the current count and ids, and says that the count includes `adr.index`.
- One line says the example outputs show the site on 9 Dec 2026 and can differ.
- Step 2 gives the command for `/api/v1/sections`.
- The `page_not_found` example shows the full error, with `status` and `message`.
- The step 3 output names "who made the decision" as well as status and date.

## Left for later

Run 4's remaining notes are optional: an expected output for the sections command, example requests for step 1's two error cases, and more on search parameters. The [API reference](../api/reference.md) and [Errors and limits](../api/errors.md) already cover the last two.

## Result

The quickstart passes the agent test with 0 guesses. DOCS-10 stays open until a person follows the quickstart.
