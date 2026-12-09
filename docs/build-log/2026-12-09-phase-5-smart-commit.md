---
title: "9 Dec 2026: Phase 5, GitHub connected to Jira and the first smart commit"
sidebar_label: "9 Dec 2026: First smart commit"
sidebar_position: 0.1
---

## Goal

Connect this repository to Jira and record one smart commit that comments on an issue and moves it on the board. This is the Jira evidence the [skills ledger](../about-this-build/roadmap.md#skills-ledger) asks for.

## What was done

1. Bach installed the GitHub for Atlassian app on the Atlassian site and connected the GitHub account `134ch`, with access to this repository only.
2. Claude opened a branch and a pull request with `DOCS-14` in the branch name, the pull request title and the commit message. Jira linked the repository, the branch and the pull request to DOCS-14.
3. Claude's commit carried `#comment`, but Jira did not run it. The commit author was `noreply@anthropic.com`, which belongs to no Jira user.
4. Bach edited the roadmap in the GitHub web editor and committed with this message:

   ```text
   DOCS-14 #comment First smart commit from GitHub #in-progress
   ```

5. Jira added the comment as Bach and moved DOCS-14 from To Do to In Progress.

![DOCS-14 in Jira after the smart commit: status In Progress and a comment from Bach that reads "First smart commit from GitHub"](./img/2026-12-09-docs-14-smart-commit.jpg)

## What was learned

Smart commit commands run only when Jira can match the commit author to a Jira user. Atlassian's knowledge base describes the match by email address ([KB article](https://support.atlassian.com/jira/kb/dvcs-smart-commits-are-not-working-due-to-user-not-found-by-email/), read 9 Dec 2026). Bach's web commit used his GitHub private address, `…@users.noreply.github.com`, and still worked, so GitHub for Atlassian also matched it through the connected GitHub account. A commit from an author with no link to a Jira user, such as Claude's, only links the issue.

## Result

| Check | Result |
| --- | --- |
| Repository, branch and pull request on DOCS-14 | Linked in the Development panel |
| `#comment` from Claude's commit | Not run: no Jira user for the author |
| `#comment` and `#in-progress` from Bach's commit | Comment added; status moved to In Progress |

## Next

- Merge this pull request with `DOCS-14 #done` in the squash commit message to test a transition to Done.
- Run the md2conf test (DOCS-16), then write the ADR on the Confluence pattern (DOCS-17) and add it to the [decision records](../adr/index.md).
