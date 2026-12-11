---
title: "11 Dec 2026: LinkedIn post checks in the voice checker"
sidebar_label: "11 Dec 2026: Post checks"
sidebar_position: 0.001
---

## Goal

Turn the [brand book](pathname:///brandbook)'s voice checker into a checker for LinkedIn posts, using the checks Bach picked from another creator's data-backed checklist, and back each check with Bach's own numbers rather than the creator's.

## What was done

1. Bach marked the checklist: 8 checks adopted, 1 kept as optional, 1 rejected.
   - Adopted: a hook of 10 words or fewer, a colon before a list, short sentences, no "I" opener, no "Here's how" hook, no em dash, no hashtags or emoji unless the brief requires them, and no phrase from the never list.
   - Optional: a real number in the first two lines, only a number that can be proved. It never fails a draft.
   - Not adopted: no stacked exclamation marks.
2. Moved the checks into one plain JavaScript module, `src/lib/voiceChecks.mjs`, so the page and a Node script run the same code. Each check returns a measured value, such as "7 words" or "12.4 words per sentence", next to its pass or fail.
3. Read a newsletter tracker by the same creator for its method only. Borrowed: each item is scored against the median of the 10 items published around it, and items under 7 days old are skipped. Nothing else was reused.
4. Wrote `scripts/build-voice-evidence.mjs`. It reads Bach's posts from `data/linkedin-posts.csv` (columns `date`, `likes` and `text`), scores each post that way, and writes `src/data/voice-evidence.json`: for each check, how posts that pass did against posts that fail. A comparison appears only with at least 5 posts on each side. The sentence-length target becomes the median of the top quarter of posts.
5. Added a "Post checks" table to chapter 5 of the brand book, the checks to the block for Claude, and the rules to the [style guide](../about-this-build/style-guide.md).
6. Added 7 tests, run in the **Build site** job as `npm run test:voice`. The posts in the tests are made up and never reach the evidence file.

## Findings

- No post data is in the repository yet, so the evidence file is empty and every data line says so. No number on the page is invented.
- The em dash rule stays stricter than the source checklist, which allows a dash on a line of its own. Bach's rule bans it everywhere.

## Next

- Export Bach's LinkedIn posts to `data/linkedin-posts.csv`, run `npm run build:voice-evidence`, and commit the result. The data lines then fill in.
- Once there is data, check whether the optional number rule earns a place as a required check.

## Related pages

- [A brand book for all Bach Widy sites](./2026-12-11-brandbook.md): the page this extends.
- [Style guide](../about-this-build/style-guide.md): the post checks as written rules.
