// Read-only MCP server for docs.bachwidy.site, served at /mcp (ADR-0010).
//
// Transport: Streamable HTTP, answered with one JSON object per POST and no
// sessions, so every request stands alone. It speaks both protocol eras:
//
// - Modern (2026-07-28): no handshake. Each request carries its protocol
//   version in params._meta and in the MCP-Protocol-Version header, plus the
//   Mcp-Method (and, for tools/call, Mcp-Name) header. server/discover is
//   required.
// - Legacy (2025-03-26 to 2025-11-25): the client opens with initialize, then
//   sends notifications/initialized, tools/list and tools/call.
//
// The tools read the same JSON as /api/v1 (worker/data.js). Nothing writes.

import {loadData, rankSearch} from './data.js';

const SERVER_INFO = {name: 'docs-bachwidy-site', title: 'docs.bachwidy.site', version: '1.0.0'};
const MODERN_VERSIONS = ['2026-07-28'];
const LEGACY_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const SUPPORTED_VERSIONS = [...MODERN_VERSIONS, ...LEGACY_VERSIONS];
const META_VERSION = 'io.modelcontextprotocol/protocolVersion';
const META_SERVER_INFO = 'io.modelcontextprotocol/serverInfo';
const LIST_TTL_MS = 300000; // Matches the API's 5-minute cache.

const INSTRUCTIONS =
  'Read-only access to the pages of docs.bachwidy.site, the documentation portfolio of Bach Widy. ' +
  'Use search_pages to find pages by keyword, list_pages to browse by section or type, and get_page to read one page as Markdown. ' +
  'Cite the page url when you quote a page.';

// Browsers send Origin; server-side clients usually do not. A request with an
// Origin outside this list gets 403, which blocks DNS rebinding from other sites.
const ALLOWED_ORIGINS = [
  /^https:\/\/docs\.bachwidy\.site$/,
  /^https:\/\/([a-z0-9-]+-)?portfolio-bachwidy-site\.[a-z0-9-]+\.workers\.dev$/,
  /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
  /^https:\/\/([a-z0-9-]+\.)?claude\.ai$/,
];

const SECTIONS = ['about-this-build', 'adr', 'api', 'articles', 'build-log', 'case-studies', 'guides', 'mcp', 'research', 'site'];
const TYPES = ['article', 'build-log', 'case-study', 'decision-record', 'explanation', 'how-to', 'reference', 'template'];

const READ_ONLY = {readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false};

// Sorted by name: the spec asks for a stable order so clients can cache the list.
const TOOLS = [
  {
    name: 'get_page',
    title: 'Get a page',
    description: 'Read one page in full: its Markdown, headings and the ids of the pages it links to. Get ids from list_pages or search_pages.',
    inputSchema: {
      type: 'object',
      properties: {
        id: {type: 'string', description: 'The page id, for example "api.quickstart" or "intro".'},
      },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: {title: 'Get a page', ...READ_ONLY},
  },
  {
    name: 'list_pages',
    title: 'List pages',
    description: 'List every page with its id, title, summary and URL. Filter by section, content type, or both.',
    inputSchema: {
      type: 'object',
      properties: {
        section: {type: 'string', enum: SECTIONS, description: 'Only pages in this section.'},
        type: {type: 'string', enum: TYPES, description: 'Only pages of this content type.'},
      },
      additionalProperties: false,
    },
    annotations: {title: 'List pages', ...READ_ONLY},
  },
  {
    name: 'list_sections',
    title: 'List sections',
    description: 'List the sections of the site and how many pages each holds.',
    inputSchema: {type: 'object', properties: {}, additionalProperties: false},
    annotations: {title: 'List sections', ...READ_ONLY},
  },
  {
    name: 'search_pages',
    title: 'Search pages',
    description: 'Find pages that contain every word of the query in their title, summary or text. Results are ranked, title matches first.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {type: 'string', minLength: 2, description: 'One or more words, at least 2 characters in total.'},
        limit: {type: 'integer', minimum: 1, maximum: 50, default: 10, description: 'The most results to return.'},
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: {title: 'Search pages', ...READ_ONLY},
  },
];

const BASE_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id, Authorization',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};

function reply(body, status = 200) {
  if (body === null) return new Response(null, {status, headers: BASE_HEADERS});
  return new Response(JSON.stringify(body) + '\n', {
    status,
    headers: {...BASE_HEADERS, 'Content-Type': 'application/json; charset=utf-8'},
  });
}

function rpcError(id, code, message, data, status) {
  const error = {code, message};
  if (data !== undefined) error.data = data;
  return reply({jsonrpc: '2.0', id: id ?? null, error}, status);
}

// Mcp-Name may be sent as =?base64?...?= when the name is not plain ASCII.
function decodeHeader(value) {
  const match = /^=\?base64\?(.*)\?=$/.exec(value ?? '');
  if (!match) return value;
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(match[1]), (c) => c.charCodeAt(0)));
  } catch {
    return null;
  }
}

