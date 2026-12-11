// Recomputes every contrast ratio listed in src/pages/brandbook/_brand.ts with the
// WCAG 2.x formula and fails if a listed ratio is off by more than 0.1, so the
// brand book can't claim a ratio the colors don't have. See ADR-0013.

import {readFileSync} from 'node:fs';

const source = readFileSync('src/pages/brandbook/_brand.ts', 'utf8');
const pairs = [...source.matchAll(/\{fg: '(#[0-9A-Fa-f]{6})', bg: '(#[0-9A-Fa-f]{6})', label: '([^']+)', ratio: ([\d.]+)/g)];

function luminance(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(fg, bg) {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

if (pairs.length === 0) {
  console.error('Brand contrast check: no contrast pairs found in _brand.ts');
  process.exit(1);
}

const problems = [];
for (const [, fg, bg, label, listed] of pairs) {
  const actual = ratio(fg, bg);
  if (Math.abs(actual - Number(listed)) > 0.1) {
    problems.push(`${label}: listed ${listed}, actual ${actual.toFixed(2)}`);
  }
}

if (problems.length > 0) {
  console.error('Brand contrast check failed:');
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

console.log(`Brand contrast check passed: ${pairs.length} pairs match their listed ratios.`);
