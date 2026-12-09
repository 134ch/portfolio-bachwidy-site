---
title: What the MCP server is and why it exists
sidebar_label: Overview
sidebar_position: 1
description: What the Model Context Protocol is, what the docs.bachwidy.site MCP server lets an AI assistant do, and how it relates to the API.
---

The docs.bachwidy.site MCP server lets an AI assistant, such as Claude or Cursor, search and read this site as a set of tools, so the assistant can answer questions from the pages instead of guessing. It is read-only, needs no key, and lives at `https://docs.bachwidy.site/mcp`.

## What MCP is

The Model Context Protocol (MCP) is an open standard for connecting AI applications to outside data and tools. An MCP server describes what it offers as **tools**: each tool has a name, a plain-language description and a JSON Schema for its inputs. An MCP client, built into an app like Claude Code, reads that list and lets the model call a tool when a question needs it.

Without MCP, an assistant that wants to read this site has to fetch HTML pages and guess at their structure. With MCP, it asks for `search_pages` with a query and gets back ranked results with ids and URLs, then calls `get_page` for the Markdown of the best match.

## How a question becomes an answer

The diagram shows one question from a reader, through the assistant and the MCP server, to an answer that cites a page.

```mermaid
sequenceDiagram
    actor Reader
    participant Assistant as AI assistant (MCP client)
    participant Server as docs.bachwidy.site/mcp
    Reader->>Assistant: How is this site's API tested?
    Assistant->>Server: tools/call search_pages {query: "api tested"}
    Server-->>Assistant: Ranked pages with ids and URLs
    Assistant->>Server: tools/call get_page {id: "api.test-with-bruno"}
    Server-->>Assistant: The page's Markdown and headings
    Assistant-->>Reader: Answer, with a link to the page
```

## What the server offers

The server has 4 tools, all read-only. The [tool reference](./tools.md) lists every input and output.

| Tool | Use it to |
| --- | --- |
| `search_pages` | Find pages that contain one or more words |
| `get_page` | Read one page in full: Markdown, headings and the pages it links to |
| `list_pages` | List every page, or the pages in one section or of one content type |
| `list_sections` | See the sections of the site and how many pages each holds |

Each tool is marked read-only and idempotent, so a client can call it without asking you to confirm.

## How it relates to the API

The MCP server and the [read-only API](../api/index.md) are 2 doors into the same data. Both come from the same build and run in the same Cloudflare Worker, so a page can't be in one and missing from the other.

```mermaid
flowchart LR
    md["Markdown files in docs/"] --> build["npm run build"]
    build --> html["Static site<br/>docs.bachwidy.site/docs/..."]
    build --> data["Page data as JSON<br/>build/api-data/v1/"]
    data --> worker["Cloudflare Worker"]
    worker --> api["REST API<br/>/api/v1 (GET)"]
    worker --> mcp["MCP server<br/>/mcp (POST, JSON-RPC)"]
    api --> scripts["Scripts and tools<br/>curl, Bruno"]
    mcp --> ai["AI assistants<br/>Claude, Cursor, MCP Inspector"]
```

Use the API when you write code that knows what it wants. Use the MCP server when an assistant decides what to read based on a person's question.

## Protocol versions

MCP changed shape in its 2026-07-28 revision: requests no longer start with an `initialize` handshake, and each request carries its protocol version instead. Many clients still speak the earlier, handshake-based versions, so this server speaks both:

| Era | Versions | How a client starts |
| --- | --- | --- |
| Modern | 2026-07-28 | Any request, with the version in `_meta` and the `MCP-Protocol-Version` header. `server/discover` lists what the server supports |
| Legacy | 2025-11-25, 2025-06-18, 2025-03-26 | `initialize`, then `notifications/initialized`, then tool calls |

The server keeps no sessions in either era. Every request is answered on its own, in one JSON response. [ADR-0010](../adr/0010-read-only-mcp-server.md) explains this choice.

## Limits

The MCP server shares the API's limit of **60 requests a minute** per IP address. Past that, a request gets HTTP `429` and a `Retry-After` header. One question usually takes 2 or 3 tool calls.

## Related pages

- [Connect an AI assistant to the MCP server](./connect.md): set it up in Claude Code, Claude, Cursor or MCP Inspector.
- [MCP tool reference](./tools.md): every tool, input and error.
- [API overview](../api/index.md): the same data over plain HTTP.
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28): the standard this server follows, revision 2026-07-28.