function toolResult(value) {
  return {content: [{type: 'text', text: JSON.stringify(value, null, 2)}], structuredContent: value, isError: false};
}

function toolError(message) {
  return {content: [{type: 'text', text: message}], isError: true};
}

async function callTool(name, args, env, request) {
  if (args === null || typeof args !== 'object' || Array.isArray(args)) args = {};

  if (name === 'list_pages') {
    for (const key of ['section', 'type']) {
      const allowed = key === 'section' ? SECTIONS : TYPES;
      if (args[key] !== undefined && !allowed.includes(args[key])) {
        return toolError(`Unknown ${key} "${args[key]}". Allowed values: ${allowed.join(', ')}.`);
      }
    }
    const data = await loadData(env, request, '/pages.json');
    let pages = data.pages;
    if (args.section) pages = pages.filter((p) => p.section === args.section);
    if (args.type) pages = pages.filter((p) => p.type === args.type);
    return toolResult({count: pages.length, generated_at: data.generated_at, pages});
  }

  if (name === 'get_page') {
    const id = typeof args.id === 'string' ? args.id.trim() : '';
    const page = /^[a-z0-9][a-z0-9.-]*$/.test(id) ? await loadData(env, request, `/pages/${id}.json`) : null;
    if (!page) return toolError(`No page has the id "${id}". Call list_pages or search_pages to find ids.`);
    return toolResult({page});
  }

  if (name === 'list_sections') {
    const data = await loadData(env, request, '/sections.json');
    return toolResult({count: data.sections.length, generated_at: data.generated_at, sections: data.sections});
  }

  if (name === 'search_pages') {
    const query = typeof args.query === 'string' ? args.query.trim() : '';
    if (query.length < 2) return toolError('Add a query of at least 2 characters, for example "vale".');
    const limit = args.limit ?? 10;
    if (!Number.isInteger(limit) || limit < 1 || limit > 50) return toolError('limit must be a whole number from 1 to 50.');
    const data = await loadData(env, request, '/search.json');
    const results = rankSearch(data.pages, query);
    return toolResult({query, count: results.length, results: results.slice(0, limit)});
  }

  return null;
}

// Runs one method and returns its result, or {error} for a JSON-RPC error.
async function dispatch(method, params, modern, env, request) {
  const serverMeta = {[META_SERVER_INFO]: SERVER_INFO};

  if (method === 'server/discover') {
    return {
      resultType: 'complete',
      supportedVersions: SUPPORTED_VERSIONS,
      capabilities: {tools: {}},
      instructions: INSTRUCTIONS,
      ttlMs: LIST_TTL_MS,
      cacheScope: 'public',
      _meta: serverMeta,
    };
  }

  if (method === 'tools/list') {
    const result = {tools: TOOLS};
    return modern ? {resultType: 'complete', ...result, ttlMs: LIST_TTL_MS, cacheScope: 'public', _meta: serverMeta} : result;
  }

  if (method === 'tools/call') {
    const result = await callTool(params?.name, params?.arguments, env, request);
    if (!result) return {error: {code: -32602, message: `Unknown tool "${params?.name}". Call tools/list to see the tools.`}};
    return modern ? {resultType: 'complete', ...result, _meta: serverMeta} : result;
  }

  if (!modern && method === 'initialize') {
    const asked = params?.protocolVersion;
    return {
      protocolVersion: LEGACY_VERSIONS.includes(asked) ? asked : LEGACY_VERSIONS[0],
      capabilities: {tools: {}},
      serverInfo: SERVER_INFO,
      instructions: INSTRUCTIONS,
    };
  }

  if (!modern && method === 'ping') return {};

  return {error: {code: -32601, message: `Method not found: ${method}. This server has server/discover, tools/list and tools/call.`}};
}

