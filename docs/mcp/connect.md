---
title: Connect an AI assistant to the MCP server
sidebar_label: Connect a client
sidebar_position: 2
description: Add the docs.bachwidy.site MCP server to MCP Inspector, Claude Code, Claude or Cursor, then check that the 4 tools answer.
---

This guide connects an MCP client to `https://docs.bachwidy.site/mcp` and checks that it works. Pick the client you use; each section ends with a check. You need no account or key for the server itself.

## Before you start

Each client has its own requirements:

- **MCP Inspector:** Node.js 22 or later, for `npx`.
- **Claude Code:** Claude Code installed and signed in.
- **Claude (web or desktop):** a plan that allows custom connectors.
- **Cursor:** Cursor installed.

What was tested, and when, is listed in [What was tested](#what-was-tested) at the end.

## MCP Inspector

[MCP Inspector](https://github.com/modelcontextprotocol/inspector) is the official tool for calling an MCP server by hand. Use it first: if Inspector works, the server works, and any later problem is in the client's settings.

### From the command line

List the tools:

```bash
npx @modelcontextprotocol/inspector --cli https://docs.bachwidy.site/mcp \
  --transport http --method tools/list
```

You should see 4 tools: `get_page`, `list_pages`, `list_sections` and `search_pages`.

Call one:

```bash
npx @modelcontextprotocol/inspector --cli https://docs.bachwidy.site/mcp \
  --transport http --method tools/call \
  --tool-name search_pages --tool-arg query=bruno limit=1
```

Check: the reply holds a `structuredContent` object with `"query": "bruno"` and 1 result, `api.test-with-bruno`.

To try the newer protocol version, add `--protocol-era modern` to either command. The answer is the same, plus a `_meta` block that names the server.

### In the browser

1. Start the web interface with the server already filled in:

   ```bash
   npx @modelcontextprotocol/inspector --web --transport http \
     --server-url https://docs.bachwidy.site/mcp --protocol-era modern
   ```

2. Open the address it prints, which starts with `http://127.0.0.1:6274`.
3. Turn on the switch on the server card. The card shows **Connected** and the protocol version, and the **Messages** panel shows `server/discover` and `tools/list` calls.

   ![MCP Inspector showing the docs.bachwidy.site server card as Connected over Streamable HTTP with MCP 2026-07-28, and the Messages panel listing server/discover and tools/list calls marked complete](/img/mcp/inspector-connected.png)

4. Select **Tools**, then **Search pages**. The form shows the tool's inputs and its **READ-ONLY** and **IDEMPOTENT** labels.

   ![The Search pages tool form in MCP Inspector, with READ-ONLY and IDEMPOTENT labels, a required query field and a limit field set to 10](/img/mcp/inspector-search-pages-form.png)

5. Type `mcp server` in **query**, then select **Execute Tool**.

   ![MCP Inspector after running Search pages with a two-word query about the server: the Results panel shows a count of 9 and ranked results, starting with the Roadmap page](/img/mcp/inspector-search-pages-result.png)

Check: **Results** shows JSON with a `count` and a ranked `results` list, and the **Messages** panel shows a `tools/call` marked **COMPLETE**.

## Claude Code

Add the server for your user, so it works in every project:

```bash
claude mcp add --scope user --transport http docs-bachwidy https://docs.bachwidy.site/mcp
```

Check: run `claude mcp list`. The `docs-bachwidy` line ends with **Connected**. Then start Claude Code and ask "Search docs-bachwidy for pages about Vale". Claude asks to use `search_pages` the first time, then lists the pages it found.

To share the server with a project instead, use `--scope project`. Claude Code writes it to `.mcp.json` in the project folder and asks each person to approve it once.

## Claude (web or desktop)

1. Open **Settings**, then **Connectors**.
2. Select **Add custom connector**.
3. Enter the name `docs.bachwidy.site` and the URL `https://docs.bachwidy.site/mcp`. Leave the authentication settings empty.
4. Select **Add**.

Check: in a new chat, open the tools menu. `docs.bachwidy.site` is listed with 4 tools.

## Cursor

Add the server to `~/.cursor/mcp.json` for every project, or to `.cursor/mcp.json` for one project:

```json
{
  "mcpServers": {
    "docs-bachwidy": {
      "url": "https://docs.bachwidy.site/mcp"
    }
  }
}
```

Check: open **Cursor Settings**, then **MCP**. `docs-bachwidy` shows a green dot and 4 tools.

## If it doesn't connect

| What you see | Likely cause | What to do |
| --- | --- | --- |
| `405 Method Not Allowed` | The client opened the address with `GET`, the old SSE transport | Choose **Streamable HTTP** or `http` as the transport, not `sse` |
| `403` with "Origin ... is not allowed" | A browser page on another site sent the request | Use a desktop client or Inspector. Browser requests are allowed only from this site, `localhost` and `claude.ai` |
| `400` with code `-32020` | A modern client sent headers that don't match the request body | Update the client. The [tool reference](./tools.md#errors) lists every error |
| `429` | More than 60 requests in a minute from your IP address | Wait for the number of seconds in `Retry-After` |

## What was tested

| Client | Tested | Result |
| --- | --- | --- |
| MCP Inspector 2.18.0, command line, legacy and modern | 9 Dec 2026, against the Worker running locally with `wrangler dev` | All 4 tools listed and called |
| MCP Inspector 2.18.0, web, modern | 9 Dec 2026, locally | Connected; `search_pages` called; screenshots above |
| Claude Code 2.1.340 | 9 Dec 2026, locally | `claude mcp add` wrote the expected settings. A tool call from a chat was not run |
| Claude, Cursor | Not yet | Steps follow each app's documentation and need a person to check them |

The production address is tested once this page is live; the [Phase 4 build log](../build-log/2026-12-09-phase-4-mcp.md) records the result.

## Related pages

- [What the MCP server is and why it exists](./index.md): the overview.
- [MCP tool reference](./tools.md): every tool, input and error.
- [API quickstart](../api/quickstart.md): the same data with `curl`.
