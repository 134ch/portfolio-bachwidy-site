#!/usr/bin/env node
// Builds src/data/voice-evidence.json from Bach's own LinkedIn posts.
//
// Input: data/linkedin-posts.csv with at least the columns date, likes, text
// (one row per post; text may span lines inside quotes). Other columns are ignored.
// Without the file, the script writes an empty evidence file and the voice
// checker shows "No data yet". It never invents numbers.
//
// Method (format borrowed from a newsletter tracker, data all Bach's):
// - Each post is scored against its "usual": the median likes of the 10 posts
//   published around it, so a growing audience doesn't flatter newer posts.
// - Posts younger than 7 days are still collecting likes and are skipped.
// - For each voice check, the median score of posts that pass is compared with
//   posts that fail. A comparison is shown only when both sides have 5 posts.
// - The sentence-length target is the median words per sentence of the top
//   quarter of posts by score, once there are at least 8 scored posts.
//
// Usage: node scripts/build-voice-evidence.mjs [--in path] [--today YYYY-MM-DD]

import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {checkPost, wordsPerSentence} from '../src/lib/voiceChecks.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const inPath = resolve(root, arg('--in') ?? 'data/linkedin-posts.csv');
const outPath = resolve(root, arg('--out') ?? 'src/data/voice-evidence.json');
const today = arg('--today') ? new Date(arg('--today')) : new Date();

const WINDOW = 10;
const COUNTING_DAYS = 7;
const MIN_SIDE = 5;
const MIN_TOP = 8;

export function parseCsv(src) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((f) => f.trim()));
}

const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  const n = s.length;
  if (!n) return NaN;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const r2 = (x) => Math.round(x * 100) / 100;

function neighbours(n, j) {
  const half = WINDOW >> 1;
  let lo = j - half;
  let hi = j + half;
  if (lo < 0) {
    hi = Math.min(n - 1, hi - lo);
    lo = 0;
  }
  if (hi > n - 1) {
    lo = Math.max(0, lo - (hi - (n - 1)));
    hi = n - 1;
  }
  const out = [];
  for (let k = lo; k <= hi; k++) if (k !== j) out.push(k);
  return out;
}

function readNever() {
  const src = readFileSync(resolve(root, 'src/pages/brandbook/_brand.ts'), 'utf8');
  const block = src.slice(src.indexOf('export const NEVER:'), src.indexOf('export const NEVER_SHOWN'));
  return [...block.matchAll(/phrase:\s*(['"])(.*?)\1/g)].map((m) => m[2]);
}

export function buildEvidence(rows, never, now) {
  const [head, ...body] = rows;
  const col = (name) => head.findIndex((h) => h.trim().toLowerCase() === name);
  const iDate = col('date');
  const iLikes = col('likes');
  const iText = col('text');
  if (iDate < 0 || iLikes < 0 || iText < 0) throw new Error('CSV needs the columns date, likes and text.');
  const posts = body
    .map((r) => ({date: new Date(r[iDate]), likes: Number(r[iLikes]), text: r[iText] ?? ''}))
    .filter((p) => !Number.isNaN(p.date.getTime()) && Number.isFinite(p.likes) && p.text.trim())
    .sort((a, b) => a.date - b.date);
  const scored = posts.filter((p) => now - p.date >= COUNTING_DAYS * 86400000);
  const skipped = posts.length - scored.length;

  scored.forEach((p, j, all) => {
    const usual = median(neighbours(all.length, j).map((k) => all[k].likes));
    p.score = usual > 0 ? p.likes / usual : null;
    p.checks = Object.fromEntries(checkPost(p.text, {never}).map((c) => [c.id, c]));
    p.wps = wordsPerSentence(p.text).average;
  });
  const usable = scored.filter((p) => p.score !== null);

  const checks = {};
  const ids = usable.length ? Object.keys(usable[0].checks) : [];
  for (const id of ids) {
    // "No list" counts as neither side for the colon check.
    const relevant = usable.filter((p) => !(id === 'colon' && p.checks.colon.value === 'No list'));
    const pass = relevant.filter((p) => p.checks[id].ok).map((p) => p.score);
    const fail = relevant.filter((p) => !p.checks[id].ok).map((p) => p.score);
    checks[id] = {
      pass: {posts: pass.length, medianScore: pass.length ? r2(median(pass)) : null},
      fail: {posts: fail.length, medianScore: fail.length ? r2(median(fail)) : null},
      enough: pass.length >= MIN_SIDE && fail.length >= MIN_SIDE,
    };
  }

  let sentenceTarget = null;
  if (usable.length >= MIN_TOP) {
    const top = [...usable].sort((a, b) => b.score - a.score).slice(0, Math.ceil(usable.length / 4));
    sentenceTarget = r2(median(top.map((p) => p.wps)));
  }

  return {
    source: 'LinkedIn posts by Bach Widy',
    measuredAt: now.toISOString().slice(0, 10),
    posts: posts.length,
    scored: usable.length,
    stillCounting: skipped,
    method: `Score = likes / median likes of the ${WINDOW} posts around it. Posts under ${COUNTING_DAYS} days old are skipped. A check shows a comparison only with ${MIN_SIDE}+ posts on each side.`,
    sentenceTarget,
    checks,
  };
}

function main() {
  const never = readNever();
  let evidence;
  if (!existsSync(inPath)) {
    evidence = {source: null, measuredAt: null, posts: 0, scored: 0, stillCounting: 0, method: null, sentenceTarget: null, checks: {}};
    console.log(`No ${inPath.replace(root + '/', '')}: wrote empty evidence. The checker will say "No data yet".`);
  } else {
    evidence = buildEvidence(parseCsv(readFileSync(inPath, 'utf8')), never, today);
    console.log(`Scored ${evidence.scored} of ${evidence.posts} posts. Sentence target: ${evidence.sentenceTarget ?? 'not enough posts'}.`);
  }
  mkdirSync(dirname(outPath), {recursive: true});
  writeFileSync(outPath, JSON.stringify(evidence, null, 2) + '\n');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
