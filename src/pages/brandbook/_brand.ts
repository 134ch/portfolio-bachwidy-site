// Brand data for /brandbook. One source for the page, the design tokens
// appendix and the "give it to Claude" block.
//
// Sources, checked 11 Dec 2026:
// - Colors and fonts of bachwidy.site: public/design.css in 134ch/bachwidy.site
//   (four states: copy/content x light/dark), and its mode badges.
// - Logo and design rules: public/logo.svg and docs/HANDOVER.md in the same repo.
// - This site's palette: src/css/custom.css and docs/adr/0005-shared-brand.md.
// - Voice: Bach's own writing rules (28 Nov 2026) and his LinkedIn articles.
// Contrast ratios are computed with the WCAG 2.x formula by
// scripts/check-brand-contrast.mjs, which fails the build if a ratio here drifts.

export const VERSION = 'v1.0 · 11 Dec 2026';

export type Swatch = {name: string; hex: string; role: string; text?: string};

export type Mode = {
  id: 'copy' | 'content' | 'docs';
  label: string;
  short: string;
  audience: string;
  headingFont: string;
  bodyFont: string;
  light: Swatch[];
  dark: Swatch[];
};

export const MODES: Mode[] = [
  {
    id: 'copy',
    label: 'Technical Copy',
    short: 'Copy',
    audience: 'Writing for people deciding to buy: product pages, buyer articles, landing pages, email courses.',
    headingFont: 'Fraunces',
    bodyFont: 'Plus Jakarta Sans',
    light: [
      {name: 'Cream', hex: '#F7F1E3', role: 'Background, 60%'},
      {name: 'Card', hex: '#FFFBF2', role: 'Surface, 30%'},
      {name: 'Ink', hex: '#1C1917', role: 'Text and borders'},
      {name: 'Orange', hex: '#EA580C', role: 'Accent, 10%'},
      {name: 'Burnt orange', hex: '#C2410C', role: 'Accent hover, orange text'},
    ],
    dark: [
      {name: 'Night', hex: '#151413', role: 'Background, 60%'},
      {name: 'Card', hex: '#1F1D1B', role: 'Surface, 30%'},
      {name: 'Bone', hex: '#F1ECE2', role: 'Text'},
      {name: 'Amber', hex: '#FB923C', role: 'Accent, 10%'},
    ],
  },
  {
    id: 'content',
    label: 'Technical Content',
    short: 'Content',
    audience: 'Writing for people who already use a product: help centers, user guides, API docs, tutorials.',
    headingFont: 'JetBrains Mono',
    bodyFont: 'Inter',
    light: [
      {name: 'Mist', hex: '#F4F7FB', role: 'Background, 60%'},
      {name: 'Panel', hex: '#E9EFF7', role: 'Surface, 30%'},
      {name: 'Navy', hex: '#0B2545', role: 'Text'},
      {name: 'Engineering blue', hex: '#0969DA', role: 'Accent, 10%'},
    ],
    dark: [
      {name: 'Deep', hex: '#070B12', role: 'Background, 60%'},
      {name: 'Panel', hex: '#0E1623', role: 'Surface, 30%'},
      {name: 'Frost', hex: '#CFDAE8', role: 'Text'},
      {name: 'Electric blue', hex: '#58A6FF', role: 'Accent, 10%'},
    ],
  },
  {
    id: 'docs',
    label: 'Docs (this site)',
    short: 'Docs',
    audience: 'docs.bachwidy.site: both kinds of work, so blue leads and orange marks the highlight.',
    headingFont: 'Fraunces',
    bodyFont: 'Inter',
    light: [
      {name: 'White', hex: '#FFFFFF', role: 'Background'},
      {name: 'Surface', hex: '#F6F8FA', role: 'Navbar, cards'},
      {name: 'Graphite', hex: '#24292F', role: 'Text'},
      {name: 'Engineering blue', hex: '#0969DA', role: 'Links and controls'},
      {name: 'Burnt orange', hex: '#C2410C', role: 'Highlight, sparingly'},
    ],
    dark: [
      {name: 'Canvas', hex: '#0D1117', role: 'Background'},
      {name: 'Surface', hex: '#161B22', role: 'Navbar, cards'},
      {name: 'Silver', hex: '#C9D1D9', role: 'Text'},
      {name: 'Electric blue', hex: '#58A6FF', role: 'Links and controls'},
      {name: 'Amber', hex: '#FB923C', role: 'Highlight, sparingly'},
    ],
  },
];

