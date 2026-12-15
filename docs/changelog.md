---
title: Changelog
sidebar_position: 90
description: What changed on docs.bachwidy.site for readers, newest first, with a link to the pull request behind each change.
---

This page lists the changes a reader of the site would notice: new pages, new features and changed behavior. Process work, such as a new check, is listed only when it changes what readers get. The [build log](./build-log/index.md) has the full story of each work session, and every change links to its pull request.

## 15 Dec 2026

- **Contributor role and outside articles.** [About](./about.md) now notes that Bach has been a contributor to World of Technical Writing on Hashnode since 8 December 2026. [All writing and sites](./writing-and-sites.md) has a new section for articles in other publications, starting with his first article there. ([pull request 32](https://github.com/134ch/portfolio-bachwidy-site/pull/32))

## 11 Dec 2026

- **LinkedIn post checks.** The brand book's voice checker now runs 9 checks on a LinkedIn post, such as a hook of 10 words or fewer and a colon before a list, and shows the measured value for each. Each check has room for Bach's own data, which fills in once his posts are exported. ([pull request 30](https://github.com/134ch/portfolio-bachwidy-site/pull/30))
- **Brand book.** A [brand book](pathname:///brandbook) for all Bach Widy sites: logo, both color modes, typography, voice rules, covers and charts, and a checklist, with a voice checker, a cover studio, design tokens and a block to paste into Claude. The site's logo and favicon now match bachwidy.site. ([pull request 30](https://github.com/134ch/portfolio-bachwidy-site/pull/30))

## 9 Dec 2026

- **md2conf test and Confluence pattern.** A [test report](./about-this-build/md2conf-test.md) shows how 3 pages of this site look when md2conf mirrors them to Confluence, and [ADR-0012](./adr/0012-confluence-pattern.md) records how the site and Confluence relate. ([pull request 23](https://github.com/134ch/portfolio-bachwidy-site/pull/23))
- **Search, feedback and this changelog.** Every docs page can now be searched from the navigation bar, and every page ends with a link to send feedback as a GitHub issue. This changelog starts. ([pull request 21](https://github.com/134ch/portfolio-bachwidy-site/pull/21))
- **DITA sample.** The API guide is now also available as DITA output: an [HTML5 site and a PDF](./about-this-build/dita-sample.md), built from 7 DITA topics. A new article compares [DITA with Markdown](./articles/dita-vs-markdown.md). ([pull request 20](https://github.com/134ch/portfolio-bachwidy-site/pull/20))
- **MCP server.** AI clients can read the docs through a read-only [MCP server](./mcp/index.md) at `/mcp`, with a setup guide and a tool reference. Diagrams were added across the docs. ([pull request 16](https://github.com/134ch/portfolio-bachwidy-site/pull/16))
- **Roadmap.** The full build plan, Phases 0 to 7, is now a [page on this site](./about-this-build/roadmap.md). ([pull request 15](https://github.com/134ch/portfolio-bachwidy-site/pull/15))

## 6 Dec 2026

- **Public API.** Every page can be listed, searched and read as JSON through the read-only [API](./api/index.md), with a quickstart, a reference, an error guide and an OpenAPI file. ([pull request 13](https://github.com/134ch/portfolio-bachwidy-site/pull/13))
- **Writing index, services and contact.** One page lists [all writing and sites](./writing-and-sites.md), with new [services](./services.md) and [contact](./contact.md) pages. ([pull request 12](https://github.com/134ch/portfolio-bachwidy-site/pull/12))

## 2 Dec 2026

- **First content.** Case studies, guides, articles and page templates, organized by content type. ([pull request 11](https://github.com/134ch/portfolio-bachwidy-site/pull/11))

## 30 Nov 2026

- **Job listings research.** A [research page](./research/technical-writer-tools-2026.md) on which docs tools job listings ask for, with an interactive listings explorer. ([pull request 8](https://github.com/134ch/portfolio-bachwidy-site/pull/8), [pull request 9](https://github.com/134ch/portfolio-bachwidy-site/pull/9))

## 27 Nov 2026

- **Site launch.** The site went live at `docs.bachwidy.site`, built with Docusaurus and hosted on Cloudflare. ([pull request 1](https://github.com/134ch/portfolio-bachwidy-site/pull/1) to [pull request 7](https://github.com/134ch/portfolio-bachwidy-site/pull/7))
