---
title: Article template
sidebar_position: 3
---

This template defines the structure for long-form articles on this site. Every article argues one clear idea, pairs every number with its meaning for the reader, and follows the [style guide](../style-guide.md).

## Writing rules for articles

Apply these rules from the style guide before and during drafting:

- **One article, one idea**: Write the main thesis in one sentence first. Cut or move any point that does not support that sentence.
- **Clear title**: Name the topic, who it is for, and what the reader gets. Avoid vague or clever titles.
- **Core point up front**: Open the article and every section with its core point in the first sentence.
- **Data paired with meaning**: Follow every statistic or count immediately with what it means for the reader.
- **Short paragraphs and bridges**: Keep paragraphs to three sentences or fewer, and close each section with a short bridge sentence into the next section.
- **Plain, direct prose**: Use zero em dashes and zero stock phrases.

## Required sections

Structure an article around four predictable parts:

1. **Frontmatter and opening**: Set `title` and `sidebar_position`. State the problem, the thesis, and the benefit to the reader in the first three sentences, then bridge to the first section.
2. **Body sections (`##`)**: Start each section with its conclusion, back it with concrete proof or numbers plus their meaning, highlight the key takeaway, and bridge to the next section.
3. **Ending**: Restate the main idea in an actionable form with no new facts, followed by one light closing question.
4. **Methodology or sources note (optional)**: Put links to supporting research or data in a brief closing note so workflow details do not interrupt the argument.

## Checklist before opening a pull request

Confirm every item below before submitting a new article:

- [ ] The main idea fits in one sentence and every section serves it.
- [ ] The reader sees the benefit within the first three sentences.
- [ ] The first sentence of every section states its core point.
- [ ] Every number is followed by what it means for the reader.
- [ ] The ending introduces no new information.
- [ ] Zero em dashes, zero banned phrases, and sentence-case headings throughout.

## Template snippet

Copy this starting structure into a new file under `docs/articles/`:

````markdown
---
title: "<Clear title naming topic, audience, and benefit>"
sidebar_position: 2
description: "<One-sentence summary of the main idea.>"
---

<Opening sentence stating the problem or observation.> <Thesis sentence stating the main idea and what the reader gains.> <Short bridge sentence into the first section.>

## <Core point of section 1 in sentence case>

<First sentence stating this section's conclusion.> <Concrete example or statistic, immediately followed by what it means for the reader.>

> <One-sentence takeaway for this section.>

<Short bridge sentence leading into section 2.>

## <Core point of section 2 in sentence case>

<First sentence stating this section's conclusion.> <Supporting evidence and its practical consequence.>

> <One-sentence takeaway for this section.>

<Short bridge sentence leading into the ending.>

## What to apply next

<Restate the main idea as one immediate action the reader can take, with zero new facts.> <One light closing question.>

> [!NOTE]
> Supporting details and source data live in [Research](../../research/technical-writer-tools-2026.md).
````

## Live example

Read [Why this portfolio is a docs site](../../articles/why-this-portfolio-is-a-docs-site.md) to see this article structure in practice.