export const BADGES: Swatch[] = [
  {name: 'Content', hex: '#0969DA', role: 'Badge on every Technical Content sample', text: '#FFFFFF'},
  {name: 'Copy', hex: '#EA580C', role: 'Badge on every Technical Copy sample. Dark ink text, never white', text: '#1C1917'},
  {name: 'Research', hex: '#57534E', role: 'Badge on tests and research, shown in both modes', text: '#FFFFFF'},
];

export type ContrastPair = {fg: string; bg: string; label: string; ratio: number; use: string};

// Ratios rounded down to one decimal. scripts/check-brand-contrast.mjs recomputes them.
export const CONTRAST: ContrastPair[] = [
  {fg: '#1C1917', bg: '#F7F1E3', label: 'Ink on cream', ratio: 15.5, use: 'Any text'},
  {fg: '#C2410C', bg: '#F7F1E3', label: 'Burnt orange on cream', ratio: 4.6, use: 'Any text'},
  {fg: '#EA580C', bg: '#F7F1E3', label: 'Orange on cream', ratio: 3.2, use: 'Large text and shapes only'},
  {fg: '#1C1917', bg: '#EA580C', label: 'Ink on orange', ratio: 4.9, use: 'Any text'},
  {fg: '#FFFFFF', bg: '#EA580C', label: 'White on orange', ratio: 3.6, use: 'Large text only (18 px bold or 24 px)'},
  {fg: '#FB923C', bg: '#151413', label: 'Amber on night', ratio: 8.1, use: 'Any text'},
  {fg: '#0B2545', bg: '#F4F7FB', label: 'Navy on mist', ratio: 14.3, use: 'Any text'},
  {fg: '#0969DA', bg: '#F4F7FB', label: 'Blue on mist', ratio: 4.8, use: 'Any text'},
  {fg: '#FFFFFF', bg: '#0969DA', label: 'White on blue', ratio: 5.2, use: 'Any text'},
  {fg: '#58A6FF', bg: '#070B12', label: 'Electric blue on deep', ratio: 7.8, use: 'Any text'},
  {fg: '#FFFFFF', bg: '#57534E', label: 'White on research grey', ratio: 7.6, use: 'Any text'},
  {fg: '#C2410C', bg: '#FFFFFF', label: 'Burnt orange on white', ratio: 5.2, use: 'Any text'},
];

export type Typeface = {name: string; role: string; sample: string; css: string};

export const TYPEFACES: Typeface[] = [
  {name: 'Fraunces', role: 'Headings in Copy mode and on this site. Weights 600 to 700.', sample: 'Aa', css: "'Fraunces', Georgia, serif"},
  {name: 'JetBrains Mono', role: 'Headings in Content mode, code, badges and labels.', sample: 'Aa', css: "'JetBrains Mono', ui-monospace, monospace"},
  {name: 'Inter', role: 'Body text in Content mode and on this site.', sample: 'Aa', css: "'Inter', system-ui, sans-serif"},
  {name: 'Plus Jakarta Sans', role: 'Body text in Copy mode.', sample: 'Aa', css: "'Plus Jakarta Sans', system-ui, sans-serif"},
];

export type VoiceRule = {
  rule: string;
  why: string;
  do: string;
  doSource?: {label: string; url: string};
  dont: string;
};

