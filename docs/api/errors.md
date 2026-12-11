---
title: Errors and limits
sidebar_position: 4
description: Every error the docs.bachwidy.site API returns, what causes it and how to fix it, plus the rate limit and caching rules.
---

When a request fails, the API returns an HTTP error status and a JSON body that says what went wrong and how to fix it. Check the `code` field in your code; it never changes, while the `message` wording can.

## Error format

Every error has the same shape:

```json
{
  "error": {
    "status": 404,
    "code": "page_not_found",
    "message": "No page has the id \"tools-ranking\". List ids with GET /api/v1/pages."
  }
}
```

Errors are sent with `Cache-Control: no-store`, so a fixed request is never answered from a cached error.

## Error codes

| Status | Code | When |
| --- | --- | --- |
| 400 | `invalid_parameter` | A query parameter is missing or out of range |
| 404 | `page_not_found` | No page has the id you asked for |
| 404 | `not_found` | Nothing is served at that address |
| 405 | `method_not_allowed` | You used a method other than `GET`, `HEAD` or `OPTIONS` |
| 429 | `rate_limited` | Your IP address sent more than 60 requests in a minute |
| 500 | `internal_error` | Something failed on the server |

### `invalid_parameter`

The message names the parameter and the values it accepts. It happens when:

- `section` or `type` on `GET /pages` is not one of the listed values. The message lists the allowed values.
- `q` on `GET /search` is missing or shorter than 2 characters.
- `limit` on `GET /search` is not a whole number from 1 to 50.

Fix the parameter and send the request again.

### `page_not_found`

The id in `GET /pages/{id}` matches no page. The usual causes are slashes instead of dots (`research/regions` instead of `research.regions`) or a number prefix (`adr.0001-docusaurus` instead of `adr.docusaurus`). Get the exact ids from `GET /pages`.

### `not_found`

The address is not an API endpoint. Check for a typo, a missing `/v1`, or an extra path segment. `GET /api/v1` lists every endpoint. A request to `/api` redirects to `/api/v1`.

### `method_not_allowed`

The API is read-only. The response has an `Allow: GET, HEAD, OPTIONS` header. To suggest a change to a page, open a pull request on [GitHub](https://github.com/134ch/portfolio-bachwidy-site) instead.

### `rate_limited`

Wait for the number of seconds in the `Retry-After` header, then retry. See [Rate limit](#rate-limit).

### `internal_error`

Retry once after a few seconds. If it keeps happening, [open a GitHub issue](https://github.com/134ch/portfolio-bachwidy-site/issues) with the request you sent and the time.

## 403 Forbidden from Cloudflare

A `403 Forbidden` response with a short plain-text body, not JSON, comes from Cloudflare, which hosts the site, not from the API. Cloudflare rejects some requests before they reach the API, based on the client's `User-Agent` header.

On 11 Dec 2026, Python's built-in `urllib` with its default `User-Agent` (`Python-urllib/3.x`) got `403`, while `curl`, Node.js `fetch` and Python with a custom `User-Agent` got `200`. To fix it, send a `User-Agent` that names your client:

```python
import urllib.request

request = urllib.request.Request(
    "https://docs.bachwidy.site/api/v1",
    headers={"User-Agent": "my-script/1.0"},
)
print(urllib.request.urlopen(request).status)  # 200
```

## Rate limit

Each IP address can send 60 requests a minute. Cloudflare counts requests separately in each of its locations, so the limit is approximate: you may get a few more requests before it applies.

When you reach the limit, the API returns `429` with `Retry-After: 60`. A client that reads many pages should:

1. Cache responses for at least 5 minutes, as `Cache-Control` allows.
2. Use `GET /pages` once for summaries instead of requesting each page to find what it needs.
3. On `429`, wait for `Retry-After` seconds before the next request.

## Caching

Successful responses carry `Cache-Control: public, max-age=300`. The data changes only when the site is deployed, so a 5-minute-old copy is at most 5 minutes behind a deploy. The `generated_at` field in list responses tells you which build you are reading.

## Related pages

- [API reference](./reference.md): the endpoints and their parameters.
- [Quickstart](./quickstart.md): a working example of each common request.
