// Builds the data behind the read-only API (/api/v1/) from the docs.
//
// Runs after `docusaurus build`. It reads the page metadata Docusaurus wrote to
// .docusaurus/ (id, title, description, permalink, source file), reads each
// Markdown source, and writes JSON files to build/api-data/v1/. The Worker in
// worker/index.js serves those files under /api/v1/. See ADR-0009.

import {readdirSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync} from 'node:fs';
import {join, dirname, resolve, relative} from 'node:path';
import matter from 'gray-matter';

const ROOT = resolve('.');
const META_DIR = join(ROOT, '.docusaurus/docusaurus-plugin-content-docs/default');
const OUT_DIR = join(ROOT, 'build/api-data/v1');
const SITE_URL = 'https://docs.bachwidy.site';

// Section id → label and the content type its pages hold.
const SECTIONS = {
  site: {label: 'Site pages', type: 'reference'},
  'case-studies': {label: 'Case studies', type: 'case-study'},
  guides: {label: 'Guides', type: 'how-to'},
  articles: {label: 'Articles', type: 'article'},
  research: {label: 'Research', type: 'reference'},
  api: {label: 'API', type: 'reference'},
  mcp: {label: 'MCP server', type: 'reference'},
  'about-this-build': {label: 'About this build', type: 'explanation'},
  adr: {label: 'Decision records', type: 'decision-record'},
  'build-log': {label: 'Build log', type: 'build-log'},
};

// Root pages and index pages that differ from their section's type.
const TYPE_OVERRIDES = {
  intro: 'explanation',
  about: 'explanation',
  'articles/index': 'reference',
  'adr/index': 'reference',
  'build-log/index': 'reference',
  'api/index': 'explanation',
  'api/quickstart': 'tutorial',
  'api/test-with-bruno': 'how-to',
  'mcp/index': 'explanation',
  'mcp/connect': 'how-to',
};

/** Turns a Docusaurus doc id into an API id: "research/tools-ranking" → "research.tools-ranking". */
function toApiId(docId) {
  return docId.replace(/\//g, '.');
}

function stripCodeFences(text) {
  return text.replace(/^(`{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, '');
}

/** Rough Markdown to plain text, for search and summaries. */
function toPlainText(markdown) {
  return stripCodeFences(markdown)
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^>\s?\[![A-Z]+\]\s*$/gm, ' ')
    .replace(/^[#>\-*|\d.\s]+/gm, '')
    .replace(/`/g, '')
    .replace(/\*\*?/g, '')
    .replace(/\|/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstParagraph(markdown) {
  const blocks = stripCodeFences(markdown).split(/\n\s*\n/);
  for (const block of blocks) {
    const b = block.trim();
    if (!b || /^(#|>|\||-|\*|\d+\.|!\[|<!--)/.test(b)) continue;
    return toPlainText(b);
  }
  return '';
}

function headings(markdown) {
  return [...stripCodeFences(markdown).matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => ({
    level: m[1].length,
    text: m[2].trim(),
  }));
}

function readMetadata() {
  if (!existsSync(META_DIR)) {
    throw new Error(`No Docusaurus metadata in ${META_DIR}. Run "docusaurus build" first.`);
  }
  return readdirSync(META_DIR)
    .filter((f) => f.startsWith('site-docs-') && f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(META_DIR, f), 'utf8')))
    .filter((m) => !m.draft && !m.unlisted)
    // Workers Builds restores .docusaurus from a cache shared by all branches, so it can
    // hold metadata for pages that exist only on another branch. Keep pages whose source exists.
    .filter((m) => existsSync(join(ROOT, m.source.replace('@site/', ''))));
}

function buildPages(metadata) {
  const bySource = new Map(metadata.map((m) => [resolve(ROOT, m.source.replace('@site/', '')), m]));
  return metadata.map((m) => {
    const sourcePath = m.source.replace('@site/', '');
    const raw = readFileSync(join(ROOT, sourcePath), 'utf8');
    const {content, data} = matter(raw);
    const section = m.sourceDirName === '.' ? 'site' : m.sourceDirName.split('/')[0];
    const sectionInfo = SECTIONS[section] ?? {label: section, type: 'reference'};
    const type = m.id.includes('/templates/') ? 'template' : (TYPE_OVERRIDES[m.id] ?? sectionInfo.type);

    // Links from this page to other docs pages, as API ids.
    const linksTo = new Set();
    for (const match of stripCodeFences(content).matchAll(/\]\(([^)\s]+)\)/g)) {
      const path = match[1].split('#')[0];
      if (/^[a-z]+:/i.test(path) || !path.endsWith('.md')) continue;
      const target = bySource.get(resolve(dirname(join(ROOT, sourcePath)), path));
      if (target && target.id !== m.id) linksTo.add(toApiId(target.id));
    }

    const summary = data.description || firstParagraph(content);
    return {
      id: toApiId(m.id),
      title: m.title,
      summary,
      section,
      type,
      url: SITE_URL + m.permalink,
      source_path: sourcePath,
      edit_url: m.editUrl,
      headings: headings(content),
      links_to: [...linksTo].sort(),
      markdown: content.trim() + '\n',
      _text: toPlainText(content),
    };
  });
}

function write(path, value) {
  mkdirSync(dirname(path), {recursive: true});
  writeFileSync(path, JSON.stringify(value));
}

function main() {
  const pages = buildPages(readMetadata()).sort((a, b) => a.id.localeCompare(b.id));
  const generatedAt = new Date().toISOString();

  const summaryOf = ({id, title, summary, section, type, url}) => ({id, title, summary, section, type, url});

  write(join(OUT_DIR, 'pages.json'), {generated_at: generatedAt, pages: pages.map(summaryOf)});

  for (const page of pages) {
    const {_text, ...rest} = page;
    write(join(OUT_DIR, 'pages', `${page.id}.json`), rest);
  }

  const sections = Object.entries(SECTIONS)
    .map(([id, info]) => ({id, label: info.label, page_count: pages.filter((p) => p.section === id).length}))
    .filter((s) => s.page_count > 0);
  write(join(OUT_DIR, 'sections.json'), {generated_at: generatedAt, sections});

  write(join(OUT_DIR, 'search.json'), {
    pages: pages.map((p) => ({id: p.id, title: p.title, summary: p.summary, url: p.url, text: p._text})),
  });

  const spec = join(ROOT, 'api/openapi.yaml');
  if (existsSync(spec)) copyFileSync(spec, join(OUT_DIR, 'openapi.yaml'));

  console.log(`API data: ${pages.length} pages, ${sections.length} sections written to ${relative(ROOT, OUT_DIR)}`);
}

main();