// "Do" lines in quotation marks are Bach's own published words; the source links to them.
// "Don't" lines are written for this page as counterexamples.
export const VOICE_RULES: VoiceRule[] = [
  {
    rule: 'One piece, one idea.',
    why: 'If the idea does not fit in one sentence before you write, the piece is two pieces.',
    do: "I researched 1,003 technical writer job listings so you don't learn the wrong tools",
    doSource: {label: 'LinkedIn article, 30 Nov 2026', url: 'https://www.linkedin.com/pulse/i-researched-1003-technical-writer-job-listings-so-you-widyantoro-wywxc/'},
    dont: 'Job listings, docs tools, Office, AI and my portfolio build: everything I learned this month',
  },
  {
    rule: 'Result or conclusion first.',
    why: 'Readers decide in the first three sentences. For steps, say what following them gets you.',
    do: "Short answer: on a well-specified front-end build, Modern Web Guidance didn't change which patterns the agent used.",
    doSource: {label: 'LinkedIn article, 14 Nov 2026', url: 'https://www.linkedin.com/pulse/i-tested-googles-modern-web-guidance-coding-agent-bachtiar-widyantoro-0e3nc/'},
    dont: 'Before we get into the results, let me explain how I set up the test environment.',
  },
  {
    rule: 'Every number gets its meaning.',
    why: 'A number alone is trivia. Say what it means for the reader in the next breath.',
    do: 'I ran Firecrawl, Crawl4AI, and Jina Reader over 12 pages, twice each, then asked an LLM 36 questions from the converted markdown. It got 27 right.',
    doSource: {label: 'LinkedIn article, 25 Nov 2026', url: 'https://www.linkedin.com/pulse/i-spent-7-hours-testing-3-markdown-converters-one-full-widyantoro-rc7oc/'},
    dont: '1,003 listings. 32 tools. 286 mentions. 7 regions.',
  },
  {
    rule: 'Start from the reader’s problem.',
    why: 'Open on what the reader is stuck on, then on what you did about it.',
    do: 'Every technical writer roadmap gives you a list of tools to learn, but none of them tell you how often employers actually ask for those tools.',
    doSource: {label: 'LinkedIn article, 30 Nov 2026', url: 'https://www.linkedin.com/pulse/i-researched-1003-technical-writer-job-listings-so-you-widyantoro-wywxc/'},
    dont: 'I have always been passionate about documentation and wanted to share my journey.',
  },
  {
    rule: 'Show proof, not adjectives.',
    why: 'Say what you built and what it did. Name only tools used on real work, and label spec work as spec.',
    do: 'By the end of this guide, when someone fills in a form on your website and, about 8 seconds later, has a personal reply in their inbox, …',
    doSource: {label: 'LinkedIn article, 15 Nov 2026', url: 'https://www.linkedin.com/pulse/how-build-website-actually-gives-you-leads-sends-email-widyantoro-kyhac/'},
    dont: 'A world-class, end-to-end automation solution that transforms your lead generation.',
  },
  {
    rule: 'One paragraph, one new thing.',
    why: 'Stacked facts bury the point. Each paragraph adds one thing and links to the next.',
    do: 'Open and close each section with one short sentence. The closing sentence leads into the next section.',
    dont: 'The tool is fast, open source, supports 40 formats, has a CLI, an API and a GitHub Action, and the team ships monthly.',
  },
  {
    rule: 'Only what the reader needs.',
    why: 'Work notes, counting rules and private shorthand stay out, unless they are told as a story for the reader.',
    do: 'Put the method in a short note at the end, with a link to the research page.',
    dont: 'After correcting the Markdown count for the Maryland abbreviation and re-running the Office recount, …',
  },
  {
    rule: 'Titles are clear, not clever.',
    why: 'A title names the topic, who it is for and what they get.',
    do: "I tested Google's Modern Web Guidance on a coding agent",
    doSource: {label: 'LinkedIn article, 14 Nov 2026', url: 'https://www.linkedin.com/pulse/i-tested-googles-modern-web-guidance-coding-agent-bachtiar-widyantoro-0e3nc/'},
    dont: 'The Guidance Paradox',
  },
  {
    rule: 'Plain, even a little rough.',
    why: 'Plain words beat slogan polish. Staccato fragments and forced punch read as generated.',
    do: 'I scored 88 out of 100 and placed 4th in We The Flywheel\'s "Find the Gap" hackathon. But the 88 didn\'t come from working harder.',
    doSource: {label: 'LinkedIn article, 1 Dec 2026', url: 'https://www.linkedin.com/pulse/wtf-hackathon-how-i-scored-88-placed-spot-4-what-from-widyantoro-qvb5c/'},
    dont: 'Hustle. Grind. Results. That’s the game.',
  },
  {
    rule: 'Close on the idea, then one light question.',
    why: 'The ending restates the main idea in a usable form and adds nothing new.',
    do: 'End with one light question, or a soft ask such as: Wanna see how it works? Drop me a reply.',
    dont: 'In conclusion, there are many exciting new possibilities. Stay tuned for more!!!',
  },
];

export type PostCheck = {
  id: 'hook' | 'colon' | 'sentences' | 'notI' | 'number' | 'heresHow' | 'emDash' | 'tags' | 'never';
  rule: string;
  why: string;
  status: 'required' | 'optional';
};

