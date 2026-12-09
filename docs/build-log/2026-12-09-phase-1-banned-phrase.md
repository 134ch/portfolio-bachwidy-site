---
title: "9 Dec 2026: Phase 1, a banned phrase fails the prose check"
sidebar_label: "9 Dec 2026: Banned phrase test"
sidebar_position: 0.05
---

## Goal

Record the missing Phase 1 evidence from the [roadmap](../about-this-build/roadmap.md): a pull request with a banned phrase fails CI, then passes after the fix.

## What was done

1. Opened [pull request 19](https://github.com/134ch/portfolio-bachwidy-site/pull/19) with a first version of this page whose only body sentence used `click here` as link text. That phrase is an error in the house rule `House.ClickHere`, because link text should name its target.
2. CI ran on commit `2ce0c78` and failed in 3 jobs, each for its own reason ([run 48267519866](https://github.com/134ch/portfolio-bachwidy-site/actions/runs/48267519866)).
3. Rewrote the link text, linked this page from the build log index, and pushed the fix.

## What each check caught

| Job | Result on the first commit | Why |
| --- | --- | --- |
| Prose style (Vale) | Failed | `13:39 error Write link text that names the target, not 'click here'. House.ClickHere` |
| Markdown lint | Failed | `MD059/descriptive-link-text Link text should be descriptive [Context: "[click here]"]`, the same problem found by a second tool |
| Build site | Failed | The page link check: no other page linked to the new page yet ([ADR-0008](../adr/0008-writing-index-and-page-links.md)) |
| External links (lychee) | Passed | The link pointed to a page that exists |

After the fix, the sentence reads: to see the house rules and how to run them, read [Run the docs checks locally](../guides/run-docs-checks-locally.md).

## Result

The banned phrase failed the pull request in 2 independent checks, and the fix passed. Together with the dead link that lychee caught on 30 Nov 2026, Phase 1's done-when check now has both recorded failures.
