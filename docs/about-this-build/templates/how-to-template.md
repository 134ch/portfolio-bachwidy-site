---
title: How-to guide template
sidebar_position: 2
---

This template defines the structure for how-to guides on this site. A how-to guide helps a reader complete one specific task from start to verified finish.

## Outcome-first rule

State the end result before Step 1 so readers know what they will have achieved and can confirm this is the right guide before running commands. Do not mix background theory into the steps; link to an explanation page if context is needed.

## Required sections

Keep every how-to guide focused on four parts:

1. **Frontmatter and outcome statement**: Set `title` and `sidebar_position`. Open the page with one or two sentences describing the exact goal and end state, addressing the reader as "you".
2. **Prerequisites**: List required tools, versions, files, or permissions before any commands appear.
3. **Numbered steps**: Put one action per step, keep commands in fenced code blocks with a language tag, and put UI labels in bold.
4. **Verification**: Show how to confirm the task succeeded, including the expected output or exit status.

## Checklist before opening a pull request

Confirm every item below before submitting a new how-to guide:

- [ ] The page states the end result before Step 1.
- [ ] Every step uses active voice, present tense, and addresses the reader as "you".
- [ ] Every fenced code block specifies a language such as `bash` or `json`.
- [ ] Placeholders use uppercase inside angle brackets, such as `<BRANCH_NAME>`.
- [ ] A verification step shows how to confirm the goal worked.
- [ ] Zero em dashes and no explanation detours inside numbered steps.

## Template snippet

Copy this starting structure into a new file under `docs/guides/`:

````markdown
---
title: "<Verb-first task title>"
sidebar_position: 2
description: "<One-sentence summary of the task and verified outcome.>"
---

This guide shows you how to <complete the task>. When you finish, <describe the verified end state>.

## Prerequisites

Before you start, confirm you have:

- <Required tool and version, for example Node.js 20 or later>
- <Required repository state or file>

## Steps

1. <First concrete action.>

   ```bash
   <command-to-run>
   ```

2. <Second concrete action.>

   ```bash
   <second-command-to-run>
   ```

## Verify the result

Run `<verification-command>` to confirm the task succeeded:

```bash
<verification-command>
```

You should see `<expected output or zero errors>`.
````

## Live example

Read [Run docs checks locally](../../guides/run-docs-checks-locally.md) to see this template applied to running the site's Docusaurus, `markdownlint-cli2`, and Vale checks before opening a pull request.

## Related pages

- [Case study template](./case-study-template.md): the template for evidence-backed write-ups.
- [Style guide](../style-guide.md): the writing rules every template follows.
