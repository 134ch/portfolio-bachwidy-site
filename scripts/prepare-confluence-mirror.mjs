#!/usr/bin/env node
// Copy a few docs pages into a staging folder for md2conf, so they can be
// mirrored to Confluence (Phase 5, Jira DOCS-16).
//
// md2conf turns a relative link it cannot match to a published page into a
// dead link marked with a red cross. This script rewrites those links before
// md2conf runs:
//   - a link to another page in the set stays relative, so md2conf links the
//     two Confluence pages to each other;
//   - a link to any other page becomes its docs.bachwidy.site URL;
//   - a pathname:/// link becomes its docs.bachwidy.site URL.
// Images in ./img/ are copied next to the pages, as in the repo.
//
// Usage: node scripts/prepare-confluence-mirror.mjs <out-dir> docs/a.md docs/b.md ...

import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://docs.bachwidy.site';
const [outDir, ...pages] = process.argv.slice(2);
if (!outDir || pages.length === 0) {
  console.error('Usage: node scripts/prepare-confluence-mirror.mjs <out-dir> <page.md> [page.md ...]');
  process.exit(1);
}

const inSet = new Set(pages.map((p) => path.resolve(p)));

// Docusaurus URL for a docs/ file: drop the "0011-" number prefix of each
// segment, drop .md, serve index.md at its folder, and end with a slash
// (the site redirects to the slash form).
function siteUrl(absFile, hash) {
  const rel = path.relative(path.resolve('docs'), absFile).split(path.sep);
  const parts = rel.map((s) => s.replace(/\.mdx?$/, '').replace(/^\d+[-_.]+(?=[^-_.\s])/, ''));
  if (parts.at(-1) === 'index') parts.pop();
  const slug = parts.join('/');
  return `${SITE}/docs/${slug ? `${slug}/` : ''}${hash || ''}`;
}

fs.mkdirSync(outDir, {recursive: true});
for (const page of pages) {
  const abs = path.resolve(page);
  const dir = path.dirname(abs);
  let text = fs.readFileSync(abs, 'utf8');

  text = text.replace(/\]\(pathname:\/\/(\/[^)\s]*)\)/g, (_, p) => `](${SITE}${p})`);
  text = text.replace(/\]\((\.{1,2}\/[^)\s#]+\.mdx?)(#[^)\s]*)?\)/g, (match, link, hash) => {
    const target = path.resolve(dir, link);
    if (inSet.has(target)) return `](./${path.basename(target)}${hash || ''})`;
    return `](${siteUrl(target, hash)})`;
  });

  fs.writeFileSync(path.join(outDir, path.basename(abs)), text);
  const img = path.join(dir, 'img');
  for (const m of text.matchAll(/\]\(\.\/img\/([^)\s]+)\)/g)) {
    fs.mkdirSync(path.join(outDir, 'img'), {recursive: true});
    fs.copyFileSync(path.join(img, m[1]), path.join(outDir, 'img', m[1]));
  }
  console.log(`staged ${page}`);
}
