---
title: "Quickstart: read the site through the API"
sidebar_label: Quickstart
sidebar_position: 2
description: Make your first 3 requests to the docs.bachwidy.site API with curl, from listing pages to reading one page's Markdown.
---

In about 5 minutes, you list the pages of this site, find a page by searching, and read that page's Markdown, using `curl` and the public API. You need no account or key.

## Before you start

You need a terminal with `curl`. It ships with macOS, Linux and Windows 10 or later.

The examples pipe output to `jq` to make it readable. `jq` is optional; without it you see the same JSON on one line. Install it from the [jq download page](https://jqlang.org/download/) if you want it.

## 1. Check that the API answers

Request the API index:

```bash
curl -s https://docs.bachwidy.site/api/v1 | jq '.version, .endpoints[].path'
```

You should see the version and the 5 endpoint paths:

```text
"1.0.0"
"/api/v1/pages"
"/api/v1/pages/{id}"
"/api/v1/sections"
"/api/v1/search"
"/api/v1/openapi.yaml"
```

Check: if you get an HTML page instead of JSON, look for a typo in the address. Every API address starts with `/api/v1`.

## 2. List the pages in one section

List the decision records, which live in the `adr` section:

```bash
curl -s "https://docs.bachwidy.site/api/v1/pages?section=adr" | jq '.count, .pages[].id'
```

You should see a count followed by page ids such as `"adr.docusaurus"` and `"adr.hosting"`. The id is what you use to read a page in step 3.

Check: the count matches the number of ids printed. To see every section you can filter by, request `/api/v1/sections`.

## 3. Search, then read a page

Search for pages about Vale, the prose linter this site uses:

```bash
curl -s "https://docs.bachwidy.site/api/v1/search?q=vale&limit=3" | jq '.results[] | {id, title}'
```

You should see up to 3 results, best match first. Copy the `id` of the first result and read that page:

```bash
curl -s https://docs.bachwidy.site/api/v1/pages/guides.run-docs-checks-locally | jq -r '.page.markdown' | head -20
```

You should see the first 20 lines of the page's Markdown, starting with its opening sentence. The frontmatter is not included; the title and summary are separate fields.

Check: if you get `{"error": {"code": "page_not_found", ...}}`, the id has a typo. Ids use dots, not slashes.

## What you did

You read this site through its API: you listed pages, filtered them by section, searched them, and read one page's Markdown. Anything you can read on the website, you can now read from a script in the same way.

## Next steps

- [API reference](./reference.md): every parameter and response field.
- [Errors and limits](./errors.md): what each error means, and the rate limit.
- [Test the API with Bruno](./test-with-bruno.md): run the full test collection.
