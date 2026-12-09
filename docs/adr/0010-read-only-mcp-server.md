---
title: "ADR-0010: Serve a read-only, stateless MCP server from the API's Worker"
sidebar_label: "ADR-0010: Read-only MCP server"
sidebar_position: 11
---

**Status:** Accepted. **Date:** 9 Dec 2026. **Decided by:** Claude, during Phase 4, for Bach to review.

## Context

Phase 4 of the [roadmap](../about-this-build/roadmap.md) adds a read-only MCP server at `/mcp`, with a setup guide, a tool reference and an explanation of MCP. It is done when MCP Inspector lists and calls every tool and each documented step was followed and checked.

[ADR-0009](./0009-read-only-api.md) already built page data as JSON next to the site and serves it from a Worker. The MCP server needs the same data.

MCP changed in its 2026-07-28 revision: no `initialize` handshake, no sessions, the version on every request, new required headers and a required `server/discover` method. In December 2026, many clients still speak the earlier versions.

## Options considered

| Option | For | Against |
| --- | --- | --- |
| A separate Worker for MCP | Isolated from the API | A second deploy, a second copy of the data or a cross-Worker call |
| The official TypeScript SDK in the same Worker | Protocol details handled by the SDK | A large dependency for 4 tools; tied to the SDK's support for each protocol revision; less code to show and explain |
| The `agents` package with a Durable Object | Sessions and server-to-client messages | Needs a Durable Object; this server has no state to keep |
| Hand-written JSON-RPC in the same Worker, stateless, both protocol eras | About 300 lines that are easy to read and document; no new dependency; works with old and new clients | The protocol code must be kept up to date by hand |

## Decision

- `worker/mcp.js` answers `POST /mcp` with JSON-RPC over Streamable HTTP. Each answer is one JSON object; the server opens no SSE streams and keeps no sessions.
- The server speaks both eras. A request with `io.modelcontextprotocol/protocolVersion` in `_meta` is served under 2026-07-28, with its header checks. Any other request is served under the legacy rules, starting with `initialize`.
- 4 tools mirror the API: `search_pages`, `get_page`, `list_pages`, `list_sections`. All are annotated read-only and idempotent.
- The code shared with the API (loading data and ranking search results) moved to `worker/data.js`.
- Browser requests are allowed only from this site, its preview addresses, `localhost` and `claude.ai`; others get `403`, as the specification requires to block DNS rebinding.
- The rate limit of 60 requests a minute per IP address is shared with the API.

## Consequences

- No new runtime dependency. `@docusaurus/theme-mermaid` was added in the same pull request for diagrams, which is unrelated to the server.
- The Bruno collection gains 3 MCP requests, so the **Build site** check and the daily production run test the server too.
- When MCP publishes a new revision, `worker/mcp.js` needs a manual update. The supported versions are listed in one constant.
- Legacy clients that need server-to-client requests, such as sampling, can't use them here. None of the 4 tools needs them.

## Related pages

- [What the MCP server is and why it exists](../mcp/index.md): the overview for readers.
- [MCP tool reference](../mcp/tools.md): the contract this decision produced.
- [Build log, 9 Dec 2026, Phase 4](../build-log/2026-12-09-phase-4-mcp.md): the session that built it.
