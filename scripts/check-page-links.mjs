// Checks that every docs page is connected to the rest of the site.
//
// Rule 1: every page links to at least MIN_OUTBOUND other pages under docs/.
// Rule 2: every page except the entry page is linked from at least one other page.
//
// Only relative links to .md files count. Links inside fenced code blocks
// (for example the snippets in the templates) do not count.
// See docs/adr/0008-writing-index-and-page-links.md.

import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join, dirname, resolve, relative} from 'node:path';

const DOCS_DIR = resolve('docs');
const MIN_OUTBOUND = 2;
const ENTRY_PAGE = 'intro.md';

function listMarkdown(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return listMarkdown(full);
    return name.endsWith('.md') ? [full] : [];
  });
}

function stripCodeFences(text) {
  // Remove ``` and ```` fenced blocks, including nested four-backtick fences.
  return text.replace(/^(`{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, '');
}

const pages = listMarkdown(DOCS_DIR);
const outbound = new Map();
const inbound = new Map(pages.map((p) => [p, new Set()]));

for (const page of pages) {
  const body = stripCodeFences(readFileSync(page, 'utf8'));
  const targets = new Set();
  for (const match of body.matchAll(/\]\(([^)\s]+)\)/g)) {
    const href = match[1];
    if (/^[a-z]+:/i.test(href) || href.startsWith('#') || href.startsWith('/')) continue;
    const path = href.split('#')[0];
    if (!path.endsWith('.md')) continue;
    const target = resolve(dirname(page), path);
    if (target === page) continue;
    targets.add(target);
    if (inbound.has(target)) inbound.get(target).add(page);
  }
  outbound.set(page, targets);
}

const problems = [];
for (const page of pages) {
  const rel = relative(DOCS_DIR, page);
  const out = outbound.get(page).size;
  if (out < MIN_OUTBOUND) {
    problems.push(`${rel}: links to ${out} other page(s), needs at least ${MIN_OUTBOUND}`);
  }
  if (rel !== ENTRY_PAGE && inbound.get(page).size === 0) {
    problems.push(`${rel}: no other page links to it`);
  }
}

if (problems.length > 0) {
  console.error(`Page link check failed (${problems.length} problem(s)):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

console.log(`Page link check passed: ${pages.length} pages, each links to at least ${MIN_OUTBOUND} others and has at least 1 inbound link.`);