// The checks a LinkedIn post runs through before it goes out. Picked by Bach on
// 11 Dec 2026 from a data-backed checklist: the format and the method are borrowed,
// the numbers must come from his own posts (src/data/voice-evidence.json).
export const POST_CHECKS: PostCheck[] = [
  {id: 'hook', rule: 'Hook of 10 words or fewer', why: 'The first line has to fit before “…see more” on a phone.', status: 'required'},
  {id: 'colon', rule: 'Colon before a list', why: 'The line before a list says what the list is.', status: 'required'},
  {id: 'sentences', rule: 'Short sentences', why: 'Average words per sentence at or under the target. Nothing over 35 words.', status: 'required'},
  {id: 'notI', rule: 'Doesn’t open with “I”', why: 'The hook starts from the reader or the result.', status: 'required'},
  {id: 'number', rule: 'A real number up top', why: 'Only a number you can prove. Optional: it never fails a draft.', status: 'optional'},
  {id: 'heresHow', rule: 'Not “Here’s how…”', why: 'Name the result, or write “How to …”.', status: 'required'},
  {id: 'emDash', rule: 'No em dash', why: 'None anywhere, not even on a line of its own. A permanent rule.', status: 'required'},
  {id: 'tags', rule: 'No hashtags, no emoji', why: 'Unless the brief requires them.', status: 'required'},
  {id: 'never', rule: 'No words from the Never list', why: 'The list in 5.3, plus the “not X, but Y” turn.', status: 'required'},
];

export type Register = {where: string; tone: string; signOff: string};

export const REGISTERS: Register[] = [
  {where: 'LinkedIn post', tone: 'About the reader, not “I”. Specific, no spoilers, a gain or loss in the hook. 3 to 4 lines.', signOff: 'None'},
  {where: 'LinkedIn article', tone: 'The ten rules above. Section conclusions as blockquotes. Outline approved before the draft.', signOff: 'One light question'},
  {where: 'Companion post for an article', tone: 'Creates curiosity, not a summary. Gives a reason to read.', signOff: '“I break down X in this article.”'},
  {where: 'Formal application', tone: 'Plain, simple, direct.', signOff: 'Best Regards, Bachtiar Widyantoro'},
  {where: 'Client and support', tone: 'Warm, solution first.', signOff: 'Bach'},
  {where: 'Documentation', tone: 'The site’s style guide: Microsoft base, house rules, checked by Vale on every pull request.', signOff: 'None'},
];

// Checked by the voice checker in the appendix. Lowercase; matched as whole phrases.
export const NEVER: {phrase: string; note?: string}[] = [
  {phrase: 'game-changer'},
  {phrase: 'game changer'},
  {phrase: 'skyrocket'},
  {phrase: 'unleash'},
  {phrase: 'synergy'},
  {phrase: 'delve into'},
  {phrase: 'testament to'},
  {phrase: 'i hope this email finds you well'},
  {phrase: "here's what matters"},
  {phrase: 'here’s what matters'},
  {phrase: "let's make this clear"},
  {phrase: 'let’s make this clear'},
  {phrase: 'to be honest', note: '“Honest” as a qualifier'},
  {phrase: 'honestly', note: '“Honest” as a qualifier'},
  {phrase: 'act now', note: 'Fake urgency'},
  {phrase: 'limited time', note: 'Fake urgency'},
  {phrase: "don't miss out", note: 'Fake urgency'},
  {phrase: 'don’t miss out', note: 'Fake urgency'},
  {phrase: 'world-class'},
  {phrase: 'revolutionize'},
];

export const NEVER_SHOWN: {label: string; note?: string}[] = [
  {label: '“Game-changer”'},
  {label: '“Skyrocket” / “unleash”'},
  {label: '“Synergy”'},
  {label: '“Delve into”'},
  {label: '“Testament to”'},
  {label: '“I hope this email finds you well”'},
  {label: '“Here’s what matters.”'},
  {label: '“Let’s make this clear.”'},
  {label: '“It’s not X, it’s Y.”', note: 'The not-X-but-Y turn'},
  {label: '“Honest” as a qualifier'},
  {label: 'Fake urgency'},
  {label: '“Here’s how…” as a hook', note: 'Name the result, or write “How to …”'},
  {label: 'Hashtags', note: 'Unless the brief requires them'},
  {label: 'Em dashes and emoji', note: 'Anywhere. The sites fail the build on both.'},
];

export const CHECKLIST: string[] = [
  'The idea fits in one sentence, and every section serves it.',
  'The benefit is clear in the first three sentences.',
  'Every number is real and followed by what it means.',
  'No internal context, unless it is told as a story for the reader.',
  'No phrase from the Never list. No em dash, no emoji, no hashtags unless the brief requires them.',
  'Posts: passes the voice checker in appendix A. A number up top is optional, and only one you can prove.',
  'One mode only: Copy (orange) or Content (blue). Research is grey in both.',
  'The right fonts for the mode, and text contrast of at least 4.5:1.',
  'The logo is the file as it is: two colors, letters only.',
  'Tools named are tools used on real work. Spec work is labeled spec.',
];
