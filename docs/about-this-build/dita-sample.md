---
title: The DITA sample
sidebar_label: DITA sample
sidebar_position: 6
description: A small DITA set that documents this site's API in 7 topics and one map, built to HTML5 and PDF with DITA-OT 4.4.2 on every pull request.
---

Phase 6 of the [roadmap](./roadmap.md) is about learning DITA by building a small set. This page explains what the set holds, how it is built and where to read the output. The [comparison article](../articles/dita-vs-markdown.md) says what DITA did better and worse than the Markdown pages it was built from.

## Read the output

- [HTML5 output](pathname:///dita/html5/index.html): one page per topic, with a table of contents.
- [PDF output](pathname:///dita/api-guide.pdf): 7 pages with a cover, contents and page numbers.

Both are built from the source in [`dita/`](https://github.com/134ch/portfolio-bachwidy-site/tree/main/dita) by DITA-OT, not written by hand.

## What the set documents

The subject is this site's own [API](../api/index.md), the same content as the Markdown [quickstart](../api/quickstart.md), [reference](../api/reference.md) and [errors](../api/errors.md) pages. Using the same subject makes the comparison fair: only the format changes.

| Topic | Type | Holds |
| --- | --- | --- |
| The docs.bachwidy.site API | Concept | What the API serves and when to use it |
| Make your first requests | Task | Check the API answers, then list pages by section |
| Find a page and read its Markdown | Task | Search, then read the best match |
| Endpoints | Reference | Every endpoint and its parameters |
| Error codes | Reference | Every error code with its cause and fix |
| Rate limit and caching | Concept | Why the limit is approximate and caching is safe |
| Keep a client under the rate limit | Task | Three changes that cut requests |

A seventh file, `shared.dita`, holds the paragraphs, note and list that several topics reuse. The map marks it `resource-only`, so it is never published on its own.

## How the pieces fit

```mermaid
flowchart LR
    map["api-guide.ditamap<br/>order, keys, relationship table"]
    shared["shared.dita<br/>reused elements"]
    topics["7 topics<br/>concept, task, reference"]
    ot["DITA-OT 4.4.2"]
    html["HTML5"]
    pdf["PDF"]
    map --> topics
    shared -- "conkeyref" --> topics
    map -- "keyref" --> topics
    map --> ot
    topics --> ot
    ot --> html
    ot --> pdf
```

Three DITA features carry the reuse:

- **Keys.** The map defines `base-url`, `rate-limit` and `site-repo` once. Topics write `<keyword keyref="rate-limit"/>`, and the build puts in "60 requests a minute". Changing the limit means changing one line in the map.
- **Content references.** The prerequisites list, the "no account needed" paragraph and the page id tip live in `shared.dita`. Topics pull them in with `conkeyref`, so the text exists once.
- **A relationship table.** The `reltable` in the map says which concept, task and reference belong together. DITA-OT turns it into the "Related" links at the end of each topic, so no topic links to another by hand.

The task topics use DITA's task structure: `prereq`, `steps` with `cmd`, `stepxmp` and `stepresult`, then `result`. The structure is checked when the topic is parsed: a step with a misplaced element fails the build.

## How it is built

`scripts/build-dita.sh` downloads DITA-OT 4.4.2 on the first run, then builds both outputs into `static/dita/`, which the site build copies to `/dita/`. DITA-OT 4.4.2 needs Java 17 or later.

```bash
./scripts/build-dita.sh
```

The **DITA build** job in CI runs the same script on a clean checkout of every pull request, with `--processing-mode=strict`, so a parsing error or a broken key fails the pull request. The built files are committed, because the Cloudflare build that deploys the site has no Java.

![The "Make your first requests" task in the HTML5 output, with the prerequisites list, numbered steps, code examples and step results](./img/dita-html5-task.png)

![Page 4 of the PDF output, with a task topic and the start of the Endpoints reference table](./img/dita-pdf-page.png)

## What is not in the set

The set is small on purpose. It uses no conditional text (`ditaval` filtering), no specialization, no `bookmap` and no translation. The PDF uses DITA-OT's default PDF2 styling. The [comparison article](../articles/dita-vs-markdown.md) explains why those were left out and when they would matter.

The decision to build the set this way is [ADR-0011](../adr/0011-dita-sample-with-dita-ot.md).
