---
title: "9 Dec 2026: Phase 5, the md2conf test and the Confluence pattern"
sidebar_label: "9 Dec 2026: md2conf test"
sidebar_position: 0.02
---

## Goal

Test md2conf on real pages of this site (DOCS-16), then decide how this site and Confluence relate and record it as an ADR (DOCS-17). Both are the last Phase 5 items on the [roadmap](../about-this-build/roadmap.md).

## What was done

1. Bach added an Atlassian API token to the environment Claude works in, as `CONFLUENCE_API_TOKEN`.
2. Claude created a parent page, "md2conf test", under the home page of the `DOCS` space through the Confluence REST API.
3. Claude installed md2conf 0.6.6 and the Mermaid CLI, and published the Quickstart, Errors and limits, and DITA sample pages under the parent page.
4. The first run left 11 dead links: md2conf can only link to pages it publishes in the same run. Claude wrote `scripts/prepare-confluence-mirror.mjs` to rewrite those links to their docs.bachwidy.site addresses, and the next run had no warnings.
5. Claude ran md2conf again with no changes, then after a manual edit in Confluence, to see how it handles repeat runs and edits made outside Git.
6. Claude checked the pages in Confluence in Chrome and took screenshots, then wrote the [test report](../about-this-build/md2conf-test.md) and [ADR-0012](../adr/0012-confluence-pattern.md).

## What was learned

- md2conf handled everything this site's Markdown uses except links to pages outside the mirrored set, and Docusaurus-only `pathname:///` links.
- A Mermaid diagram arrives as a picture. It looks right but can't be edited in Confluence.
- md2conf overwrites manual edits by default, with a warning. With `--no-overwrite` it skips the edited page instead. Either way, Confluence can't be a second place to edit a mirrored page.
- `--version-message` fails in 0.6.6 with `invalid Callable value`.

## Result

| Check | Result |
| --- | --- |
| 3 pages published under "md2conf test" | Done: headings, tables, code blocks, images and a Mermaid diagram all render |
| Dead links after the link script | None; the 8 rewritten addresses answer 200 |
| Repeat run with no changes | No new page versions |
| Confluence pattern decided | [ADR-0012](../adr/0012-confluence-pattern.md): Git is the source, chosen pages are mirrored on demand, working notes are written in Confluence |

## Next

- Bach reviews ADR-0012 and the mirrored pages in Confluence.
- Phase 5 is done when this pull request is merged. Phase 7 is next: the launch post and the daily log.
