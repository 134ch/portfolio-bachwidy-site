import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './brandbook.module.css';
import evidenceJson from '../../data/voice-evidence.json';
import {checkPost, DEFAULT_SENTENCE_TARGET, type CheckId} from '../../lib/voiceChecks.mjs';
import {
  BADGES,
  CHECKLIST,
  CONTRAST,
  MODES,
  NEVER,
  NEVER_SHOWN,
  POST_CHECKS,
  REGISTERS,
  TYPEFACES,
  VERSION,
  VOICE_RULES,
  type Mode,
  type Swatch,
} from './_brand';

// The Bach Widy brand book: logo, color, type, voice, images and a checklist,
// with an appendix of small tools (voice checker, cover studio, tokens, a block
// for Claude). React, not Markdown, because the appendix is interactive
// (ADR-0006, ADR-0013). All brand data lives in ./_brand.ts.

const CHAPTERS = [
  {id: 'brand', n: '01', title: 'Brand'},
  {id: 'logo', n: '02', title: 'Logo'},
  {id: 'color', n: '03', title: 'Color'},
  {id: 'type', n: '04', title: 'Typography'},
  {id: 'voice', n: '05', title: 'Voice'},
  {id: 'images', n: '06', title: 'Covers and charts'},
  {id: 'samples', n: '07', title: 'Samples and docs'},
  {id: 'check', n: '08', title: 'Checklist'},
];

const APPENDIX = [
  {id: 'checker', n: 'A', title: 'Voice checker'},
  {id: 'studio', n: 'B', title: 'Cover studio'},
  {id: 'tokens', n: 'C', title: 'Design tokens'},
  {id: 'claude', n: 'D', title: 'Give it to Claude'},
];

function useCopy(): [string, (text: string, key: string) => void] {
  const [copied, setCopied] = useState('');
  const copy = useCallback((text: string, key: string) => {
    const done = () => {
      setCopied(key);
      window.setTimeout(() => setCopied((k) => (k === key ? '' : k)), 1600);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done, () => setCopied('failed'));
    } else {
      setCopied('failed');
    }
  }, []);
  return [copied, copy];
}

function Divider({id, n, title, tone, children}: {id: string; n: string; title: string; tone: string; children?: React.ReactNode}) {
  return (
    <header className={`${styles.divider} ${styles[tone]}`}>
      <span className={styles.dividerNum} aria-hidden="true">{n}</span>
      <div>
        <h2 className={styles.dividerTitle} id={`h-${id}`}>{title}</h2>
        {children && <p className={styles.dividerLead}>{children}</p>}
      </div>
    </header>
  );
}

function Sub({n, label, children}: {n: string; label: string; children: React.ReactNode}) {
  return (
    <div className={styles.sub}>
      <h3 className={styles.subLabel}>
        <span>{n}</span>
        {label}
      </h3>
      <div>{children}</div>
    </div>
  );
}

function Foot({label}: {label: string}) {
  return (
    <div className={styles.foot}>
      <span>Bach Widy · Brand Book</span>
      <span>{label}</span>
    </div>
  );
}

function hexToRgb(hex: string) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return v.join(' ');
}

function textOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#1C1917' : '#FFFFFF';
}

function SwatchCard({s, copied, copy}: {s: Swatch; copied: string; copy: (t: string, k: string) => void}) {
  const key = `sw-${s.name}-${s.hex}`;
  return (
    <div className={styles.swatch}>
      <button
        type="button"
        className={styles.swatchChip}
        style={{background: s.hex, color: textOn(s.hex)}}
        onClick={() => copy(s.hex, key)}
        aria-label={`Copy ${s.name} ${s.hex}`}>
        <span>{copied === key ? 'Copied' : 'Copy hex'}</span>
      </button>
      <div className={styles.swatchBody}>
        <h4>{s.name}</h4>
        <dl>
          <div>
            <dt>HEX</dt>
            <dd>{s.hex}</dd>
          </div>
          <div>
            <dt>RGB</dt>
            <dd>{hexToRgb(s.hex)}</dd>
          </div>
        </dl>
        <p>{s.role}</p>
      </div>
    </div>
  );
}

