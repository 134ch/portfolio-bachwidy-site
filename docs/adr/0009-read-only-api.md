---
title: "ADR-0009: Serve a read-only API from the same build as the site"
sidebar_label: "ADR-0009: Read-only API"
sidebar_position: 10
---

**Status:** Accepted. **Date:** 6 Dec 2026. **Decided by:** Claude, during Phase 3, for Bach to review.

## Context

Phase 3 of the build plan adds a read-only API at `/api/v1/` with reference docs: an OpenAPI file that lints clean, a quickstart, an endpoint reference, an error guide, and a Postman or Bruno collection that passes against the live API. The [plan review](../about-this-build/docs-plan.md) also asked for a build step that turns Markdown into API data, plus rate limiting and caching, because the API is public.

The site already runs on one Cloudflare Worker with static assets ([ADR-0002](./0002-hosting.md)), chosen partly so the same deployment could serve an API later. Until now the Worker had no code: every request was a static file.

## Options considered

| Option | For | Against |
| --- | --- | --- |
| Static JSON files only, no Worker code | Nothing runs per request; no limits to manage | No query filters or search; no JSON errors (a missing file returns the HTML 404 page); file names end in `.json` |
| Worker code bundles all page data | One request reads memory only | The data grows with every page and is rebuilt into the script on each deploy |
| Worker code for `/api/*` only, reading JSON files built next to the site through the assets binding | Filters, search, JSON errors, CORS, caching and a rate limit; the data stays outside the script; every other path stays a free static request | One more file to maintain, and API requests count toward the Workers Free request allowance |
| Docusaurus OpenAPI plugin for the reference | Generated reference pages | Pulls MDX into a site that uses plain Markdown ([ADR-0001](./0001-docusaurus.md)) |

## Decision

- `scripts/build-api-data.mjs` runs after `docusaurus build`. It reads the page metadata Docusaurus writes to `.docusaurus/`, so ids, titles and URLs match the site exactly, and writes JSON to `build/api-data/v1/`.
- `worker/index.js` runs first only for `/api`, `/api/*` and `/api-data/*` (`run_worker_first` in `wrangler.jsonc`). It serves 5 `GET` endpoints, returns JSON errors with stable codes, sends CORS and `Cache-Control` headers, hides the raw data files, and limits each IP address to 60 requests a minute with the Workers rate limiting binding.
- `api/openapi.yaml` describes the API in OpenAPI 3.1 and is linted with Redocly CLI's recommended rules.
- Bruno, not Postman, holds the test collection, because Bruno stores each request as a plain text file in the repository and runs from the command line without an account.
- The reference is hand-written Markdown, so it follows the [style guide](../about-this-build/style-guide.md) and passes the same checks as every other page.

## Consequences

- The **Build site** job now lints the spec, starts the Worker on the runner with `wrangler dev`, and runs the Bruno collection against the pull request's own build. A broken endpoint fails the pull request.
- A daily workflow runs the same collection against production.
- Page ids follow Docusaurus ids, so ADR ids lose their number prefix (`adr.docusaurus`). Renaming a file changes its id, the same way it changes its URL.
- Only API requests run Worker code. If the Workers Free allowance of daily requests runs out, API requests get `429` from Cloudflare while the website keeps working.
- The same data and Worker can serve the MCP server in Phase 4.

## Related pages

- [API overview](../api/index.md): what the API serves and how it is tested.
- [Build log, 6 Dec 2026, Phase 3](../build-log/2026-12-06-phase-3-api.md): the session that built it.
