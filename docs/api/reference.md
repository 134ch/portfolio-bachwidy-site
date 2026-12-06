---
title: API reference
sidebar_label: Reference
sidebar_position: 3
description: Every endpoint, parameter and response field of the docs.bachwidy.site API v1.
---

This page describes every endpoint of version 1 of the API. The machine-readable description is the [OpenAPI 3.1 file](pathname:///api/v1/openapi.yaml), which Redocly CLI lints on every pull request. A Bruno collection checks that the API behaves as this page says, on every pull request and daily against production.

Base URL: `https://docs.bachwidy.site/api/v1`

All endpoints accept `GET` and `HEAD`, return JSON in UTF-8, and allow requests from any origin. No authentication is needed.

## `GET /`

Returns the API name, version, links to this documentation and the OpenAPI file, and the list of endpoints.

```bash
curl -s https://docs.bachwidy.site/api/v1
```

| Field | Type | Description |
| --- | --- | --- |
| `name` | string | The API name |
| `version` | string | The API version, `1.0.0` |
| `description` | string | One sentence on what the API serves |
| `documentation` | string | The address of these docs |
| `openapi` | string | The address of the OpenAPI file |
| `endpoints` | array | One object per endpoint, with `method`, `path` and `description` |

## `GET /pages`

Returns a summary of every page, sorted by id.

| Query parameter | Required | Description |
| --- | --- | --- |
| `section` | No | Return only pages in this section. One of: `site`, `case-studies`, `guides`, `articles`, `research`, `api`, `about-this-build`, `adr`, `build-log` |
| `type` | No | Return only pages of this content type. One of: `explanation`, `tutorial`, `reference`, `how-to`, `case-study`, `article`, `decision-record`, `build-log`, `template` |

You can combine both filters. A value outside the lists returns [`400 invalid_parameter`](./errors.md#invalid_parameter).

```bash
curl -s "https://docs.bachwidy.site/api/v1/pages?section=research&type=reference"
```

| Field | Type | Description |
| --- | --- | --- |
| `count` | integer | The number of pages returned |
| `generated_at` | string | When the data was built, in ISO 8601 UTC |
| `pages` | array | One [page summary](#page-summary) per page |

### Page summary

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | The page id, used by `GET /pages/{id}` |
| `title` | string | The page title |
| `summary` | string | The page description, or its first paragraph if it has none |
| `section` | string | The section the page belongs to |
| `type` | string | The page's content type |
| `url` | string | The page on the website |

A page id is the page's path under `docs/` with dots in place of slashes, without the number prefixes the site drops from URLs. For example, `docs/adr/0001-docusaurus.md` has the id `adr.docusaurus`.

## `GET /pages/{id}`

Returns one page in full. The response has one field, `page`, which holds every [page summary](#page-summary) field plus these:

| Field | Type | Description |
| --- | --- | --- |
| `source_path` | string | The Markdown file in the repository |
| `edit_url` | string | The same file on GitHub |
| `headings` | array | Level 2 and level 3 headings in order, each with `level` and `text` |
| `links_to` | array | Ids of the other pages this page links to |
| `markdown` | string | The page body in Markdown, without frontmatter |

```bash
curl -s https://docs.bachwidy.site/api/v1/pages/research.tools-ranking
```

An unknown id returns [`404 page_not_found`](./errors.md#page_not_found).

## `GET /sections`

Returns each section with its label and page count.

| Field | Type | Description |
| --- | --- | --- |
| `count` | integer | The number of sections |
| `generated_at` | string | When the data was built |
| `sections` | array | One object per section, with `id`, `label` and `page_count` |

## `GET /search`

Returns the pages that contain every word in `q`, best match first.

| Query parameter | Required | Description |
| --- | --- | --- |
| `q` | Yes | One or more words separated by spaces, at least 2 characters in total |
| `limit` | No | The most results to return, from 1 to 50. Default 10 |

Matching ignores case and also matches inside longer words, so `lint` finds pages that mention markdownlint. A word in the title scores 10, a word in the summary scores 4, and each time the word appears in the text adds 1, up to 10 per word.

```bash
curl -s "https://docs.bachwidy.site/api/v1/search?q=branch%20protection&limit=5"
```

| Field | Type | Description |
| --- | --- | --- |
| `query` | string | The search as received |
| `count` | integer | All matches, before `limit` is applied |
| `results` | array | Up to `limit` results, each with `id`, `title`, `url`, `score` and `snippet` |

`snippet` holds about 160 characters of text around the first word of the query. Compare `score` values only within one response.

## `GET /openapi.yaml`

Returns the OpenAPI 3.1 description of the API as `application/yaml`. Import it into Postman, Bruno or Swagger UI to explore the API.

## Response headers

| Header | Value | Meaning |
| --- | --- | --- |
| `Content-Type` | `application/json; charset=utf-8` | Every response except the OpenAPI file |
| `Cache-Control` | `public, max-age=300` on success, `no-store` on errors | Successful responses can be cached for 5 minutes |
| `Access-Control-Allow-Origin` | `*` | Browsers can call the API from any site |
| `Retry-After` | `60` | Sent with `429` only |

## Related pages

- [Quickstart](./quickstart.md): your first 3 requests.
- [Errors and limits](./errors.md): every error code.
- [API overview](./index.md): how the API is built and tested.
