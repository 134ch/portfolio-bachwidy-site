---
title: API overview
sidebar_label: Overview
sidebar_position: 1
description: What the read-only docs.bachwidy.site API serves, who it is for, and how it stays in step with the site.
---

The docs.bachwidy.site API gives you every page on this site as JSON, including its Markdown, so a script or an AI tool can read the site without scraping HTML. It is read-only, needs no key, and lives at `https://docs.bachwidy.site/api/v1`.

## What you can do with it

The API has 5 endpoints, all `GET`:

| Endpoint | Use it to |
| --- | --- |
| `/api/v1/pages` | List every page, or the pages in one section or of one content type |
| `/api/v1/pages/{id}` | Read one page in full: Markdown, headings and the pages it links to |
| `/api/v1/sections` | See the sections of the site and how many pages each holds |
| `/api/v1/search?q=` | Find pages that contain one or more words |
| `/api/v1/openapi.yaml` | Get the OpenAPI 3.1 description of the API |

The [API reference](./reference.md) lists every parameter and field, and the [quickstart](./quickstart.md) walks you through your first 3 requests.

## How it stays in step with the site

The API and the website come from the same Markdown files, in the same deploy.

```mermaid
flowchart LR
    md["Markdown files in docs/"] --> build["npm run build"]
    build --> html["Static pages"]
    build --> data["Page data as JSON"]
    data --> worker["Cloudflare Worker"]
    worker --> api["/api/v1"]
    worker --> mcp["/mcp"]
```

A build step reads the page metadata Docusaurus produces, turns each page into JSON, and ships it with the site. A small Cloudflare Worker serves that JSON under `/api/v1`; every other address on the site is a static file the Worker never touches.

This means a page can't be live on the site and missing from the API, or the other way round. The `generated_at` field in list responses says when the data was built.

## Limits

The API is free to use, within 2 limits:

- **60 requests a minute** per IP address. Past that, you get `429` and a `Retry-After` header.
- **5 minutes of caching** on successful responses. A change merged to the site reaches the API on the next deploy, and cached copies expire within 5 minutes after that.

[Errors and limits](./errors.md) explains every error the API returns and how to handle it.

## How the API is tested

Every pull request lints the OpenAPI file with Redocly CLI, starts the Worker on the CI runner, and runs a [Bruno](https://www.usebruno.com/) collection of 14 requests against it, 3 of them for the [MCP server](../mcp/index.md). The same collection runs against production once a day. [Test the API with Bruno](./test-with-bruno.md) shows how to run it yourself.

## Related pages

- [ADR-0009](../adr/0009-read-only-api.md): why the API is built this way.
- [All writing and sites](../writing-and-sites.md): the same content, for human readers.
- [MCP server](../mcp/index.md): the same data as tools for AI assistants.
