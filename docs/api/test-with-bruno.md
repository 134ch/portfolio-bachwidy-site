---
title: Test the API with Bruno
sidebar_label: Test with Bruno
sidebar_position: 5
description: How to run the Bruno collection that tests the docs.bachwidy.site API, against production or against a local Worker.
---

By following this guide, you run the same 14 requests and checks that test the API and the [MCP server](../mcp/index.md) on every pull request, against the live API or a copy running on your machine. The collection lives in `api/bruno/` in the repository.

## Prerequisites

- **Node.js 22** and the repository cloned, with `npm ci` run in its root. This installs the Bruno CLI (`bru`) and Wrangler.
- For the local run only: a finished `npm run build`, so the Worker has data to serve.

The [Bruno desktop app](https://www.usebruno.com/downloads) is optional. It opens the same `api/bruno/` folder if you prefer to send the requests one at a time.

## 1. Run the collection against production

From the repository root, run:

```bash
npm run test:api
```

This runs every request in `api/bruno/` with the `production` environment, whose `baseUrl` is `https://docs.bachwidy.site/api/v1` and whose `mcpUrl` is `https://docs.bachwidy.site/mcp`. Requests 12 to 14 test the MCP server.

You should see a summary that ends with `✓ PASS` and `14 (14 Passed)` requests. A failed check prints the request, the expected value and the value it got.

## 2. Run the collection against a local Worker

Start the Worker in one terminal. It serves the `build/` folder and the API, the same way Cloudflare does:

```bash
npm run dev:api
```

Wait for `Ready on http://127.0.0.1:8787`, then run the collection in a second terminal:

```bash
npm run test:api:local
```

You should see the same `✓ PASS` summary. Stop the Worker with `Ctrl+C` when you are done.

> [!TIP]
> If many requests fail with `429`, the local rate limiter has counted earlier runs. Restart `npm run dev:api` to reset it.

## 3. Add a test for a new endpoint

Each request is one `.bru` file. Copy the closest existing file, give it the next number, and change the `url`, the `assert` block and the `tests` block.

```text
meta {
  name: <Request name>
  type: http
  seq: <NEXT_NUMBER>
}

get {
  url: {{baseUrl}}/<PATH>
  body: none
  auth: none
}

assert {
  res.status: eq 200
}

tests {
  test("<what the response must show>", function() {
    expect(res.getBody().<FIELD>).to.equal(<VALUE>);
  });
}
```

Check response headers inside `tests` with `res.getHeader("<header-name>")`. Header names with hyphens don't work in the `assert` block.

## Related pages

- [API reference](./reference.md): what each request in the collection checks.
- [Run the documentation checks locally](../guides/run-docs-checks-locally.md): the other checks that run on every pull request.
