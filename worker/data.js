// Shared by the API (worker/index.js) and the MCP server (worker/mcp.js).
// The data is JSON that scripts/build-api-data.mjs writes to
// build/api-data/v1/ at build time; it is read through the ASSETS binding.

const DATA_PREFIX = '/api-data/v1';

// Data never changes within one deployment, so each isolate keeps what it read.
const cache = new Map();

export async function loadData(env, request, path) {
  if (cache.has(path)) return cache.get(path);
  const response = await env.ASSETS.fetch(new Request(new URL(DATA_PREFIX + path, request.url)));
  if (!response.ok) return null;
  const value = path.endsWith('.json') ? await response.json() : await response.text();
  cache.set(path, value);
  return value;
}

function snippet(text, term) {
  const at = text.toLowerCase().indexOf(term);
  if (at < 0) return text.slice(0, 160);
  const start = Math.max(0, at - 60);
  const end = Math.min(text.length, at + 100);
  return (start > 0 ? '...' : '') + text.slice(start, end).trim() + (end < text.length ? '...' : '');
}

// Every word must appear in the title, summary or text. A word in the title
// scores 10, in the summary 4, and each hit in the text 1 (up to 10).
export function rankSearch(pages, q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = [];
  for (const page of pages) {
    const title = page.title.toLowerCase();
    const summary = page.summary.toLowerCase();
    const text = page.text.toLowerCase();
    let score = 0;
    let all = true;
    for (const term of terms) {
      const inTitle = title.includes(term);
      const inSummary = summary.includes(term);
      const count = text.split(term).length - 1;
      if (!inTitle && !inSummary && count === 0) {
        all = false;
        break;
      }
      score += (inTitle ? 10 : 0) + (inSummary ? 4 : 0) + Math.min(count, 10);
    }
    if (all) {
      results.push({id: page.id, title: page.title, url: page.url, score, snippet: snippet(page.text, terms[0])});
    }
  }
  results.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return results;
}
