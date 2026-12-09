---
title: "DITA or Markdown for a small API guide: what one test showed"
sidebar_label: DITA or Markdown
sidebar_position: 3
description: The same API docs written in Markdown and in DITA, compared on size, reuse, structure checks, output and effort, with a recommendation for small doc sets.
---

This site's API docs exist twice: as Markdown pages and as a [DITA sample](../about-this-build/dita-sample.md) built from the same content. For a set this small, Markdown is the better choice, but DITA's reuse and structure checks become worth their cost once the same text has to live in several places. The sections below show where that line falls, with numbers from this one test.

## DITA costs about 4 lines of markup for every 3 lines of Markdown

The DITA set holds 353 lines across one map and 7 topic files, and uses 247 XML elements to mark up about 1,000 words of text. The 3 Markdown pages it was built from hold 291 lines, frontmatter included.

What that means for a writer: in DITA, most lines carry a tag, so a typo in markup is as likely as a typo in prose. The writer needs an editor that validates XML, or a build that fails fast, to stay productive. This test used a text editor and DITA-OT's strict mode, which caught 3 structure errors on the first build.

The markup is the price; the next section is what it buys.

## Reuse is where DITA pays back

DITA defined the rate limit, "60 requests a minute", once in the map and used it in 3 topics through a key. The prerequisites list and the "no account needed" paragraph live in one shared file and appear in 4 topics through content references.

In the Markdown docs, the same rate limit is written out 7 times across 5 pages, plus twice in the Worker's code, and the prerequisites are repeated by hand. Changing the limit today means finding every copy. Docusaurus has partials and variables through MDX, but they are code a writer has to learn, not part of the format.

The lesson: if a fact appears in more than about 3 places, or changes often, DITA's keys remove a class of bugs where one page is updated and another is not.

## DITA checks structure; Markdown checks only syntax

DITA's task topic only accepts steps in a fixed shape: a command, then optional info, an example and a result, in that order. The first build of this set failed because an `info` note sat after the step result, where the task model does not allow it. Moving it into `steptroubleshooting` fixed the build and put the note where a reader looks when a step goes wrong. Markdown would have rendered the same mistake without complaint.

This site's Markdown has checks too, but they are added around the format: markdownlint for syntax, Vale for wording, a script for page links. None of them knows what a task is.

So DITA enforces the [Diátaxis](https://diataxis.fr/)-like split between concept, task and reference in the format itself, while Markdown relies on templates and review to keep it.

## One source, two outputs, with no extra work

DITA-OT built a 7-page PDF with a cover, a table of contents and page numbers, and an HTML5 site, from the same source in about 5 seconds each. The relationship table in the map produced every "Related" link in both outputs.

Getting a printable PDF from the Docusaurus site would need a separate tool and its own styling. For teams that ship manuals, help in a product and a website from one source, this is DITA's strongest argument.

The default PDF styling is plain, though. Making it match a brand means learning XSL-FO or buying a tool that hides it.

## When to pick which

For a portfolio, a startup's API docs or any set under about 50 pages with one output, Markdown in Git with linters is faster to write and easier for engineers to edit. Choose DITA when the same content goes to several outputs, when facts repeat across many topics, or when a team needs the format itself to enforce topic types.

This test did not try conditional text, translation or specialization, the features large DITA teams rely on most. A fair next step is to filter one task for 2 audiences with a `ditaval` file and compare that with the same change in MDX.

Which of your own docs repeats the same fact in more than 3 places?

## Method

Both versions cover the same API: the Markdown pages [Quickstart](../api/quickstart.md), [API reference](../api/reference.md) and [Errors and limits](../api/errors.md), and the DITA set in `dita/`. Line counts include markup and frontmatter. Build times were measured on 9 Dec 2026 with DITA-OT 4.4.2 on OpenJDK 21, on a cloud Linux machine, and will differ on other machines. The DITA set was written by Claude as a learning exercise for Bach; the trade-offs are drawn from this one small test, not from production use.