function ModePalette({mode, copied, copy}: {mode: Mode; copied: string; copy: (t: string, k: string) => void}) {
  return (
    <div className={styles.modeBlock}>
      <p className={styles.modeHead}>
        <span className={`${styles.badge} ${styles[`badge_${mode.id}`]}`}>{mode.short}</span> {mode.audience}
      </p>
      <p className={styles.small}>Light</p>
      <div className={styles.palette}>
        {mode.light.map((s) => (
          <SwatchCard key={`l-${s.hex}-${s.name}`} s={s} copied={copied} copy={copy} />
        ))}
      </div>
      <p className={styles.small}>Dark</p>
      <div className={styles.palette}>
        {mode.dark.map((s) => (
          <SwatchCard key={`d-${s.hex}-${s.name}`} s={s} copied={copied} copy={copy} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Appendix A: voice checker ---------- */

// A deliberately bad draft, so the checker shows what it catches. Escapes keep the
// em dash and the emoji out of this source file.
const EXAMPLE_DRAFT =
  "Here\u2019s how I turned our world-class docs into a game-changer for the whole team this year\n" +
  'Three things\n' +
  '- We wrote less\n' +
  '- We tested every page\n' +
  '- We asked readers what they were stuck on, then fixed that first, which took most of the quarter but was worth it \u2014 act now #docs \u{1F680}';

type Evidence = {
  measuredAt: string | null;
  scored: number;
  sentenceTarget: number | null;
  method: string | null;
  checks: Record<string, {pass: {posts: number; medianScore: number | null}; fail: {posts: number; medianScore: number | null}; enough: boolean}>;
};
const EVIDENCE = evidenceJson as Evidence;
const NEVER_PHRASES = NEVER.map((n) => n.phrase);

function fx(x: number | null): string {
  return x === null ? '–' : `${x.toFixed(1)}x`;
}

// One line of Bach's own data for a check, or an honest "no data yet".
function evidenceLine(id: CheckId): string {
  if (!EVIDENCE.measuredAt) return 'Your data: none yet. Add your LinkedIn export to measure this.';
  if (id === 'sentences' && EVIDENCE.sentenceTarget !== null) return `Your top posts: ${EVIDENCE.sentenceTarget} words per sentence.`;
  const c = EVIDENCE.checks[id];
  if (!c || !c.enough) return `Your data: not enough posts on both sides yet (${c ? `${c.pass.posts} pass, ${c.fail.posts} fail` : '0'}).`;
  return `Your posts: ${fx(c.pass.medianScore)} their usual likes when they pass (${c.pass.posts}), ${fx(c.fail.medianScore)} when they don’t (${c.fail.posts}).`;
}

function VoiceChecker() {
  const [text, setText] = useState(EXAMPLE_DRAFT);
  const [tagsRequired, setTagsRequired] = useState(false);
  const target = EVIDENCE.sentenceTarget ?? DEFAULT_SENTENCE_TARGET;
  const results = useMemo(() => checkPost(text, {never: NEVER_PHRASES, sentenceTarget: target, tagsRequired}), [text, target, tagsRequired]);
  const required = results.filter((r) => !r.advisory);
  const passed = required.filter((r) => r.ok).length;
  return (
    <div className={styles.checker}>
      <div>
        <label className={styles.field}>
          <span>Paste a LinkedIn post</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={12} />
        </label>
        <label className={styles.toggle}>
          <input type="checkbox" checked={tagsRequired} onChange={(e) => setTagsRequired(e.target.checked)} />
          <span>The brief requires hashtags or emoji</span>
        </label>
      </div>
      <div aria-live="polite">
        <p className={styles.bigScore}>
          {passed}/{required.length}
        </p>
        <p className={styles.small}>checks passed, plus one optional</p>
        <ul className={styles.results}>
          {results.map((r) => (
            <li key={r.id} className={r.advisory ? styles.optional : r.ok ? styles.pass : styles.fail}>
              <span aria-hidden="true">{r.advisory ? (r.ok ? '✓' : '·') : r.ok ? '✓' : '×'}</span>
              <span>
                <b>
                  {r.label}
                  {r.advisory && <em className={styles.optTag}>optional</em>}
                </b>
                <span className={styles.measure}>{r.value}</span>
                <small>{r.detail}</small>
                <small className={styles.evidence}>{evidenceLine(r.id)}</small>
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.small}>
          {EVIDENCE.measuredAt
            ? `Measured on ${EVIDENCE.scored} of Bach’s posts, ${EVIDENCE.measuredAt}. ${EVIDENCE.method ?? ''} A comparison, not proof.`
            : 'The data lines fill in once Bach’s LinkedIn posts are exported to data/linkedin-posts.csv and scripts/build-voice-evidence.mjs runs. No number here is made up.'}{' '}
          The checker catches words, not ideas: the checklist in chapter 08 covers those.
        </p>
      </div>
    </div>
  );
}

/* ---------- Appendix B: cover studio ---------- */

type Look = 'copy' | 'content' | 'split';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function CoverStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoUrl = useBaseUrl('/img/brand/bw-logo.svg');
  const [look, setLook] = useState<Look>('split');
  const [dark, setDark] = useState(false);
  const [kicker, setKicker] = useState('LinkedIn article');
  const [title, setTitle] = useState('I researched 1,003 technical writer job listings');
  const [line, setLine] = useState('so you don’t learn the wrong tools');
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const img = new Image();
    img.onload = () => setLogo(img);
    img.src = logoUrl;
    const fonts = ["700 80px 'Fraunces'", "700 80px 'JetBrains Mono'", "500 40px 'Inter'", "500 40px 'Plus Jakarta Sans'"];
    if (document.fonts?.load) {
      Promise.all(fonts.map((f) => document.fonts.load(f))).then(
        () => setFontsReady(true),
        () => setFontsReady(true),
      );
    } else {
      setFontsReady(true);
    }
  }, [logoUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = 1920;
    const H = 1080;
    const pad = 120;
    const copyLight = {bg: '#F7F1E3', ink: '#1C1917', accent: '#C2410C', muted: '#4F4A44'};
    const copyDark = {bg: '#151413', ink: '#F1ECE2', accent: '#FB923C', muted: '#B4ADA2'};
    const contentLight = {bg: '#F4F7FB', ink: '#0B2545', accent: '#0969DA', muted: '#4A5D78'};
    const contentDark = {bg: '#070B12', ink: '#CFDAE8', accent: '#58A6FF', muted: '#8A9CB4'};
    const c = look === 'content' ? (dark ? contentDark : contentLight) : dark ? copyDark : copyLight;
    const headFont = look === 'content' ? "'JetBrains Mono', monospace" : "'Fraunces', Georgia, serif";
    const bodyFont = look === 'content' ? "'Inter', sans-serif" : "'Plus Jakarta Sans', sans-serif";

    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, W, H);

    if (look === 'split') {
      ctx.fillStyle = '#0969DA';
      ctx.fillRect(W - 360, 0, 180, H);
      ctx.fillStyle = '#EA580C';
      ctx.fillRect(W - 180, 0, 180, H);
    } else {
      ctx.fillStyle = look === 'content' ? '#0969DA' : '#EA580C';
      ctx.fillRect(0, H - 28, W, 28);
    }

    const textWidth = look === 'split' ? W - 360 - pad * 2 : W - pad * 2;

    ctx.fillStyle = c.accent;
    ctx.font = "600 34px 'JetBrains Mono', monospace";
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(kicker.toUpperCase(), pad, pad + 40);

    let size = 136;
    ctx.font = `700 ${size}px ${headFont}`;
    let lines = wrap(ctx, title, textWidth);
    while (lines.length > 3 && size > 72) {
      size -= 8;
      ctx.font = `700 ${size}px ${headFont}`;
      lines = wrap(ctx, title, textWidth);
    }
    ctx.fillStyle = c.ink;
    let y = pad + 40 + size * 1.4;
    for (const l of lines) {
      ctx.fillText(l, pad, y);
      y += size * 1.1;
    }

    ctx.fillStyle = c.muted;
    ctx.font = `500 44px ${bodyFont}`;
    const sub = wrap(ctx, line, textWidth);
    y += 18;
    for (const l of sub.slice(0, 2)) {
      ctx.fillText(l, pad, y);
      y += 58;
    }

    if (logo) ctx.drawImage(logo, pad, H - pad - 96, 96, 96);
    ctx.fillStyle = c.muted;
    ctx.font = "500 32px 'JetBrains Mono', monospace";
    ctx.fillText('Bach Widy', pad + 124, H - pad - 34);
  }, [look, dark, kicker, title, line, logo, fontsReady]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const a = document.createElement('a');
      a.download = 'bach-widy-cover.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      setMsg('Saved as bach-widy-cover.png, 1920 by 1080.');
    } catch {
      setMsg('This browser blocked the download. Right-click the preview and save the image.');
    }
  };

  const looks: {id: Look; label: string}[] = [
    {id: 'split', label: 'Both modes'},
    {id: 'copy', label: 'Copy'},
    {id: 'content', label: 'Content'},
  ];

  return (
    <div className={styles.studio}>
      <div className={styles.controls}>
        <div className={styles.field}>
          <span>Look</span>
          <div className={styles.seg} role="group" aria-label="Look">
            {looks.map((l) => (
              <button key={l.id} type="button" aria-pressed={look === l.id} onClick={() => setLook(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <label className={styles.check}>
          <input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} /> Dark theme
        </label>
        <label className={styles.field}>
          <span>Label</span>
          <input type="text" value={kicker} onChange={(e) => setKicker(e.target.value)} maxLength={40} />
        </label>
        <label className={styles.field}>
          <span>Title</span>
          <textarea value={title} onChange={(e) => setTitle(e.target.value)} rows={3} maxLength={120} />
        </label>
        <label className={styles.field}>
          <span>Second line</span>
          <input type="text" value={line} onChange={(e) => setLine(e.target.value)} maxLength={90} />
        </label>
        <div className={styles.actions}>
          <button type="button" className={styles.btnFill} onClick={download}>
            Download PNG
          </button>
        </div>
        <p className={styles.small} aria-live="polite">
          {msg}
        </p>
      </div>
      <div className={styles.canvasWrap}>
        <canvas ref={canvasRef} width={1920} height={1080} aria-label="Cover preview" role="img" />
      </div>
    </div>
  );
}

/* ---------- Appendix C and D: tokens and the Claude block ---------- */

function cssTokens(): string {
  const lines: string[] = ['/* Bach Widy brand tokens, ' + VERSION + ' */', ':root {'];
  for (const m of MODES) {
    for (const [theme, list] of [
      ['light', m.light],
      ['dark', m.dark],
    ] as const) {
      for (const s of list) {
        const name = `${m.id}-${theme}-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        lines.push(`  --bw-${name}: ${s.hex}; /* ${s.role} */`);
      }
    }
  }
  for (const b of BADGES) lines.push(`  --bw-badge-${b.name.toLowerCase()}: ${b.hex};`);
  for (const t of TYPEFACES) lines.push(`  --bw-font-${t.name.toLowerCase().replace(/\s+/g, '-')}: ${t.css};`);
  lines.push('}');
  return lines.join('\n');
}

function jsonTokens(): string {
  const out: Record<string, unknown> = {version: VERSION, modes: {}, badges: {}, fonts: {}};
  for (const m of MODES) {
    (out.modes as Record<string, unknown>)[m.id] = {
      label: m.label,
      headingFont: m.headingFont,
      bodyFont: m.bodyFont,
      light: Object.fromEntries(m.light.map((s) => [s.name, s.hex])),
      dark: Object.fromEntries(m.dark.map((s) => [s.name, s.hex])),
    };
  }
  for (const b of BADGES) (out.badges as Record<string, string>)[b.name] = b.hex;
  for (const t of TYPEFACES) (out.fonts as Record<string, string>)[t.name] = t.css;
  return JSON.stringify(out, null, 2);
}

function claudeBlock(): string {
  const parts: string[] = [];
  parts.push(`Bach Widy brand book (${VERSION}). Follow it for anything made for Bach Widy.`);
  parts.push('');
  parts.push('WHO: Bachtiar Widyantoro (Bach Widy), technical writer and B2B technical copywriter. 10 years as an electrical engineer in lightning protection, earthing and SCADA. Docs, help centers and product pages engineers trust.');
  parts.push('');
  parts.push('TWO MODES. Pick one per piece:');
  for (const m of MODES.slice(0, 2)) {
    parts.push(`- ${m.label}: ${m.audience} Headings ${m.headingFont}, body ${m.bodyFont}. Light: ${m.light.map((s) => `${s.name} ${s.hex}`).join(', ')}. Dark: ${m.dark.map((s) => `${s.name} ${s.hex}`).join(', ')}.`);
  }
  parts.push('- Research badge: grey #57534E, in both modes.');
  parts.push('Proportions: 60% background, 30% surface, 10% accent. Text contrast at least 4.5:1. Text on orange #EA580C is dark ink #1C1917 (4.9:1), never white (3.6:1), badges included.');
  parts.push('');
  parts.push('LOGO: the BW monogram on a tile split blue #0969DA (B, Content) and orange #EA580C (W, Copy), white letters. Letters only, two colors. Never recolor, stretch, rotate, add a symbol or add effects.');
  parts.push('');
  parts.push('VOICE RULES:');
  VOICE_RULES.forEach((r, i) => parts.push(`${i + 1}. ${r.rule} ${r.why}`));
  parts.push('');
  parts.push('LINKEDIN POST CHECKS:');
  for (const c of POST_CHECKS) parts.push(`- ${c.rule.replace(/[“”]/g, '"')}${c.status === 'optional' ? ' (optional)' : ''}: ${c.why.replace(/[“”]/g, '"')}`);
  parts.push(`Short sentences means ${EVIDENCE.sentenceTarget ?? DEFAULT_SENTENCE_TARGET} words or fewer on average.`);
  parts.push('');
  parts.push('REGISTERS:');
  for (const r of REGISTERS) parts.push(`- ${r.where}: ${r.tone} Sign-off: ${r.signOff}.`);
  parts.push('');
  parts.push(`NEVER: ${NEVER_SHOWN.map((n) => n.label.replace(/[“”]/g, '"')).join('; ')}.`);
  parts.push('');
  parts.push('BEFORE YOU HAND IT OVER:');
  CHECKLIST.forEach((c) => parts.push(`- ${c}`));
  parts.push('');
  parts.push('Full brand book: https://docs.bachwidy.site/brandbook');
  return parts.join('\n');
}

function Tokens() {
  const [tab, setTab] = useState<'css' | 'json'>('css');
  const [copied, copy] = useCopy();
  const text = tab === 'css' ? cssTokens() : jsonTokens();
  return (
    <div>
      <div className={styles.seg} role="tablist" aria-label="Token format">
        <button type="button" role="tab" aria-selected={tab === 'css'} aria-pressed={tab === 'css'} onClick={() => setTab('css')}>
          CSS variables
        </button>
        <button type="button" role="tab" aria-selected={tab === 'json'} aria-pressed={tab === 'json'} onClick={() => setTab('json')}>
          JSON
        </button>
      </div>
      <div className={styles.codeBox}>
        <div className={styles.codeBar}>
          <span>{tab === 'css' ? 'tokens.css' : 'tokens.json'}</span>
          <button type="button" onClick={() => copy(text, 'tokens')}>
            {copied === 'tokens' ? 'Copied' : copied === 'failed' ? 'Copy failed: select the text' : 'Copy'}
          </button>
        </div>
        <pre>{text}</pre>
      </div>
    </div>
  );
}

function ClaudeBlock() {
  const [copied, copy] = useCopy();
  const text = useMemo(() => claudeBlock(), []);
  return (
    <div>
      <ol className={styles.steps3}>
        <li>
          <b>Copy the block.</b> It holds the whole book in plain text.
        </li>
        <li>
          <b>Paste it into Claude</b> at the start of a chat, or into a Project’s instructions.
        </li>
        <li>
          <b>Ask for the piece.</b> Then run the draft through the voice checker above.
        </li>
      </ol>
      <div className={styles.codeBox}>
        <div className={styles.codeBar}>
          <span>Bach Widy brand, for Claude</span>
          <button type="button" onClick={() => copy(text, 'claude')}>
            {copied === 'claude' ? 'Copied' : copied === 'failed' ? 'Copy failed: select the text' : 'Copy'}
          </button>
        </div>
        <pre className={styles.prose}>{text}</pre>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

export default function BrandBook(): React.ReactElement {
  const logo = useBaseUrl('/img/brand/bw-logo.svg');
  const [copied, copy] = useCopy();
  const [copyMode, contentMode, docsMode] = MODES;

  return (
    <Layout title="Brand book" description="The Bach Widy brand book: logo, two color modes, typography, voice rules, covers and charts, a checklist, and tools to check a draft and make a cover.">
      <div className={styles.page}>
        <nav className={styles.rail} aria-label="Brand book contents">
          <img src={logo} alt="" width={56} height={56} />
          <p className={styles.railTitle}>Brand Book</p>
          <p className={styles.small}>{VERSION}</p>
          <ol>
            {CHAPTERS.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  <b>{c.n}</b>
                  {c.title}
                </a>
              </li>
            ))}
          </ol>
          <p className={styles.railApx}>Appendix</p>
          <ol>
            {APPENDIX.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  <b>{c.n}</b>
                  {c.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <main className={styles.main}>
          <header className={styles.cover}>
            <div className={styles.coverTop}>
              <span>Bachtiar Widyantoro</span>
              <span>{VERSION}</span>
            </div>
            <div className={styles.coverMid}>
              <img src={logo} alt="The Bach Widy logo: BW on a tile split blue and orange" width={180} height={180} />
              <div>
                <h1 className={styles.coverTitle}>Brand Book</h1>
                <p className={styles.coverSub}>How Bach Widy looks and sounds, on every site, post and document.</p>
              </div>
            </div>
            <dl className={styles.coverMeta}>
              <div>
                <dt>Covers</dt>
                <dd>bachwidy.site, workwith.bachwidy.site, docs.bachwidy.site, LinkedIn</dd>
              </div>
              <div>
                <dt>Modes</dt>
                <dd>Technical Copy (orange), Technical Content (blue)</dd>
              </div>
              <div>
                <dt>Source of truth</dt>
                <dd>The live CSS of each site</dd>
              </div>
              <div>
                <dt>Changes</dt>
                <dd>
                  <Link to="/docs/adr/brandbook">ADR-0013</Link>
                </dd>
              </div>
            </dl>
            <div className={styles.coverBar} aria-hidden="true">
              <span />
              <span />
            </div>
          </header>

          <section className={styles.toc} aria-labelledby="h-toc">
            <h2 className={styles.tocTitle} id="h-toc">
              Contents
            </h2>
            <ol>
              {CHAPTERS.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`}>
                    <span className={styles.tocNum}>{c.n}</span>
                    <span className={styles.tocText}>{c.title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <ol className={styles.tocApx}>
              {APPENDIX.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`}>
                    <span className={styles.tocNum}>{c.n}</span>
                    <span className={styles.tocText}>{c.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* 01 Brand */}
          <section id="brand" aria-labelledby="h-brand">
            <Divider id="brand" n="01" title="Brand" tone="orange" />
            <div className={styles.pg}>
              <Sub n="1.1" label="Who">
                <p className={styles.lead}>Bachtiar Widyantoro, known as Bach Widy. Technical writer and B2B technical copywriter.</p>
                <p>
                  Ten years as an electrical engineer in lightning protection, earthing and SCADA, now writing the docs, help centers and product
                  pages that engineers trust.
                </p>
              </Sub>
              <Sub n="1.2" label="Promise">
                <p className={styles.lead}>Docs, help centers and product pages engineers trust.</p>
                <p className={styles.small}>From Bach’s LinkedIn headline.</p>
              </Sub>
              <Sub n="1.3" label="Principles">
                <div className={styles.grid3}>
                  <div className={styles.card}>
                    <h4>Show the evidence.</h4>
                    <p>Tests, numbers, the build log. Name only tools used on real work.</p>
                  </div>
                  <div className={styles.card}>
                    <h4>Label spec as spec.</h4>
                    <p>Unrequested samples say so on the page. No co-ownership of other people’s projects.</p>
                  </div>
                  <div className={styles.card}>
                    <h4>Link, don’t copy.</h4>
                    <p>Prices live on workwith.bachwidy.site. Facts live in one place and get linked.</p>
                  </div>
                </div>
              </Sub>
              <Sub n="1.4" label="Two modes">
                <div className={styles.grid2}>
                  <a className={`${styles.card} ${styles.cardCopy}`} href="#color">
                    <h4 className={styles.serif}>Technical Copy</h4>
                    <p>For people deciding to buy. Cream and orange, Fraunces headings.</p>
                  </a>
                  <a className={`${styles.card} ${styles.cardContent}`} href="#color">
                    <h4 className={styles.mono}>Technical Content</h4>
                    <p>For people who already use the product. Mist and blue, JetBrains Mono headings.</p>
                  </a>
                </div>
                <p className={styles.note}>Research, the tests that show how the work is done, is grey and belongs to both modes.</p>
              </Sub>
            </div>
            <Foot label="01 · Brand" />
          </section>

          {/* 02 Logo */}
          <section id="logo" aria-labelledby="h-logo">
            <Divider id="logo" n="02" title="Logo" tone="ink" />
            <div className={styles.pg}>
              <Sub n="2.1" label="Primary">
                <div className={styles.logoStage}>
                  <img src={logo} alt="The Bach Widy logo" width={200} height={200} />
                </div>
                <ol className={styles.anat}>
                  <li>
                    <i>1</i>
                    <span>
                      <b>B on blue #0969DA.</b> Technical Content.
                    </span>
                  </li>
                  <li>
                    <i>2</i>
                    <span>
                      <b>W on orange #EA580C.</b> Technical Copy.
                    </span>
                  </li>
                  <li>
                    <i>3</i>
                    <span>
                      <b>White letters, rounded tile.</b> Corner radius 14 on a 64 unit square.
                    </span>
                  </li>
                </ol>
                <p className={styles.note}>
                  Letters only, two colors. One file serves every site:{' '}
                  <a href={logo} download="bach-widy-logo.svg">
                    download the SVG
                  </a>
                  .
                </p>
              </Sub>
              <Sub n="2.2" label="Clear space">
                <div className={styles.clear}>
                  <div className={styles.clearZone}>
                    <img src={logo} alt="" width={160} height={160} />
                  </div>
                </div>
                <p>Keep a quarter of the tile’s width clear on every side, shown by the dashed line.</p>
              </Sub>
              <Sub n="2.3" label="Sizes">
                <div className={styles.sizes}>
                  {[96, 48, 32, 16].map((s) => (
                    <figure key={s}>
                      <img src={logo} alt="" width={s} height={s} />
                      <figcaption>{s} px</figcaption>
                    </figure>
                  ))}
                </div>
                <p>One file at every size: the same SVG is the 16 px favicon.</p>
              </Sub>
              <Sub n="2.4" label="Misuse">
                <div className={styles.dont}>
                  {[
                    {label: 'Stretch', style: {transform: 'scaleX(1.5)'}},
                    {label: 'Swap or recolor', style: {filter: 'hue-rotate(150deg)'}},
                    {label: 'Rotate', style: {transform: 'rotate(-14deg)'}},
                    {label: 'Add effects', style: {filter: 'drop-shadow(6px 8px 6px rgba(0,0,0,.45)) blur(.4px)'}},
                  ].map((d) => (
                    <figure key={d.label}>
                      <div className={styles.dontStage}>
                        <img src={logo} alt="" width={72} height={72} style={d.style} />
                      </div>
                      <figcaption>
                        <span aria-hidden="true">×</span> {d.label}
                      </figcaption>
                    </figure>
                  ))}
                  <figure>
                    <div className={styles.dontStage}>
                      <span className={styles.fakeBolt}>
                        BW
                        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                          <path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#EAB308" />
                        </svg>
                      </span>
                    </div>
                    <figcaption>
                      <span aria-hidden="true">×</span> Add a symbol
                    </figcaption>
                  </figure>
                  <figure>
                    <div className={styles.dontStage}>
                      <span className={styles.fakeType}>Bach Widy</span>
                    </div>
                    <figcaption>
                      <span aria-hidden="true">×</span> Retype it as text
                    </figcaption>
                  </figure>
                </div>
              </Sub>
            </div>
            <Foot label="02 · Logo" />
          </section>

          {/* 03 Color */}
          <section id="color" aria-labelledby="h-color">
            <Divider id="color" n="03" title="Color" tone="blue">
              Each mode has a light and a dark theme. Tap a color to copy its hex.
            </Divider>
            <div className={styles.pg}>
              <Sub n="3.1" label="Technical Copy">
                <ModePalette mode={copyMode} copied={copied} copy={copy} />
              </Sub>
              <Sub n="3.2" label="Technical Content">
                <ModePalette mode={contentMode} copied={copied} copy={copy} />
              </Sub>
              <Sub n="3.3" label="This site">
                <ModePalette mode={docsMode} copied={copied} copy={copy} />
              </Sub>
              <Sub n="3.4" label="Badges">
                <p>Every sample carries a badge with a fixed fill, so its mode is clear in any theme.</p>
                <div className={styles.badgeRow}>
                  {BADGES.map((b) => (
                    <span key={b.name} className={styles.badgeBig} style={{background: b.hex, color: b.text ?? '#fff'}}>
                      {b.name}
                    </span>
                  ))}
                </div>
                <dl className={styles.kv}>
                  {BADGES.map((b) => (
                    <div key={b.name}>
                      <dt>{b.hex}</dt>
                      <dd>{b.role}</dd>
                    </div>
                  ))}
                </dl>
              </Sub>
              <Sub n="3.5" label="Proportions">
                <div className={styles.prop} role="img" aria-label="Copy mode: background 60%, surface 30%, accent 10%">
                  <span style={{width: '60%', background: '#F7F1E3'}}>Background 60%</span>
                  <span style={{width: '30%', background: '#FFFBF2'}}>Surface 30%</span>
                  <span style={{width: '10%', background: '#EA580C', color: '#1C1917'}}>10%</span>
                </div>
                <div className={styles.prop} role="img" aria-label="Content mode: background 60%, surface 30%, accent 10%">
                  <span style={{width: '60%', background: '#070B12', color: '#CFDAE8'}}>Background 60%</span>
                  <span style={{width: '30%', background: '#0E1623', color: '#CFDAE8'}}>Surface 30%</span>
                  <span style={{width: '10%', background: '#58A6FF', color: '#0D1117'}}>10%</span>
                </div>
                <p className={styles.note}>Accent stays near a tenth of any page or image. More than that and it stops pointing at anything.</p>
              </Sub>
              <Sub n="3.6" label="Contrast">
                <table className={styles.ctab}>
                  <thead>
                    <tr>
                      <th>Sample</th>
                      <th>Pair</th>
                      <th className={styles.right}>Ratio</th>
                      <th>Use for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CONTRAST.map((p) => (
                      <tr key={p.label}>
                        <td>
                          <span className={styles.chip} style={{background: p.bg, color: p.fg}}>
                            Aa
                          </span>
                        </td>
                        <td>{p.label}</td>
                        <td className={styles.right}>
                          <b>{p.ratio.toFixed(1)}:1</b>
                        </td>
                        <td>{p.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className={styles.note}>
                  Ratios use the WCAG 2.x formula; body text needs 4.5:1. A script recomputes every ratio on this page in each build. Text on the Copy
                  orange is dark ink, at 4.9:1, never white, at 3.6:1. That includes the Copy badge.
                </p>
              </Sub>
            </div>
            <Foot label="03 · Color" />
          </section>

          {/* 04 Type */}
          <section id="type" aria-labelledby="h-type">
            <Divider id="type" n="04" title="Typography" tone="cream" />
            <div className={styles.pg}>
              <Sub n="4.1" label="Typefaces">
                <div className={styles.grid4}>
                  {TYPEFACES.map((t) => (
                    <div key={t.name} className={styles.face}>
                      <div className={styles.faceAa} style={{fontFamily: t.css}}>
                        {t.sample}
                      </div>
                      <h4>{t.name}</h4>
                      <p>{t.role}</p>
                    </div>
                  ))}
                </div>
                <p className={styles.note}>All four are free on Google Fonts.</p>
              </Sub>
              <Sub n="4.2" label="Copy mode">
                <div className={`${styles.hier} ${styles.hierCopy}`}>
                  <div>
                    <span className={styles.hierLabel}>
                      <b>Headline</b>Fraunces 700, tracking −2%
                    </span>
                    <span className={styles.serif} style={{fontWeight: 700, fontSize: 'clamp(30px,3.6vw,46px)', lineHeight: 1.05, letterSpacing: '-0.02em'}}>
                      Product pages that answer the <span style={{color: '#C2410C'}}>buyer’s</span> five questions
                    </span>
                  </div>
                  <div>
                    <span className={styles.hierLabel}>
                      <b>Text</b>Plus Jakarta Sans 400
                    </span>
                    <span style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 17}}>Written for the engineer who reads the spec before the demo.</span>
                  </div>
                  <div>
                    <span className={styles.hierLabel}>
                      <b>Label</b>JetBrains Mono 600
                    </span>
                    <span className={styles.mono} style={{fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em'}}>
                      Technical Copy
                    </span>
                  </div>
                </div>
              </Sub>
              <Sub n="4.3" label="Content mode">
                <div className={`${styles.hier} ${styles.hierContent}`}>
                  <div>
                    <span className={styles.hierLabel}>
                      <b>Headline</b>JetBrains Mono 700, tracking −3%
                    </span>
                    <span className={styles.mono} style={{fontWeight: 700, fontSize: 'clamp(26px,3vw,38px)', lineHeight: 1.1, letterSpacing: '-0.03em'}}>
                      Connect your <span style={{color: '#58A6FF'}}>first</span> workspace
                    </span>
                  </div>
                  <div>
                    <span className={styles.hierLabel}>
                      <b>Text</b>Inter 400
                    </span>
                    <span style={{fontFamily: "'Inter', sans-serif", fontSize: 17}}>In about 5 minutes, you send your first request and read the result.</span>
                  </div>
                  <div>
                    <span className={styles.hierLabel}>
                      <b>Code</b>JetBrains Mono 400
                    </span>
                    <code className={styles.codeSample}>curl -sS https://docs.bachwidy.site/api/v1</code>
                  </div>
                </div>
              </Sub>
            </div>
            <Foot label="04 · Typography" />
          </section>

          {/* 05 Voice */}
          <section id="voice" aria-labelledby="h-voice">
            <Divider id="voice" n="05" title="Voice" tone="orange">
              The reader always knows what the piece is about, what Bach thinks, and what is in it for them.
            </Divider>
            <div className={styles.pg}>
              <Sub n="5.1" label="Ten rules">
                <table className={styles.vt}>
                  <thead>
                    <tr>
                      <th />
                      <th>Rule</th>
                      <th>Do</th>
                      <th>Don’t</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VOICE_RULES.map((r, i) => (
                      <tr key={r.rule}>
                        <td className={styles.vtNum}>{String(i + 1).padStart(2, '0')}</td>
                        <td>
                          <b className={styles.vtRule}>{r.rule}</b>
                          <small>{r.why}</small>
                        </td>
                        <td className={styles.vtDo}>
                          {r.doSource ? (
                            <a href={r.doSource.url}>
                              <q>{r.do}</q>
                              <span className={styles.vtSrc}>{r.doSource.label}</span>
                            </a>
                          ) : (
                            <span>{r.do}</span>
                          )}
                        </td>
                        <td className={styles.vtDont}>
                          <q>{r.dont}</q>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className={styles.note}>Quoted “Do” lines are Bach’s published words and link to the source. “Don’t” lines are written for this page.</p>
              </Sub>
              <Sub n="5.2" label="Registers">
                <table className={styles.reg}>
                  <thead>
                    <tr>
                      <th>Where</th>
                      <th>How it sounds</th>
                      <th>Sign-off</th>
                    </tr>
                  </thead>
                  <tbody>
                    {REGISTERS.map((r) => (
                      <tr key={r.where}>
                        <td>
                          <b>{r.where}</b>
                        </td>
                        <td>{r.tone}</td>
                        <td>{r.signOff}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Sub>
              <Sub n="5.3" label="Never">
                <ul className={styles.never}>
                  {NEVER_SHOWN.map((n) => (
                    <li key={n.label}>
                      <b>{n.label}</b>
                      {n.note && <span>{n.note}</span>}
                    </li>
                  ))}
                </ul>
              </Sub>
              <Sub n="5.4" label="Post checks">
                <table className={styles.reg}>
                  <thead>
                    <tr>
                      <th>Check</th>
                      <th>Why</th>
                      <th>Bach’s data</th>
                    </tr>
                  </thead>
                  <tbody>
                    {POST_CHECKS.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <b>{c.rule}</b>
                          {c.status === 'optional' && <em className={styles.optTagLight}>optional</em>}
                        </td>
                        <td>{c.why}</td>
                        <td>{evidenceLine(c.id)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className={styles.note}>
                  Every LinkedIn post runs through these before it goes out. Try them in <a href="#checker">appendix A</a>. Each post is compared
                  with the median of the 10 posts around it, so a growing audience doesn’t flatter newer posts.
                </p>
              </Sub>
              <Sub n="5.5" label="Models">
                <p>
                  Article structure follows Nicolas Cole, Dickie Bush and Daniel Bustamante: one idea, a clear promise, short sections that each hand off to
                  the next.
                </p>
              </Sub>
            </div>
            <Foot label="05 · Voice" />
          </section>

          {/* 06 Covers and charts */}
          <section id="images" aria-labelledby="h-images">
            <Divider id="images" n="06" title="Covers and charts" tone="ink" />
            <div className={styles.pg}>
              <Sub n="6.1" label="Article cover">
                <dl className={styles.kv}>
                  <div>
                    <dt>Canvas</dt>
                    <dd>16:9, export at 1920 × 1080</dd>
                  </div>
                  <div>
                    <dt>Look</dt>
                    <dd>One mode, or both when the story is the move between them</dd>
                  </div>
                  <div>
                    <dt>Type</dt>
                    <dd>Mode headline font, JetBrains Mono label</dd>
                  </div>
                  <div>
                    <dt>Mark</dt>
                    <dd>The logo file, bottom left, with clear space</dd>
                  </div>
                </dl>
                <div className={styles.mockRow}>
                  <div className={`${styles.mock} ${styles.mockCopy}`}>
                    <span className={styles.mockKicker}>Round 1</span>
                    <span className={styles.mockTitle}>Careful research, stuck at 75</span>
                  </div>
                  <div className={`${styles.mock} ${styles.mockContent}`}>
                    <span className={styles.mockKicker}>Round 2</span>
                    <span className={styles.mockTitleMono}>New evidence, 88</span>
                  </div>
                </div>
                <p className={styles.note}>
                  The hackathon cover of 1 Dec 2026 used this split: round 1 in orange and Fraunces, round 2 in blue and JetBrains Mono. Make one in the{' '}
                  <a href="#studio">cover studio</a>.
                </p>
              </Sub>
              <Sub n="6.2" label="Charts">
                <div className={styles.chartDemo} role="img" aria-label="Example bar chart of listings per docs tool: XML 88, Confluence 79, Git 71, Markdown 67 highlighted in orange, Jira 64">
                  {[
                    {l: 'XML', v: 88},
                    {l: 'Confluence', v: 79},
                    {l: 'Git', v: 71},
                    {l: 'Markdown', v: 67, hi: true},
                    {l: 'Jira', v: 64},
                  ].map((b) => (
                    <div key={b.l} className={styles.bar}>
                      <span className={styles.barLabel}>{b.l}</span>
                      <span className={styles.barTrack}>
                        <span className={styles.barFill} style={{width: `${(b.v / 88) * 100}%`, background: b.hi ? '#C2410C' : '#0969DA'}} />
                      </span>
                      <span className={styles.barVal}>{b.v}</span>
                    </div>
                  ))}
                </div>
                <ul className={styles.rules}>
                  <li>Blue for the data, burnt orange for the one bar the reader should look at.</li>
                  <li>Grey for context. No gradients, no 3D, no legend when labels fit on the bars.</li>
                  <li>Title in Fraunces states the finding; labels in Inter; numbers on the bars.</li>
                  <li>
                    The same colors on LinkedIn and on this site, so a chart looks the same in both. Data above: postings per docs tool, from the{' '}
                    <Link to="/docs/research/tools-ranking">docs tool ranking</Link>.
                  </li>
                </ul>
              </Sub>
              <Sub n="6.3" label="Do and don’t">
                <div className={styles.dd}>
                  <figure>
                    <div className={`${styles.mini} ${styles.mockCopy}`}>
                      <span className={styles.miniTitle}>
                        7 checks before you <span style={{color: '#C2410C'}}>publish</span>
                      </span>
                    </div>
                    <figcaption className={styles.ok}>✓ One mode, one accent word</figcaption>
                  </figure>
                  <figure>
                    <div className={styles.mini} style={{background: '#F7F1E3'}}>
                      <span className={styles.miniTitle} style={{color: '#0969DA'}}>
                        7 checks <span style={{color: '#EA580C'}}>before</span> you <span style={{color: '#0969DA'}}>publish</span>
                      </span>
                    </div>
                    <figcaption className={styles.bad}>× Both accents in one line</figcaption>
                  </figure>
                  <figure>
                    <div className={styles.mini} style={{background: 'linear-gradient(160deg,#6b5bff,#c86bfa)'}}>
                      <span className={styles.miniTitle} style={{color: '#fff', textAlign: 'center'}}>
                        7 HACKS!!!
                      </span>
                    </div>
                    <figcaption className={styles.bad}>× Gradients and shouting</figcaption>
                  </figure>
                  <figure>
                    <div className={styles.mini} style={{background: '#F7F1E3'}}>
                      <span style={{fontSize: 8, lineHeight: 1.3, color: '#4F4A44'}}>
                        Before publishing any document you should always make sure that every single number is checked against its original source and that the
                        reader can follow each step without needing to ask anybody for help or context that is not on the page itself.
                      </span>
                    </div>
                    <figcaption className={styles.bad}>× A wall of text</figcaption>
                  </figure>
                </div>
              </Sub>
            </div>
            <Foot label="06 · Covers and charts" />
          </section>

          {/* 07 Samples and docs */}
          <section id="samples" aria-labelledby="h-samples">
            <Divider id="samples" n="07" title="Samples and docs" tone="blue" />
            <div className={styles.pg}>
              <Sub n="7.1" label="Samples">
                <ul className={styles.rules}>
                  <li>Every sample belongs to exactly one mode and carries its badge.</li>
                  <li>
                    A sample nobody asked for says so at the top, as the{' '}
                    <a href="https://euler.bachwidy.site">EULER help-center sample</a> does: “Sample, not official.”
                  </li>
                  <li>Each sample links to its source, its test or its build log.</li>
                </ul>
              </Sub>
              <Sub n="7.2" label="Docs">
                <p>
                  Docs follow the site’s <Link to="/docs/about-this-build/style-guide">style guide</Link>: a Microsoft base with house rules, checked by Vale,
                  markdownlint and lychee on every pull request.
                </p>
                <p>
                  Content types follow Diátaxis: tutorial, how-to guide, reference, explanation. Every page links to at least 2 others (
                  <Link to="/docs/adr/writing-index-and-page-links">ADR-0008</Link>).
                </p>
              </Sub>
            </div>
            <Foot label="07 · Samples and docs" />
          </section>

          {/* 08 Checklist */}
          <section id="check" aria-labelledby="h-check">
            <Divider id="check" n="08" title="Checklist" tone="orange" />
            <div className={styles.pg}>
              <Sub n="8.1" label="Before you publish">
                <ul className={styles.checklist}>
                  {CHECKLIST.map((c) => (
                    <li key={c}>
                      <span aria-hidden="true" className={styles.box} />
                      {c}
                    </li>
                  ))}
                </ul>
              </Sub>
            </div>
            <Foot label="08 · Checklist" />
          </section>

          {/* Appendix */}
          <section id="checker" aria-labelledby="h-checker" className={styles.apxDark}>
            <div className={styles.apxHead}>
              <span className={styles.apxNum} aria-hidden="true">
                A
              </span>
              <h2 id="h-checker">Voice checker</h2>
            </div>
            <div className={styles.pg}>
              <VoiceChecker />
            </div>
          </section>

          <section id="studio" aria-labelledby="h-studio" className={styles.apxPaper}>
            <div className={styles.apxHead}>
              <span className={styles.apxNum} aria-hidden="true">
                B
              </span>
              <h2 id="h-studio">Cover studio</h2>
            </div>
            <div className={styles.pg}>
              <CoverStudio />
            </div>
          </section>

          <section id="tokens" aria-labelledby="h-tokens">
            <div className={styles.apxHead}>
              <span className={styles.apxNum} aria-hidden="true">
                C
              </span>
              <h2 id="h-tokens">Design tokens</h2>
            </div>
            <div className={styles.pg}>
              <Tokens />
            </div>
          </section>

          <section id="claude" aria-labelledby="h-claude" className={styles.apxOrange}>
            <div className={styles.apxHead}>
              <span className={styles.apxNum} aria-hidden="true">
                D
              </span>
              <h2 id="h-claude">Give it to Claude</h2>
            </div>
            <div className={styles.pg}>
              <ClaudeBlock />
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
