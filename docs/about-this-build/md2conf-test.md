---
title: "md2conf test report: mirroring 3 pages to Confluence"
sidebar_label: md2conf test report
sidebar_position: 7
description: What md2conf 0.6.6 converted well, what broke and how it was fixed, when 3 pages of this site were mirrored to a Confluence Cloud space on 9 Dec 2026.
---

Phase 5 of the [roadmap](./roadmap.md) asks for a test of [md2conf](https://github.com/hunyadi/md2conf), a tool that publishes Markdown files as Confluence pages. This report says what converted, what broke and how the break was fixed. The decision that follows from it is [ADR-0012](../adr/0012-confluence-pattern.md). Jira issue: DOCS-16.

## Summary

md2conf mirrored 3 pages with headings, tables, code blocks, images and a Mermaid diagram, and all of them looked right in Confluence. The one real problem was links: a relative link to a page outside the mirrored set became a dead link with a red cross. A small script that rewrites those links to their docs.bachwidy.site addresses fixed it. A second run with no changes updated nothing, and a run after a manual edit in Confluence overwrote the edit, with a warning.

## Setup

| Item | Value |
| --- | --- |
| md2conf | 0.6.6, installed with `pip install markdown-to-confluence` |
| Mermaid CLI | `@mermaid-js/mermaid-cli`, using an installed Chromium |
| Confluence | Confluence Cloud Free, space `DOCS`, parent page "md2conf test" |
| Sign-in | Atlassian API token, read from an environment variable |
| Pages | [Quickstart](../api/quickstart.md), [Errors and limits](../api/errors.md), [The DITA sample](./dita-sample.md) |

The 3 pages were chosen because together they hold most of what this site's Markdown uses: numbered steps, `bash`, `json` and `text` code blocks, tables, screenshots, a Mermaid flowchart and links to other pages.

## Commands

The script copies the pages into a staging folder and rewrites their links (see [Links](#links)). md2conf then publishes the folder under the parent page.

```bash
node scripts/prepare-confluence-mirror.mjs /tmp/mirror \
  docs/api/quickstart.md docs/api/errors.md docs/about-this-build/dita-sample.md

export CONFLUENCE_DOMAIN=bachwidy.atlassian.net
export CONFLUENCE_USER_NAME=<Atlassian account email>
export CONFLUENCE_API_KEY=<API token>
export CONFLUENCE_SPACE_KEY=DOCS
export MERMAID_CMD="mmdc -p puppeteer.json"

md2conf /tmp/mirror --root-page 1212456 --skip-update \
  --generated-by 'Mirrored from Git by md2conf. Edit the source in [134ch/portfolio-bachwidy-site](https://github.com/134ch/portfolio-bachwidy-site), not here: the next sync overwrites changes made in Confluence.'
```

- `--root-page` is the id of the "md2conf test" page. Without it, md2conf publishes under the space home page.
- `--skip-update` stops md2conf from writing the Confluence page id into the Markdown files. md2conf found the pages again by title on each run, so the source files stay unchanged.
- `--generated-by` replaces the default "This page has been generated with a tool" banner with one that says where to edit.
- `MERMAID_CMD` points md2conf at the Mermaid CLI with a config file that names the installed browser. Without a Mermaid CLI, md2conf stops with an error on the first diagram.

## What converted

| Markdown | In Confluence | Result |
| --- | --- | --- |
| Front matter `title` | Page title | Worked |
| Headings, lists, bold, inline code | Same | Worked |
| Fenced code blocks with a language | Code block macro with line numbers and highlighting | Worked |
| Tables | Confluence tables | Worked |
| Images in `./img/` | Page attachments, shown in place with their alt text | Worked |
| Mermaid code block | PNG attachment, rendered by the Mermaid CLI | Worked; the diagram is a picture in Confluence, so it can't be edited there |
| Link to another mirrored page | Link to that Confluence page | Worked |
| Link to a page that is not mirrored | Dead link marked with a red cross | Broke; fixed with the script |
| `pathname:///` link (a Docusaurus-only form) | Empty link | Broke; fixed with the script |

![The DITA sample page in Confluence, under the md2conf test parent page, with the banner that says to edit the source in Git](./img/2026-12-09-md2conf-dita-page.jpg)

![The Mermaid flowchart from the DITA sample page, rendered as an image in Confluence](./img/2026-12-09-md2conf-mermaid.jpg)

![Code blocks from the Quickstart page in Confluence, with line numbers](./img/2026-12-09-md2conf-code-blocks.jpg)

## Links

On the first run, md2conf logged 11 warnings like `relative URL ../api/index.md points to outside root path`, and each of those links became a red cross with no address. md2conf can only link to pages it publishes in the same run.

`scripts/prepare-confluence-mirror.mjs` fixes this before md2conf runs:

- a link to another page in the set stays relative, so md2conf links the 2 Confluence pages;
- a link to any other page becomes its address on docs.bachwidy.site, following the Docusaurus rules (number prefix dropped, `index.md` served at its folder);
- a `pathname:///` link becomes its address on docs.bachwidy.site;
- images in `./img/` are copied next to the staged pages.

After the script, the run logged no warnings and the pages had no red crosses. All 8 rewritten addresses answered 200 on the live site, checked from a browser on 9 Dec 2026.

## Repeat runs and manual edits

| Test | What happened |
| --- | --- |
| Second run, nothing changed | Every page and attachment was reported "up to date"; no new versions. 25 seconds for 3 pages |
| A sentence added to "Errors and limits" in Confluence, then a run with `--no-overwrite` | md2conf warned that the page "has been edited since last synchronized" and left it alone |
| The same, then a run with the default options | md2conf warned, then overwrote the page; the added sentence was gone |

So Confluence can't be a second place to edit these pages. A change made there is either lost at the next sync or blocks the sync for that page.

## Limits found

- The `--version-message` option failed with `invalid Callable value` in 0.6.6, so page versions carry no message.
- md2conf finds pages by title under the parent page. Renaming a page's title in Git creates a new Confluence page and leaves the old one behind.
- The first run took about 60 seconds for 3 pages, mostly uploads. That is fine on demand but slow for every pull request.
- The API token has the rights of the person who made it. Running md2conf in CI would mean storing that token as a repository secret.

## Related pages

- [ADR-0012: Keep Git as the source and mirror chosen pages to Confluence on demand](../adr/0012-confluence-pattern.md)
- [Build log: Phase 5, the md2conf test](../build-log/2026-12-09-phase-5-md2conf.md)
- [Roadmap](./roadmap.md)
