// Tests for the shared voice checks and the evidence script.
// The posts below are made up for the test. They are never written to src/data.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkPost, colonBeforeList, wordsPerSentence} from '../../src/lib/voiceChecks.mjs';
import {buildEvidence, parseCsv} from '../build-voice-evidence.mjs';

const byId = (r) => Object.fromEntries(r.map((c) => [c.id, c]));

test('a clean post passes every required check', () => {
  const r = byId(checkPost('1,003 job listings changed my plan.\n\nThree tools came up most:\n- Git\n- Markdown\n- Jira\n\nWhich one do you use?'));
  for (const c of Object.values(r)) if (!c.advisory) assert.ok(c.ok, c.id);
  assert.ok(r.number.ok);
});

test('each rule catches its pattern', () => {
  const r = byId(
    checkPost("Here's how I grew my newsletter from nothing to something really big this year\nTips\n- one\nIt was great — really #growth \u{1F680}", {
      never: ['game-changer'],
    }),
  );
  assert.equal(r.hook.ok, false);
  assert.equal(r.heresHow.ok, false);
  assert.equal(r.colon.ok, false);
  assert.equal(r.emDash.ok, false);
  assert.equal(r.tags.ok, false);
  assert.equal(r.number.ok, false);
  assert.equal(r.number.advisory, true);
});

test('opening with I fails, hashtags pass when the brief requires them', () => {
  const r = byId(checkPost('I tested three tools.\n#docs', {tagsRequired: true}));
  assert.equal(r.notI.ok, false);
  assert.equal(r.tags.ok, true);
});

test('never list and not-X-but-Y', () => {
  assert.equal(byId(checkPost('This is a game-changer.', {never: ['game-changer']})).never.ok, false);
  assert.equal(byId(checkPost('It’s not a tool, it’s a habit.')).never.ok, false);
});

test('helpers', () => {
  assert.equal(colonBeforeList('No list here.'), null);
  assert.equal(colonBeforeList('Steps:\n1. One'), true);
  assert.deepEqual(wordsPerSentence('One two three. Four five.\nSix'), {average: 2, longest: 3, count: 3});
});

test('evidence: skips young posts, needs 5 per side, no invented numbers', () => {
  const rows = [['date', 'likes', 'text']];
  for (let i = 0; i < 14; i++) {
    const d = new Date(Date.UTC(2026, 10, 1 + i)).toISOString();
    rows.push([d, String(i % 2 ? 40 : 10), i % 2 ? 'Short hook.\nBody.' : 'I wrote a very long first line that goes on and on for many words today']);
  }
  const e = buildEvidence(rows, [], new Date('2026-11-18'));
  assert.equal(e.posts, 14);
  assert.equal(e.stillCounting, 3);
  assert.equal(e.scored, 11);
  assert.equal(e.checks.hook.enough, true);
  assert.ok(e.checks.hook.pass.medianScore > e.checks.hook.fail.medianScore);
  assert.equal(e.checks.heresHow.enough, false);
});

test('csv parser keeps quoted line breaks', () => {
  const rows = parseCsv('date,likes,text\n2026-11-01,3,"Line one\nLine ""two"""\n');
  assert.equal(rows[1][2], 'Line one\nLine "two"');
});
