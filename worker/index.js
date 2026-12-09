// Read-only API for docs.bachwidy.site, served at /api/v1/.
//
// Static assets serve every other path. wrangler.jsonc sends only /api and
// /api-data to this Worker first (run_worker_first). The data is JSON that
// scripts/build-api-data.mjs writes to build/api-data/v1/ at build time; this
// Worker reads it through the ASSETS binding and adds routing, filtering,
// search, errors, CORS, caching and a rate limit. See ADR-0009 and
// api/openapi.yaml. The read-only MCP server at /mcp (ADR-0010) lives in
// worker/mcp.js and reads the same data.

import {handleMcp} from './mcp.js';
import {loadData, rankSearch} from './data.js';

const API_VERSION = '1.0.0';
const SITE = 'https://docs.bachwidy.site';
const SEARCH_LIMIT_DEFAULT = 10;
const SEARCH_LIMIT_MAX = 50;

const COMMON_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'Retry-After',
  'X-Content-Type-Options': 'nosniff',
};

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body, null, 2) + '\n', {
    status,
    headers: {
      ...COMMON_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': status === 200 ? 'public, max-age=300' : 'no-store',
      ...extra,
    },
  });
}

function error(status, code, message, extra = {}) {
  return json({error: {status, code, message}}, status, extra);
}

function index() {
  return json({
    name: 'docs.bachwidy.site API',
    version: API_VERSION,
    description: 'Read-only access to the pages of docs.bachwidy.site as JSON and Markdown.',
    documentation: `${SITE}/docs/api/`,
    openapi: `${SITE}/api/v1/openapi.yaml`,
    endpoints: [
      {method: 'GET', path: '/api/v1/pages', description: 'List pages, optionally filtered by section or type.'},
      {method: 'GET', path: '/api/v1/pages/{id}', description: 'Get one page, including its Markdown.'},
      {method: 'GET', path: '/api/v1/sections', description: 'List sections and their page counts.'},
      {method: 'GET', path: '/api/v1/search', description: 'Search page titles, summaries and text.'},
      {method: 'GET', path: '/api/v1/openapi.yaml', description: 'The OpenAPI 3.1 description of this API.'},
    ],
  });
}

async function listPages(env, request, params) {
  const data = await loadData(env, request, '/pages.json');
  let pages = data.pages;
  const allowed = {section: new Set(pages.map((p) => p.section)), type: new Set(pages.map((p) => p.type))};
  for (const key of ['section', 'type']) {
    const value = params.get(key);
    if (value === null) continue;
    if (!allowed[key].has(value)) {
      return error(400, 'invalid_parameter', `Unknown ${key} "${value}". Allowed values: ${[...allowed[key]].sort().join(', ')}.`);
    }
    pages = pages.filter((p) => p[key] === value);
  }
  return json({count: pages.length, generated_at: data.generated_at, pages});
}

async function getPage(env, request, id) {
  if (!/^[a-z0-9][a-z0-9.-]*$/.test(id)) {
    return error(404, 'page_not_found', `No page has the id "${id}". List ids with GET /api/v1/pages.`);
  }
  const page = await loadData(env, request, `/pages/${id}.json`);
  if (!page) return error(404, 'page_not_found', `No page has the id "${id}". List ids with GET /api/v1/pages.`);
  return json({page});
}

async function listSections(env, request) {
  const data = await loadData(env, request, '/sections.json');
  return json({count: data.sections.length, generated_at: data.generated_at, sections: data.sections});
}

async function search(env, request, params) {
  const q = (params.get('q') ?? '').trim();
  if (q.length < 2) {
    return error(400, 'invalid_parameter', 'Add a search term of at least 2 characters, for example ?q=vale.');
  }
  let limit = SEARCH_LIMIT_DEFAULT;
  if (params.has('limit')) {
    limit = Number(params.get('limit'));
    if (!Number.isInteger(limit) || limit < 1 || limit > SEARCH_LIMIT_MAX) {
      return error(400, 'invalid_parameter', `limit must be a whole number from 1 to ${SEARCH_LIMIT_MAX}.`);
    }
  }

  const data = await loadData(env, request, '/search.json');
  const results = rankSearch(data.pages, q);
  return json({query: q, count: results.length, results: results.slice(0, limit)});
}

async function openapi(env, request) {
  const spec = await loadData(env, request, '/openapi.yaml');
  if (!spec) return error(404, 'not_found', 'The OpenAPI file is missing from this deployment.');
  return new Response(spec, {
    headers: {...COMMON_HEADERS, 'Content-Type': 'application/yaml; charset=utf-8', 'Cache-Control': 'public, max-age=300'},
  });
}

async function route(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';

  if (path === '/api') return Response.redirect(new URL('/api/v1', url).toString(), 301);
  if (path === '/api/v1') return index();
  if (path === '/api/v1/pages') return listPages(env, request, url.searchParams);
  if (path.startsWith('/api/v1/pages/')) return getPage(env, request, decodeURIComponent(path.slice('/api/v1/pages/'.length)));
  if (path === '/api/v1/sections') return listSections(env, request);
  if (path === '/api/v1/search') return search(env, request, url.searchParams);
  if (path === '/api/v1/openapi.yaml') return openapi(env, request);
  return error(404, 'not_found', `Nothing is served at ${url.pathname}. See GET /api/v1 for the endpoints.`);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // The MCP server takes POST, so it is routed before the read-only API checks.
    // It shares the rate limit below.
    if (url.pathname === '/mcp' || url.pathname === '/mcp/') {
      if (env.API_RATE_LIMITER && request.method === 'POST') {
        const key = request.headers.get('CF-Connecting-IP') ?? 'unknown';
        const {success} = await env.API_RATE_LIMITER.limit({key});
        if (!success) {
          return new Response(JSON.stringify({jsonrpc: '2.0', id: null, error: {code: -32000, message: 'Too many requests. The limit is 60 requests a minute per IP address.'}}), {
            status: 429,
            headers: {'Content-Type': 'application/json', 'Retry-After': '60', 'Access-Control-Allow-Origin': '*'},
          });
        }
      }
      try {
        return await handleMcp(request, env);
      } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({jsonrpc: '2.0', id: null, error: {code: -32603, message: 'Internal error'}}), {
          status: 500,
          headers: {'Content-Type': 'application/json'},
        });
      }
    }

    // The raw data files are an implementation detail; only /api/v1 is the contract.
    if (url.pathname.startsWith('/api-data')) {
      return error(404, 'not_found', 'Use the API at /api/v1 instead of the data files.');
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, {status: 204, headers: {...COMMON_HEADERS, 'Access-Control-Max-Age': '86400'}});
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return error(405, 'method_not_allowed', `The API is read-only. ${request.method} is not allowed.`, {Allow: 'GET, HEAD, OPTIONS'});
    }

    if (env.API_RATE_LIMITER) {
      const key = request.headers.get('CF-Connecting-IP') ?? 'unknown';
      const {success} = await env.API_RATE_LIMITER.limit({key});
      if (!success) {
        return error(429, 'rate_limited', 'Too many requests. The limit is 60 requests a minute per IP address.', {'Retry-After': '60'});
      }
    }

    try {
      const response = await route(request, env);
      if (request.method === 'HEAD') return new Response(null, response);
      return response;
    } catch (err) {
      console.error(err);
      return error(500, 'internal_error', 'Something went wrong on the server. Try again, and open a GitHub issue if it keeps happening.');
    }
  },
};
