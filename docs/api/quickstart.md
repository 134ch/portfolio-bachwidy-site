---
title: "Quickstart: read the site through the API"
sidebar_label: Quickstart
sidebar_position: 2
description: Read the docs.bachwidy.site API with curl in 3 steps, from listing pages to reading one page's Markdown.
---

In about 5 minutes, you list the pages of this site, find a page by searching, and read that page's Markdown, using `curl` and the public API. You need no account or key.

## Before you start

You need:

- A Unix shell with `curl`: the terminal on macOS or Linux, or WSL on Windows. The commands use single quotes and `head`, so they don't run as written in Command Prompt or PowerShell.
- `jq`, to pull fields out of the JSON. Every command that reads data pipes its output to `jq`, so each one fails if `jq` is missing. Install it from the [jq download page](https://jqlang.org/download/). To skip `jq` in steps 1 and 2, delete the `| jq ...` part of the command to see the full JSON response. Step 3 needs `jq` to extract the page's Markdown.

Every request goes to `https://docs.bachwidy.site`, and every API path starts with `/api/v1`.

Every `curl` command uses `-sS`: `-s` hides the progress bar so `jq` gets clean input, and `-S` still prints an error if the request fails, for example when the address has a typo or you are offline.

The example outputs show the site on 11 Dec 2026. The version, the page counts and the search results can differ when you run the commands, because the site keeps changing.

## 1. Check that the API answers

Request the API index:

```bash
curl -sS https://docs.bachwidy.site/api/v1 | jq '.version, .endpoints[].path'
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

Check: if the command prints nothing, `null`, or a line that starts with `jq: error`, the response was not the API index, and `jq` hides what it was. Run the command again without `| jq ...` to see the raw response:

- A `curl:` error line, such as `Could not resolve host`, means the request never left your machine or never found the server. Check the address and your connection.
- A JSON error with the code `not_found` means the request reached the API, but nothing is served at that path. Look for a typo after `/api/v1`, or a missing `/v1`: `/api/pages` returns this error.
- An HTML page means the path is outside the API. Every API path starts with `/api/v1`.
- No output at all from `/api` means the API redirected you to `/api/v1`. Request `/api/v1` directly, or add `-L` so `curl` follows the redirect.

## 2. List the pages in one section

List the decision records, which live in the `adr` section:

```bash
curl -sS "https://docs.bachwidy.site/api/v1/pages?section=adr" | jq '.count, .pages[].id'
```

You should see the number of pages in the section, then one id per line, in alphabetical order:

```text
13
"adr.confluence-pattern"
"adr.dita-sample-with-dita-ot"
"adr.docusaurus"
...
```

The count includes `adr.index`, the section's index page, which lists the other decision records. The id is what you use to read a page in step 3.

Check: the count matches the number of ids printed. To see every section you can filter by, and how many pages each holds, request the sections list:

```bash
curl -sS https://docs.bachwidy.site/api/v1/sections | jq -c '.sections[] | {id, page_count}'
```

You should see one line per section, with the `adr` count matching the count above:

```text
{"id":"site","page_count":6}
{"id":"case-studies","page_count":1}
...
{"id":"adr","page_count":13}
{"id":"build-log","page_count":18}
```

## 3. Search, then read a page

Search for pages about Vale, the prose linter this site uses:

```bash
curl -sS "https://docs.bachwidy.site/api/v1/search?q=vale&limit=3" | jq '.results[] | {id, title}'
```

You should see up to 3 results, best match first. A match in a page title ranks highest, so the first result is the decision record about Vale:

```text
{
  "id": "adr.vale-microsoft-base",
  "title": "ADR-0004: Use the Microsoft style as the Vale base"
}
...
```

Read that page by its id. The page's Markdown sits in the `page.markdown` field:

```bash
curl -sS https://docs.bachwidy.site/api/v1/pages/adr.vale-microsoft-base | jq -r '.page.markdown' | head -n 20
```

You should see the first 20 lines of the page's Markdown, starting with one line that gives its status, its date and who made the decision. If your first search result has a different id, use that id in this command and the next one.

The Markdown excludes the frontmatter. The rest of the page lives in other fields of `page`, such as `page.title`, `page.summary`, `page.headings` and `page.url`. To list them all:

```bash
curl -sS https://docs.bachwidy.site/api/v1/pages/adr.vale-microsoft-base | jq -c '.page | keys'
```

You should see the 11 field names, in alphabetical order:

```text
["edit_url","headings","id","links_to","markdown","section","source_path","summary","title","type","url"]
```

Check: if the id is wrong, you get a `page_not_found` error, not the `not_found` error from step 1. The path is right, but no page has that id. For example, this request uses a slash instead of a dot:

```bash
curl -sS https://docs.bachwidy.site/api/v1/pages/adr/vale
```

It returns:

```json
{
  "error": {
    "status": 404,
    "code": "page_not_found",
    "message": "No page has the id \"adr/vale\". List ids with GET /api/v1/pages."
  }
}
```

Copy the id exactly as step 2 or the search printed it, with dots and the full name.

## What you did

You read this site through its API: you listed pages, filtered them by section, searched them, and read one page's Markdown. Anything you can read on the website, you can now read from a script in the same way.

When you call the API from a script, send a `User-Agent` header that names your script, such as `my-script/1.0`. Cloudflare, which hosts the site, rejects some default client names with `403 Forbidden` before the request reaches the API. Python's built-in `urllib` is one of them; `curl`, Node.js `fetch` and most HTTP libraries work as they are. [Errors and limits](./errors.md#403-forbidden-from-cloudflare) has the details.

## Next steps

- [API reference](./reference.md): every parameter and response field, and how search ranks results.
- [Errors and limits](./errors.md): what each error means, and the rate limit.
- [Test the API with Bruno](./test-with-bruno.md): run the full test collection.
