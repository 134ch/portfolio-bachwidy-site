---
title: MCP tool reference
sidebar_label: Tool reference
sidebar_position: 3
description: Every tool of the docs.bachwidy.site MCP server, with inputs, outputs, examples and errors.
---

The MCP server at `https://docs.bachwidy.site/mcp` has 4 read-only tools. This page lists each tool's inputs and output, the protocol methods the server answers, and its errors.

## Endpoint

| Item | Value |
| --- | --- |
| URL | `https://docs.bachwidy.site/mcp` |
| Transport | Streamable HTTP. Each JSON-RPC message is one `POST`; each answer is one JSON object |
| Protocol versions | `2026-07-28` (modern), `2025-11-25`, `2025-06-18`, `2025-03-26` (legacy) |
| Authentication | None |
| Sessions | None. The server sends no `Mcp-Session-Id` and ignores one if sent |
| Rate limit | 60 requests a minute per IP address, shared with the [API](../api/index.md) |
| Server name | `docs-bachwidy-site`, version `1.0.0` |

## Tools

Every tool returns its result twice: as `structuredContent`, a JSON object, and as one `text` content block holding the same JSON. Every tool has the annotations `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true` and `openWorldHint: false`.

Page ids are the same as in the API: the page's path under `docs/`, with `/` replaced by `.`, for example `api.quickstart`.

### `search_pages`

Finds pages that contain every word of the query in their title, summary or text, ranked best first. A word in the title scores 10, in the summary 4, and each hit in the text 1, up to 10.

| Input | Type | Required | Description |
| --- | --- | --- | --- |
| `query` | string | Yes | One or more words, at least 2 characters in total |
| `limit` | integer | No | The most results to return, 1 to 50. Default 10 |

Output: `query`, `count` (all matches, before `limit`) and `results`, each with `id`, `title`, `url`, `score` and `snippet`.

This example is the call `search_pages` with `query` set to `bruno` and `limit` set to 1, on 9 Dec 2026. Counts and scores change as pages are added.

```json
{
  "query": "bruno",
  "count": 12,
  "results": [
    {
      "id": "api.test-with-bruno",
      "title": "Test the API with Bruno",
      "url": "https://docs.bachwidy.site/docs/api/test-with-bruno",
      "score": 19,
      "snippet": "...a copy running on your machine. The collection lives in api/bruno/ in the repository..."
    }
  ]
}
```

### `get_page`

Reads one page in full.

| Input | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | Yes | The page id, for example `api.quickstart` |

Output: a `page` object with `id`, `title`, `summary`, `section`, `type`, `url`, `source_path`, `edit_url`, `headings`, `links_to` (ids of the pages it links to) and `markdown`. The fields match `GET /api/v1/pages/{id}` in the [API reference](../api/reference.md).

### `list_pages`

Lists pages with their id, title, summary, section, type and URL.

| Input | Type | Required | Description |
| --- | --- | --- | --- |
| `section` | string | No | One of `about-this-build`, `adr`, `api`, `articles`, `build-log`, `case-studies`, `guides`, `mcp`, `research`, `site` |
| `type` | string | No | One of `article`, `build-log`, `case-study`, `decision-record`, `explanation`, `how-to`, `reference`, `template` |

Output: `count`, `generated_at` (when the data was built) and `pages`.

### `list_sections`

Lists the sections of the site. It takes no input.

Output: `count`, `generated_at` and `sections`, each with `id`, `label` and `page_count`.

## Protocol methods

| Method | Era | Result |
| --- | --- | --- |
| `server/discover` | Modern | Supported versions, capabilities (`tools`), instructions for the model, server name, and a cache hint of 5 minutes |
| `initialize` | Legacy | The negotiated version: the client's version if the server supports it, otherwise `2025-11-25` |
| `notifications/initialized` and other notifications | Both | HTTP `202` with no body |
| `ping` | Legacy | An empty result |
| `tools/list` | Both | The 4 tools, sorted by name |
| `tools/call` | Both | The tool's result |

A request is modern when `params._meta` holds `io.modelcontextprotocol/protocolVersion`. A modern request must also send these headers, with values that match the body:

| Header | Value |
| --- | --- |
| `MCP-Protocol-Version` | The version in `_meta`, for example `2026-07-28` |
| `Mcp-Method` | The JSON-RPC method, for example `tools/call` |
| `Mcp-Name` | The tool name, on `tools/call` only |

This modern request calls `search_pages`:

```bash
curl -s https://docs.bachwidy.site/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -H 'MCP-Protocol-Version: 2026-07-28' \
  -H 'Mcp-Method: tools/call' \
  -H 'Mcp-Name: search_pages' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_pages","arguments":{"query":"vale","limit":2},"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28"}}}'
```

## Errors

A tool that gets a bad input, such as an unknown page id, returns a normal result with `isError: true` and a message in its text, so the model can read the message and try again. Protocol errors are JSON-RPC errors:

| HTTP status | Code | When |
| --- | --- | --- |
| 400 | `-32700` | The body is not valid JSON |
| 400 | `-32600` | The body is not one JSON-RPC request, or it is a batch |
| 400 or 200 | `-32602` | `tools/call` names a tool that does not exist (400 for modern requests, 200 for legacy) |
| 404 or 200 | `-32601` | The method does not exist (404 for modern requests, 200 for legacy) |
| 400 | `-32020` | A modern request is missing a required header, or a header does not match the body |
| 400 | `-32022` | A modern request asks for a protocol version the server does not support. `error.data.supported` lists the versions it does |
| 403 | `-32000` | The request came from a browser page on a site that is not allowed |
| 405 | `-32000` | The request used `GET` or `DELETE`. Only `POST` and `OPTIONS` are accepted |
| 429 | `-32000` | More than 60 requests a minute from one IP address |

## Related pages

- [What the MCP server is and why it exists](./index.md): the overview and the 2 protocol eras.
- [Connect an AI assistant](./connect.md): set up a client.
- [ADR-0010](../adr/0010-read-only-mcp-server.md): why the server is built this way.
- [API reference](../api/reference.md): the same data over REST.
