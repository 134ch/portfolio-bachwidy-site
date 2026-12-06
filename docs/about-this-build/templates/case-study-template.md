---
title: Case study template
sidebar_position: 1
---

This template defines the structure for case studies on this site. Every case study shows a concrete problem, the exact test or build setup used to solve it, and a measured result backed by verifiable evidence.

## Required sections

Organize every case study in five sections so a reviewer can scan the evidence in under two minutes:

1. **Frontmatter and lead**: Set `title`, `sidebar_position`, and an optional `description`. Open the body with one paragraph stating the problem, what you tested or built, and the main outcome, including an as-of date.
2. **Context**: Explain why the work was needed, who or what depended on it, and the scope boundaries.
3. **Test or build setup**: List the inputs, tools, versions, constraints, and evaluation rules so another practitioner can reproduce or audit the work.
4. **Measured result**: Present the numbers, tables, or artifacts produced by the test or build. Pair every metric with what it means for the decision.
5. **Takeaways and sources**: Summarize what worked, what failed, what changed as a result, and link to primary sources or repository artifacts.

## Checklist before opening a pull request

Confirm every item below before submitting a new case study:

- [ ] Frontmatter includes `title` and `sidebar_position`; the Markdown body has no `#` H1 heading.
- [ ] All headings use sentence case and start at `##`.
- [ ] Every section states its core point in its first sentence.
- [ ] Every number includes units, sample size, and an as-of date in `3 Dec 2026` format.
- [ ] Zero em dashes, zero banned phrases, and language tags on all code fences.
- [ ] Relative links resolve locally under `docs/`.

## Template snippet

Copy this starting structure into a new file under `docs/case-studies/`:

````markdown
---
title: "<Short descriptive title>"
sidebar_position: 2
description: "<One-sentence summary of what was tested or built and the measured outcome.>"
---

<State the subject, what was tested or built, and the headline measured outcome. Data as of 3 Dec 2026.>

## Context

<State why this work mattered and what constraint or question triggered it.>

## Test or build setup

<State the exact inputs, tools, versions, and evaluation criteria used.>

| Parameter | Value |
| --- | --- |
| Sample or scope | <For example: 12 pages, 36 test questions> |
| Tools tested | <Tool A, Tool B, Tool C> |
| Evaluation date | 3 Dec 2026 |

## Measured result

<State the outcome first, then show the comparison table or measured outputs.>

| Metric | Result | Meaning |
| --- | --- | --- |
| <Metric name> | <Value> | <What this changes for the reader> |

## Takeaways

<State the main recommendation or lesson in one sentence, followed by specific observations.>

- <Observation backed by the measured data above.>
- <Limitation or edge case discovered during testing.>

## Sources and artifacts

- [<Primary source or repo file>](<URL or relative path>)
````

## Live example

Read the [Markdown converters benchmark case study](../../case-studies/markdown-converters-benchmark.md) to see this structure applied to a 12-page, 36-question comparison of Markdown conversion tools.

## Related pages

- [How-to guide template](./how-to-template.md): the template for step-by-step pages.
- [Article template](./article-template.md): the template for long-form pages.