export async function handleMcp(request, env) {
  const origin = request.headers.get('Origin');
  if (origin && !ALLOWED_ORIGINS.some((re) => re.test(origin))) {
    return rpcError(null, -32000, `Origin ${origin} is not allowed.`, undefined, 403);
  }

  if (request.method === 'OPTIONS') {
    return new Response(null, {status: 204, headers: {...BASE_HEADERS, 'Access-Control-Max-Age': '86400'}});
  }
  if (request.method !== 'POST') {
    // No GET stream and no sessions to DELETE: every answer comes back on the POST.
    return new Response(JSON.stringify({jsonrpc: '2.0', id: null, error: {code: -32000, message: 'Method not allowed. Send JSON-RPC messages with POST.'}}) + '\n', {
      status: 405,
      headers: {...BASE_HEADERS, 'Content-Type': 'application/json; charset=utf-8', Allow: 'POST, OPTIONS'},
    });
  }

  let message;
  try {
    message = await request.json();
  } catch {
    return rpcError(null, -32700, 'Parse error: the body is not valid JSON.', undefined, 400);
  }
  if (Array.isArray(message)) {
    return rpcError(null, -32600, 'Invalid request: send one JSON-RPC message per POST, not a batch.', undefined, 400);
  }
  if (!message || message.jsonrpc !== '2.0' || typeof message.method !== 'string') {
    // A JSON-RPC response from the client (no method) needs no answer.
    if (message && message.jsonrpc === '2.0' && ('result' in message || 'error' in message)) return reply(null, 202);
    return rpcError(message?.id, -32600, 'Invalid request: expected a JSON-RPC 2.0 request with a method.', undefined, 400);
  }

  const {id, method, params} = message;
  const isNotification = !('id' in message);
  const metaVersion = params?._meta?.[META_VERSION];
  const modern = typeof metaVersion === 'string';

  if (isNotification) return reply(null, 202);

  if (modern) {
    // Header checks (2026-07-28 Streamable HTTP, "Server Validation").
    const headerVersion = request.headers.get('MCP-Protocol-Version');
    const headerMethod = request.headers.get('Mcp-Method');
    if (!headerVersion || !headerMethod) {
      return rpcError(id, -32020, 'Header mismatch: MCP-Protocol-Version and Mcp-Method headers are required.', undefined, 400);
    }
    if (headerVersion !== metaVersion) {
      return rpcError(id, -32020, `Header mismatch: MCP-Protocol-Version header "${headerVersion}" does not match _meta "${metaVersion}".`, undefined, 400);
    }
    if (headerMethod !== method) {
      return rpcError(id, -32020, `Header mismatch: Mcp-Method header "${headerMethod}" does not match body method "${method}".`, undefined, 400);
    }
    if (method === 'tools/call') {
      const headerName = decodeHeader(request.headers.get('Mcp-Name'));
      if (headerName !== params?.name) {
        return rpcError(id, -32020, `Header mismatch: Mcp-Name header "${headerName ?? ''}" does not match tool name "${params?.name}".`, undefined, 400);
      }
    }
    if (!MODERN_VERSIONS.includes(metaVersion)) {
      return rpcError(id, -32022, 'Unsupported protocol version', {supported: SUPPORTED_VERSIONS, requested: metaVersion}, 400);
    }
  }

  const result = await dispatch(method, params, modern, env, request);
  if (result.error) {
    const status = modern && result.error.code === -32601 ? 404 : modern ? 400 : 200;
    return rpcError(id, result.error.code, result.error.message, undefined, status);
  }
  return reply({jsonrpc: '2.0', id, result});
}
