// Voice checks for LinkedIn posts, shared by the brand book's voice checker
// (src/pages/brandbook) and the evidence script (scripts/build-voice-evidence.mjs).
// Plain ESM so Node can run it without a build step. Types: voiceChecks.d.mts.
//
// The checks come from Bach's pick of a data-backed checklist (11 Dec 2026).
// "A real number up top" is advisory: it never fails a draft.
// "No stacked exclamation marks" was not adopted.

const NEVER_DEFAULT = [];

const LIST_ITEM = /^\s*(?:[-*•→]|\d{1,2}[.)])\s+/;
const I_OPENER = /^(?:i|i'm|i’m|i've|i’ve|i'd|i’d|i'll|i’ll)\b/i;
const HERES_HOW = /^(?:here['’]s|here is)\s+how\b/i;
const EM_DASH = /—/g;
const EMOJI = /\p{Extended_Pictographic}/gu;
const HASHTAG = /(?:^|\s)#[\p{L}\d_]+/gu;
const NUMBER = /\d/;
const NOT_BUT = [/\bit[’']?s not\b[^.!?\n]{0,60}\bit[’']?s\b/i, /\bnot (?:just )?\w+[^.!?\n]{0,30}, but\b/i];

export const DEFAULT_SENTENCE_TARGET = 15;
export const HOOK_MAX_WORDS = 10;
export const SENTENCE_MAX_WORDS = 35;

function words(s) {
  return s.split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w));
}

export function lines(text) {
  return text.split(/\r?\n/).map((l) => l.trim());
}

export function firstLine(text) {
  return lines(text).find(Boolean) ?? '';
}

// A sentence ends at . ! ? followed by space, or at a line break. List markers are removed.
export function sentences(text) {
  return lines(text)
    .filter(Boolean)
    .map((l) => l.replace(LIST_ITEM, ''))
    .flatMap((l) => l.split(/(?<=[.!?])\s+/))
    .map((s) => s.trim())
    .filter((s) => words(s).length > 0);
}

export function wordsPerSentence(text) {
  const ss = sentences(text);
  if (!ss.length) return {average: 0, longest: 0, count: 0};
  const counts = ss.map((s) => words(s).length);
  const total = counts.reduce((a, b) => a + b, 0);
  return {average: Math.round((total / ss.length) * 10) / 10, longest: Math.max(...counts), count: ss.length};
}

// Returns null when the draft has no list.
export function colonBeforeList(text) {
  const ls = lines(text);
  const i = ls.findIndex((l) => LIST_ITEM.test(l));
  if (i < 0) return null;
  for (let j = i - 1; j >= 0; j--) {
    if (ls[j]) return ls[j].endsWith(':');
  }
  return false;
}

/**
 * @param {string} text
 * @param {{never?: string[], sentenceTarget?: number, tagsRequired?: boolean}} [opts]
 */
export function checkPost(text, opts = {}) {
  const never = (opts.never ?? NEVER_DEFAULT).map((p) => p.toLowerCase());
  const target = opts.sentenceTarget ?? DEFAULT_SENTENCE_TARGET;
  const hook = firstLine(text);
  const hookWords = words(hook).length;
  const top = lines(text).filter(Boolean).slice(0, 2).join(' ');
  const wps = wordsPerSentence(text);
  const list = colonBeforeList(text);
  const lower = text.toLowerCase().replace(/’/g, "'");
  const found = [...new Set(never.map((p) => p.replace(/’/g, "'")).filter((p) => lower.includes(p)))];
  const dashes = (text.match(EM_DASH) || []).length;
  const tags = (text.match(HASHTAG) || []).length;
  const emoji = (text.match(EMOJI) || []).length;
  const notBut = NOT_BUT.some((re) => re.test(text));

  return [
    {
      id: 'hook',
      label: `Hook of ${HOOK_MAX_WORDS} words or fewer`,
      ok: hookWords > 0 && hookWords <= HOOK_MAX_WORDS,
      value: `${hookWords} word${hookWords === 1 ? '' : 's'}`,
      detail: hookWords > HOOK_MAX_WORDS ? 'Cut the first line until it fits on one phone line.' : 'The first line is short enough.',
    },
    {
      id: 'colon',
      label: 'Colon before a list',
      ok: list !== false,
      value: list === null ? 'No list' : list ? 'Colon found' : 'No colon',
      detail: list === false ? 'End the line before the list with a colon.' : list === null ? 'Nothing to check.' : 'The list is introduced.',
    },
    {
      id: 'sentences',
      label: 'Short sentences',
      ok: wps.count > 0 && wps.average <= target && wps.longest <= SENTENCE_MAX_WORDS,
      value: `${wps.average} words per sentence`,
      detail:
        wps.longest > SENTENCE_MAX_WORDS
          ? `One sentence has ${wps.longest} words. Split anything over ${SENTENCE_MAX_WORDS}.`
          : `Target: ${target} or fewer on average. Longest: ${wps.longest}.`,
    },
    {
      id: 'notI',
      label: 'Doesn’t open with “I”',
      ok: !I_OPENER.test(hook),
      value: I_OPENER.test(hook) ? 'Opens with “I”' : 'Opens elsewhere',
      detail: I_OPENER.test(hook) ? 'Start from the reader or the result.' : 'The hook starts from something other than “I”.',
    },
    {
      id: 'number',
      label: 'A real number up top',
      advisory: true,
      ok: NUMBER.test(top),
      value: NUMBER.test(top) ? 'Number found' : 'No number',
      detail: 'Optional. Only a number you can prove.',
    },
    {
      id: 'heresHow',
      label: 'Not “Here’s how…”',
      ok: !HERES_HOW.test(hook),
      value: HERES_HOW.test(hook) ? '“Here’s how” hook' : 'Clear',
      detail: HERES_HOW.test(hook) ? 'Name the result instead, or write “How to …”.' : 'The hook doesn’t lean on “Here’s how”.',
    },
    {
      id: 'emDash',
      label: 'No em dash',
      ok: dashes === 0,
      value: `${dashes} found`,
      detail: dashes ? 'Use a colon, a comma or two sentences. Stricter than the source checklist: none anywhere.' : 'None anywhere.',
    },
    {
      id: 'tags',
      label: 'No hashtags, no emoji',
      ok: (tags === 0 && emoji === 0) || Boolean(opts.tagsRequired),
      value: `${tags} hashtag${tags === 1 ? '' : 's'}, ${emoji} emoji`,
      detail: opts.tagsRequired && (tags || emoji) ? 'Allowed: the brief requires them.' : tags || emoji ? 'Remove them, unless the brief requires them.' : 'None found.',
    },
    {
      id: 'never',
      label: 'No words from the Never list',
      ok: found.length === 0 && !notBut,
      value: found.length || notBut ? `${found.length + (notBut ? 1 : 0)} found` : 'Clear',
      detail: [found.length ? `Found: ${found.map((f) => `“${f}”`).join(', ')}.` : '', notBut ? 'A “not X, but Y” turn: say what it is.' : '']
        .filter(Boolean)
        .join(' ') || 'None found.',
    },
  ];
}
