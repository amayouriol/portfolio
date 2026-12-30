/* Andrea Mayo — portfolio. Vanilla JS port of the Claude Design prototype. */
'use strict';

/* ================= CONFIG — edit these ================= */
const CONFIG = {
  email: 'andrea_mayo@mba.berkeley.edu',
  linkedin: 'https://www.linkedin.com/in/amayouriol',
  github: 'https://github.com/amayouriol',
  substack: 'https://substack.com/@amayo286',
  x: 'https://x.com/amayo286',
  photo: 'assets/andrea.jpg' // TODO: drop Andrea's photo here (3:4 works best)
};

/* ================= helpers ================= */
const UNITLESS = new Set(['opacity', 'zIndex', 'flex', 'lineHeight', 'fontWeight']);
const st = (o) => Object.entries(o).map(([k, v]) =>
  k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()) + ':' + (typeof v === 'number' && !UNITLESS.has(k) ? v + 'px' : v)).join(';');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

function layer(seed, n, size, dur, op, blue) {
  const r = rnd(seed), g = [], T = 400;
  for (let i = 0; i < n; i++) {
    const b = blue && r() > 0.6;
    const c = b ? 'rgba(101,185,208,' + (0.6 + r() * 0.4) + ')' : 'rgba(231,232,228,' + (0.45 + r() * 0.55) + ')';
    g.push('radial-gradient(' + size + 'px ' + size + 'px at ' + Math.floor(r() * T) + 'px ' + Math.floor(r() * T) + 'px,' + c + ' 0,' + c + ' 45%,transparent 100%)');
  }
  return { position: 'absolute', top: 0, left: 0, width: 'calc(100% + 400px)', height: 'calc(100% + 400px)', backgroundImage: g.join(','), backgroundSize: T + 'px ' + T + 'px', animation: 'drift ' + dur + 's linear infinite', opacity: op, pointerEvents: 'none' };
}
const SF = {
  A: st(layer(11, 28, 1.6, 240, 0.8, false)),
  B: st(layer(23, 12, 2.2, 160, 0.95, true)),
  C: st(layer(37, 5, 3, 100, 1, true)),
  C2: st({ ...layer(51, 18, 1.8, 260, 0.6, true), height: '100%', width: '100%' }),
  D: st(layer(71, 60, 1.2, 320, 0.55, false)),   // dense, tiny, far away
  E: st(layer(83, 9, 3.4, 70, 1, true))          // few, bright, close
};
/* depth: each layer shifts a different number of px with the pointer (far = small, near = large) */
const PLX = { D: 4, A: 8, B: 16, C: 28, E: 44 };
const starsPlx = (...k) => k.map((x) => `<div class="plx" data-depth="${PLX[x]}" style="position:absolute;inset:0;transition:transform .7s cubic-bezier(.2,.7,.2,1)"><div style="${SF[x]}"></div></div>`).join('');
const stars = (...k) => k.map((x) => `<div style="${SF[x]}"></div>`).join('');

function bits(seed) {
  const r = rnd(seed), T = ['dial', 'btn', 'vent', 'switch', 'screen', 'dial', 'btn', 'btn', 'vent', 'screen', 'switch', 'dial', 'btn', 'vent', 'dial'];
  const C = ['#E39B36', '#65B9D0', '#C7594F', '#7FAF7B', '#E8C943'];
  return T.map((k) => {
    const c = C[Math.floor(r() * C.length)];
    const box = { height: 54, display: 'grid', placeItems: 'center', background: '#171a19', border: '1px solid #2f3533', borderRadius: 3, boxShadow: 'inset 0 0 8px #000,0 1px 0 rgba(255,255,255,.05)', overflow: 'hidden' };
    let inner = {};
    if (k === 'dial') inner = { display: 'block', width: 42, height: 42, borderRadius: '50%', background: 'radial-gradient(circle,#0b0d0d 0 9px,#2a2f2d 10px 12px,transparent 13px),conic-gradient(from -135deg,' + c + ' 0 ' + Math.floor(20 + r() * 50) + '%,#2a2f2d 0 75%,transparent 0)', boxShadow: '0 0 0 2px #050606' };
    if (k === 'btn') inner = { display: 'block', width: 26, height: 26, borderRadius: 4, background: c, boxShadow: '0 0 10px ' + c + ',inset 0 -4px 0 rgba(0,0,0,.35)', opacity: 0.9 };
    if (k === 'vent') inner = { display: 'block', width: '100%', height: '100%', background: 'repeating-linear-gradient(0deg,#050606 0 3px,#2f3533 3px 6px)' };
    if (k === 'switch') inner = { display: 'block', width: 30, height: 12, background: '#050606', border: '1px solid #4a504d', borderRadius: 2, boxShadow: 'inset ' + (r() > 0.5 ? '12px' : '-12px') + ' 0 0 -4px #aab0ab' };
    if (k === 'screen') inner = { display: 'block', width: '84%', height: '70%', background: 'repeating-linear-gradient(0deg,rgba(127,175,123,.7) 0 2px,transparent 2px 6px),#031013', border: '2px solid #050606', boxShadow: '0 0 0 1px #3a403e' };
    return { box: st(box), inner: st(inner) };
  });
}

/* ================= content ================= */
const DEST = [
  { n: '01', t: 'Her Story', s: 'The path from finance to product and strategy.', id: 'story', code: 'RT-01', say: 'Origin coordinates loaded. Curiosity levels: unusually high.' },
  { n: '02', t: 'How She Works', s: 'Problems, decisions, and measurable outcomes.', id: 'projects', code: 'RT-02', say: 'Project coordinates locked. This is the good stuff.', pick: 'Finally, someone who knows how to navigate.' },
  { n: '03', t: 'Experience', s: 'Roles, achievements, and education.', id: 'experience', code: 'RT-03', say: 'Career archive open. It is... impressively organized.' },
  { n: '04', t: 'Portfolio', s: 'Prototypes and experiments built with AI.', id: 'portfolio', code: 'RT-04', say: 'Workbench online. Some of these even work on the first try.' },
  { n: '05', t: 'Contact', s: 'Start a conversation.', id: 'contact', code: 'RT-05', say: 'Communications online. Try not to overthink the subject line.' }
];

const CHAPTERS = [
  { n: '01', k: 'Curiosity', g: 'ask', t: 'Curiosity', p: 'As a kid she never stopped asking “why?” Economics gave her a way to chase the answers, and in every role since she has questioned how things are done, then helped make them better.', l: 'Ask before assuming' },
  { n: '02', k: 'Adaptability', g: 'adapt', t: 'Adaptability', p: 'Growing up on the move made change feel normal. Being the oldest sibling made order a habit. Together, they make her the person who brings structure to messy, shifting situations.', l: 'Adapt fast, keep order' },
  { n: '03', k: 'Connecting the dots', g: 'connect', t: 'Connecting the dots', p: 'EY taught teamwork, BBVA client obsession, BCP how to build from what a business really needs. Her best work happens between customer needs, business goals and what technology makes possible.', l: 'Build for the people who use it' },
  { n: '04', k: 'Why Berkeley', g: 'why', t: 'Why Berkeley, why now', p: 'She came to Haas to learn how products are built from the inside and to add a strategic mindset. Looking for 2027 internships.', l: 'Move from insight to action' }
];

const PROJECTS = [
  { thumb: 'cashflow', title: 'Cash Flow Module for Credit Analysis', summary: 'Raised the need in user research, then owned a new cash flow module end to end.',
    metrics: [{ v: '10h → 3h', t: 'analysis time per case' }, { v: '~2,500', t: 'people used the module' }, { v: '50%', t: 'of the loan book covered' }],
    tags: ['Discovery', '0-to-1 delivery', 'Adoption'],
    secs: [['Discovery', 'The need surfaced in user research with the analysts who built cash flow analyses by hand.'], ['Her role', 'Owned the module end to end with a team of 4 over roughly 10 months.'], ['Approach', 'Roadmap: test an MVP, iterate, launch, then v2. She defined v2.'], ['Adoption', '240 people trained directly through 15 champions.'], ['Impact', 'Analysis time fell from 10 hours to 3 per case; ~2,500 people used the module.']] },
  { thumb: 'agents', title: 'AI-Assisted Credit Reports', summary: 'As product owner, defined what 4 AI agents delivered and proved it in a controlled pilot.',
    metrics: [{ v: '15 → 5 days', t: 'client response time' }, { v: '10 + 10', t: 'test and control officers' }, { v: '10+', t: 'test rounds with engineers' }],
    tags: ['AI product', 'Experiment design', 'Engineering'],
    secs: [['Her role', 'Product owner. Led 5 engineers through 10+ test rounds.'], ['Solution', '4 AI agents: 3 gathering inputs and 1 drafting the report.'], ['Experiment', '3-month controlled pilot with 20 officers, randomized within teams (10 test, 10 control).'], ['Decision', 'Recommended an express path for 30% of the year’s cases; management made the call.'], ['Impact', 'Client response time fell by two-thirds, from 15 days to 5.']] },
  { thumb: 'dash', title: 'Reporting Dashboard', summary: 'Traced a 60-day reporting cycle to teams trusting their own spreadsheets over the source system, then led 7 people to retire them.',
    metrics: [{ v: '60 → 5 days', t: 'reporting cycle' }, { v: '80+', t: 'users across 12 credit teams' }, { v: '94', t: 'internal NPS among users' }],
    tags: ['Data product', 'Adoption', 'Leadership'],
    secs: [['Problem', 'Reporting took 60 days because teams trusted their own spreadsheets over the source system.'], ['Her role', 'Led a 7-person team over 6–8 months. Set the project’s success metrics (reporting time, zero data complaints) and locked closed records.'], ['Impact', 'Monthly performance report in 5 days instead of 60; 80+ users from analysts to Deputy Managers.'], ['Recognition', 'Division award.']] },
  { thumb: 'engine', title: 'Self-Service Decision Engine', summary: 'Found most invoice financing requests were approved anyway, then built rules letting sales disburse smaller deals on their own.',
    metrics: [{ v: '85%', t: 'of requests historically approved' }, { v: '80%', t: 'of requests under the $40K threshold' }, { v: '2.8%', t: 'defaults vs a 3.5% target' }],
    tags: ['Decision systems', '0-to-1 delivery', 'Risk'],
    secs: [['Discovery', 'Analyzed 12 months of data; in a 352-request sample over 6 months, 85% were approved anyway.'], ['Solution', 'Rules built on 7 variables let sales disburse requests under $40K without credit review.'], ['Approach', 'Proposed as a one-year trial to keep risk visible.'], ['Impact', 'Processing time halved; defaults stayed at 2.8% against a 3.5% target.']] }
];

const JOBS = [
  { logo: 'bcp', org: 'BCP · 2025–2026', role: 'Deputy Manager, Credit Risk', items: [
    'Raised the need in user research, then owned a new cash flow module end to end with a team of 4 over ~10 months. ~2,500 people used it, covering 50% of the loan book.',
    'As product owner, defined 4 AI agents and led 5 engineers through 10+ test rounds. A 3-month pilot with 20 officers cut client response time from 15 days to 5.',
    'Designed a staged funding plan that let a fintech in the group launch its first credit card. The CFO approved it as funding grew from $7M to $150M.',
    'Turned 70+ client conversations into an early-warning flag that reached 30 at-risk clients before they asked. None has defaulted.',
    'Set the growth strategy for a $365M portfolio: lending up 38% in a year, bad loans down from 6.54% to 2.96%.'
  ] },
  { logo: 'bcp', org: 'BCP · 2023–2025', role: 'Assistant Manager, Credit Risk', items: [
    'Led 7 people to ship a dashboard that replaced team spreadsheets. Reporting went from 60 days to 5, with 80+ users and an internal NPS of 94.',
    'Redesigned the CRM with a UX designer and IT, shipping 15 fixes. Real-time logging rose from 20% to 50% in the first month.',
    'Gave every client a dedicated analyst across a 100-person credit division, cutting analysis time by 7 days.',
    'Wrote lending criteria for digital companies with no credit history. The segment tripled with no material defaults.'
  ] },
  { logo: 'bcp', org: 'BCP · 2021–2023', role: 'Deputy Assistant Manager', items: [
    'Built rules on 7 variables so sales could approve deals under $40K on their own. Volume grew 2.5x and defaults stayed at 2.8% against a 3.5% target.',
    'Rewrote a 10-page approval policy with sales, data, legal and product. Monthly volume grew 41% the following year.',
    'The only analyst to win approval authority, which moved responses from next-day to same-day.',
    'Designed and taught a week-long financial analysis course for commercial teams.'
  ] },
  { logo: 'bcp', org: 'BCP · 2020–2021', role: 'Analyst', items: [
    'Named best analyst of the semester three months into the role.',
    'Spotted a mismatch between 12-month debt and a client’s 3-year contracts before it showed in the financials, then restructured the debt.'
  ] },
  { logo: 'bbva', org: 'BBVA · 2020', role: 'Business Analyst', items: [
    'Raced a capped government relief pool by modeling cash flows live on client calls, structuring loans for 10 clients who then placed all their financing with the bank.'
  ] },
  { logo: 'ey', org: 'EY · 2018–2020', role: 'Transfer Pricing', items: [
    'Built transfer pricing documentation for some of Peru’s largest economic groups and multinationals.',
    'Learned to structure ambiguous questions, analyze businesses and communicate clear conclusions.'
  ] }
];
const CAPS = ['Problem framing', 'Analytical thinking', 'Cross-functional leadership', 'Execution', 'Building with AI', 'Executive communication'];
const VOLUNTEER = [
  { logo: 'assets/logos/wif.png', org: 'Women in Finance', role: 'Product Manager, Volunteer', when: '2025–2026',
    text: 'Built a recruiting portal for a 12-person nonprofit with AI coding tools. Applications, reviews, interviews and mentor matching now run in one place, and mentee selection went from 20+ days to about 10.'
  }
];
const EDU = [
  { logo: 'haas', school: 'UC Berkeley — Haas School of Business', a: 'MBA Candidate', b: 'Expected May 2028' },
  { logo: 'esan', school: 'Universidad ESAN', a: 'Bachelor’s in Economics and International Business', b: 'June 2019' },
  { logo: 'emstrasbourg', school: 'EM Strasbourg Business School', a: 'European Management · international exchange', b: 'December 2017' }
];
const SLOTS = [
  { thumb: 'crm', n: 'PROJECT 01', t: 'Women in Finance: one portal for the whole mentorship cycle', d: [
    ['The problem', 'A 12-person nonprofit ran its mentorship applications out of one shared spreadsheet. Coordinators blocked each other, comments broke the rows, and picking mentees took 20+ days.'],
    ['What she built', 'She scoped and shipped a team portal that runs the cycle end to end: applicant profiles with AI summaries, reviews and interviews done in parallel, automatic reviewer assignment, mentor matching, and the event calendar, task board and director dashboard around it.'],
    ['The impact', 'Mentee selection fell from 20+ days to about 10, and the whole team now works in one system instead of one spreadsheet.']
  ], tags: ['0-to-1 product', 'Prioritization', 'Workflow automation', 'Claude Code', 'Codex', 'Vercel'], href: 'wif-mentorship-crm.html', cta: 'View demo' },
  { thumb: 'lyrics', n: 'PROJECT 02', t: 'Fill the Lyrics: a YouTube lyrics game', d: 'A game that plays a song from YouTube and blanks out words in its synced lyrics for the player to fill in by typing or by voice. Built through weekly build-test-fix cycles: she tuned difficulty (one blank per two lines up to 3–4 per line), cut repeated words, and added scoring and language filters.', tags: ['YouTube', 'Lyrics sync', 'Voice input', 'Game design', 'Vercel'], href: 'https://lyrics-game-two.vercel.app/' },
  { thumb: 'ledger', n: 'PROJECT 03', t: 'Buddi: personal and shared money, in one ledger', d: 'A phone-first app for tracking personal spending and money shared with friends, who stay names in the ledger and never need an account. She specced and launched it: one-tap phone sign-in, a split-bill flow that gets the accounting right (repayments never count as income or spending), and AI that drafts entries from voice, text or receipt photos but never saves without her review.', tags: ['PWA', 'Supabase', 'PostgreSQL + RLS', 'Gemini', 'Product spec'], href: 'https://amayouriol.github.io/buddi-finance/', cta: 'View app' }
];
const ORBIT = [{ label: 'Business', a: -125, r: 50 }, { label: 'Technology', a: -25, r: 34 }, { label: 'People', a: 60, r: 50 }, { label: 'Data', a: 155, r: 34 }];

const NAV_ICON = {
  story: '<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-24 12 12)"/>',
  projects: '<circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M18.7 5.3l-2.8 2.8M8.1 15.9l-2.8 2.8"/>',
  experience: '<path d="M4 6h16M4 12h16M4 18h16"/><path d="M7 4v4M15 10v4M10 16v4"/>',
  portfolio: '<path d="M12 3 20 7.5v9L12 21 4 16.5v-9Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  contact: '<path d="M5 9a9 9 0 0 0 10 10ZM10 14l5-5"/><path d="M14 4a6 6 0 0 1 6 6M14 7.5a2.5 2.5 0 0 1 2.5 2.5"/>'
};
const navIcon = (id) => `<svg class="nico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${NAV_ICON[id]}</svg>`;
const droidIcon = `<img class="mvp" alt="" aria-hidden="true" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 104 120%27%3E%3Cdefs%3E%3CradialGradient id=%27d%27 cx=%27.34%27 cy=%27.3%27 r=%27.95%27%3E%3Cstop offset=%270%27 stop-color=%27%23f4f6f2%27/%3E%3Cstop offset=%27.3%27 stop-color=%27%23b4b8b3%27/%3E%3Cstop offset=%27.75%27 stop-color=%27%236f7570%27/%3E%3Cstop offset=%271%27 stop-color=%27%233b403e%27/%3E%3C/radialGradient%3E%3ClinearGradient id=%27b%27 x1=%270%27 x2=%271%27 y1=%270%27 y2=%270%27%3E%3Cstop offset=%270%27 stop-color=%27%235b6260%27/%3E%3Cstop offset=%27.3%27 stop-color=%27%23d6dad4%27/%3E%3Cstop offset=%27.55%27 stop-color=%27%23aeb2ad%27/%3E%3Cstop offset=%271%27 stop-color=%27%23474d4b%27/%3E%3C/linearGradient%3E%3ClinearGradient id=%27l%27 x1=%270%27 x2=%271%27 y1=%270%27 y2=%270%27%3E%3Cstop offset=%270%27 stop-color=%27%233a403d%27/%3E%3Cstop offset=%27.35%27 stop-color=%27%23848b86%27/%3E%3Cstop offset=%271%27 stop-color=%27%23262b29%27/%3E%3C/linearGradient%3E%3CradialGradient id=%27e%27 cx=%27.35%27 cy=%27.3%27 r=%27.75%27%3E%3Cstop offset=%270%27 stop-color=%27%23eafcff%27/%3E%3Cstop offset=%27.4%27 stop-color=%27%2365B9D0%27/%3E%3Cstop offset=%271%27 stop-color=%27%23175366%27/%3E%3C/radialGradient%3E%3CradialGradient id=%27g%27%3E%3Cstop offset=%270%27 stop-color=%27%23000%27 stop-opacity=%27.6%27/%3E%3Cstop offset=%271%27 stop-color=%27%23000%27 stop-opacity=%270%27/%3E%3C/radialGradient%3E%3C/defs%3E%3Cellipse cx=%2752%27 cy=%27113%27 rx=%2748%27 ry=%277%27 fill=%27url%28%23g%29%27/%3E%3Cpath d=%27M52 15V4%27 stroke=%27%238a8f8b%27 stroke-width=%273.5%27 stroke-linecap=%27round%27/%3E%3Ccircle cx=%2752%27 cy=%275%27 r=%273%27 fill=%27url%28%23e%29%27/%3E%3Crect x=%2722%27 y=%2752%27 width=%2760%27 height=%2746%27 rx=%276%27 fill=%27url%28%23b%29%27/%3E%3Cellipse cx=%2752%27 cy=%2798%27 rx=%2730%27 ry=%276%27 fill=%27url%28%23b%29%27/%3E%3Crect x=%2740%27 y=%2799%27 width=%2724%27 height=%2710%27 rx=%273%27 fill=%27url%28%23l%29%27/%3E%3Cpath d=%27M22 52C22 24 34 13 52 13S82 24 82 52Q67 59 52 59T22 52Z%27 fill=%27url%28%23d%29%27/%3E%3Cpath d=%27M22 52Q37 59 52 59T82 52%27 stroke=%27%23e6e9e4%27 stroke-width=%272%27 fill=%27none%27 opacity=%27.7%27/%3E%3Ccircle cx=%2752%27 cy=%2734%27 r=%2710.5%27 fill=%27%232c3230%27/%3E%3Ccircle cx=%2752%27 cy=%2734%27 r=%277.5%27 fill=%27url%28%23e%29%27/%3E%3Crect x=%2729%27 y=%2765%27 width=%2746%27 height=%277%27 rx=%273.5%27 fill=%27%232f6f80%27/%3E%3Crect x=%2730%27 y=%2766%27 width=%2744%27 height=%274%27 rx=%272%27 fill=%27%2365B9D0%27/%3E%3Crect x=%2733%27 y=%2778%27 width=%2715%27 height=%2713%27 rx=%272.5%27 fill=%27%238f948f%27 stroke=%27%23525856%27 stroke-width=%271.2%27/%3E%3Cpath d=%27M57 80H71M57 85H71M57 90H71%27 stroke=%27%23525856%27 stroke-width=%272%27 stroke-linecap=%27round%27/%3E%3Crect x=%276%27 y=%2752%27 width=%2715%27 height=%2754%27 rx=%276%27 fill=%27url%28%23l%29%27/%3E%3Crect x=%2783%27 y=%2752%27 width=%2715%27 height=%2754%27 rx=%276%27 fill=%27url%28%23l%29%27/%3E%3Crect x=%272%27 y=%27101%27 width=%2724%27 height=%2713%27 rx=%274%27 fill=%27url%28%23l%29%27/%3E%3Crect x=%2778%27 y=%27101%27 width=%2724%27 height=%2713%27 rx=%274%27 fill=%27url%28%23l%29%27/%3E%3Ccircle cx=%2714%27 cy=%2760%27 r=%279%27 fill=%27url%28%23d%29%27/%3E%3Ccircle cx=%2790%27 cy=%2760%27 r=%279%27 fill=%27url%28%23d%29%27/%3E%3Ccircle cx=%2714%27 cy=%2760%27 r=%273%27 fill=%27%232c3230%27/%3E%3Ccircle cx=%2790%27 cy=%2760%27 r=%273%27 fill=%27%232c3230%27/%3E%3C/svg%3E">`;

/* ================= visuals: icons, logo badges, project thumbnails ================= */
const ICONS = {
  x: '<path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
  email: '<path d="M3 6.5h18v11H3z M3.5 7l8.5 6.5L20.5 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>',
  linkedin: '<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
  github: '<path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.202-.01-.862-.016-1.69-3.338.726-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
  substack: '<path fill="currentColor" d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>'
};
const icon = (k, size = 16) => `<svg class="ico" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="${size}" height="${size}">${ICONS[k]}</svg>`;

/* Logo badges. Drop a real logo at assets/logos/<key>.png (or .svg) and it replaces the monogram automatically. */
const LOGOS = {
  bcp: { mono: 'BCP', bg: '#00337f', fg: '#ffffff' },
  bbva: { mono: 'BBVA', bg: '#001491', fg: '#ffffff' },
  ey: { mono: 'EY', bg: '#2e2e38', fg: '#E8C943' },
  haas: { mono: 'HAAS', bg: '#14284b', fg: '#FDB515' },
  esan: { mono: 'ESAN', bg: '#cf1111', fg: '#ffffff' },
  emstrasbourg: { mono: 'EM', bg: '#ffffff', fg: '#e53935', light: true }
};
function logoBadge(key, size = 40, round = true) {
  const l = LOGOS[key]; if (!l) return '';
  const fs = Math.round(size * (l.mono.length > 3 ? 0.22 : 0.28));
  return `<span class="logo" role="img" aria-label="${esc(l.mono)} logo" style="width:${size}px;height:${size}px;border-radius:${round ? '50%' : '6px'};background:${l.bg};color:${l.fg};font-size:${fs}px${l.light ? ';box-shadow:inset 0 0 0 1px rgba(22,25,24,.2)' : ''}"><b>${esc(l.mono)}</b><img src="assets/logos/${key}.png" alt="" loading="lazy" onerror="this.remove()"></span>`;
}

/* Holographic "screens" in the spirit of the ship computers and the hologram call: blue line-art
   projections with scanlines and small looping animations, so each thumbnail plays like a tiny video.
   Conceptual only (no real data or client screens). Motion classes (hd, hg, hgx, hf, hfill, hseq, hp,
   heq, hrow, hpop) live in styles.css and are disabled under prefers-reduced-motion. */
const HOLO_LABEL = { cashflow: 'Cash flow', agents: 'Agent feed', dash: 'Live dashboard', engine: 'Decision rules', crm: 'Mentee pipeline', lyrics: 'Fill the lyrics', ledger: 'Buddi app' };
function thumb(kind) {
  const C = '#65B9D0', B = '#bfeaf5', A = '#E8C943', D = 'rgba(101,185,208,.42)', W = 'rgba(101,185,208,.2)', GN = '#7FAF7B', RD = '#C7594F';
  const x = (o) => `${o.cls ? ` class="${o.cls}"` : ''}${o.d != null ? ` style="--d:${o.d}s"` : ''}${o.cls && o.cls.includes('hd') ? ' pathLength="1"' : ''}`;
  const R = (px, py, w, h, o = {}) => `<rect x="${px}" y="${py}" width="${w}" height="${h}" rx="${o.rx ?? 3}" fill="${o.fill || 'none'}" stroke="${o.stroke || C}" stroke-width="${o.sw || 1.3}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${x(o)}/>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke || D}" stroke-width="${o.sw || 1.2}" stroke-linecap="round"${x(o)}/>`;
  const P = (d, o = {}) => `<path d="${d}" fill="none" stroke="${o.stroke || C}" stroke-width="${o.sw || 1.4}" stroke-linecap="round" stroke-linejoin="round"${x(o)}/>`;
  const PL = (pts, o = {}) => `<polyline points="${pts}" fill="none" stroke="${o.stroke || C}" stroke-width="${o.sw || 1.4}" stroke-linecap="round" stroke-linejoin="round"${x(o)}/>`;
  const O = (cx, cy, r, o = {}) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || 'none'}" stroke="${o.stroke || C}" stroke-width="${o.sw || 1.3}"${x(o)}/>`;
  const T = (tx, ty, s, o = {}) => `<text x="${tx}" y="${ty}" font-size="${o.size || 8}" font-family="'DM Mono',monospace" letter-spacing="${o.ls ?? 1.2}" fill="${o.fill || D}" text-anchor="${o.anchor || 'start'}">${s}</text>`;
  const bar = (px, py, w, h, f = D, o = {}) => R(px, py, w, h, { fill: f, stroke: 'none', rx: h / 2, ...o });
  let g = '';
  if (kind === 'cashflow') {
    const ins = [40, 54, 46, 66, 58, 76, 70], outs = [26, 32, 38, 34, 44, 40, 46];
    g += L(24, 114, 296, 114);
    ins.forEach((v, i) => { const bx = 38 + i * 36; g += R(bx, 114 - v, 11, v, { fill: 'rgba(101,185,208,.22)', cls: 'hg', d: i * 0.12, rx: 1.5 }) + R(bx + 14, 114 - outs[i], 11, outs[i], { stroke: A, fill: 'rgba(232,201,67,.14)', cls: 'hg', d: i * 0.12 + 0.06, rx: 1.5 }); });
    g += PL(ins.map((v, i) => `${50 + i * 36},${114 - (v - outs[i]) * 1.5 - 22}`).join(' '), { stroke: B, sw: 2, cls: 'hd' });
  } else if (kind === 'agents') {
    [50, 84, 118].forEach((y, i) => { g += R(26, y - 13, 76, 26, { rx: 5 }) + O(42, y, 4.5, { fill: C, cls: 'hp', d: i * 0.5 }) + bar(54, y - 3, 34, 6) + P(`M102 ${y} C 138 ${y}, 140 84, 176 84`, { cls: 'hf', d: i * 0.3 }); });
    g += R(176, 54, 62, 60, { stroke: A, sw: 1.6, rx: 5 });
    [42, 34, 42, 24].forEach((w, i) => { g += bar(186, 66 + i * 10, w, 4, A, { cls: 'hfill', d: 0.6 + i * 0.5 }); });
    g += P('M238 84 H 266 M260 77 L268 84 L260 91', { stroke: A, sw: 1.8 }) + O(290, 84, 14, { stroke: B, sw: 1.5 }) + P('M283 84 l5 5 l9 -10', { stroke: B, sw: 2.4, cls: 'hpop' }) + T(207, 128, 'REPORT', { anchor: 'middle' });
  } else if (kind === 'dash') {
    [24, 118, 212].forEach((x0, i) => { g += R(x0, 34, 84, 34, { rx: 4 }) + bar(x0 + 10, 43, 28, 4) + bar(x0 + 10, 53, 60, 8, i === 1 ? A : B, { cls: 'hgx', d: i * 0.25 }); });
    g += R(24, 78, 272, 58, { rx: 4, stroke: D });
    [0, 1, 2].forEach((i) => { g += L(32, 92 + i * 14, 288, 92 + i * 14, { stroke: W, sw: 0.8 }); });
    g += PL('36,124 70,110 104,116 138,98 172,104 206,88 240,94 284,82', { stroke: A, sw: 2.2, cls: 'hd' }) + O(284, 82, 3.5, { fill: A, stroke: 'none', cls: 'hp' });
  } else if (kind === 'engine') {
    g += R(24, 64, 60, 28) + bar(34, 74, 34, 6) + L(84, 78, 116, 78) + P('M116 78 L144 52 L172 78 L144 104 Z', { stroke: A, sw: 1.7, cls: 'hp' }) + O(144, 78, 3.5, { fill: A, stroke: 'none' });
    g += P('M172 78 H 196 V 46 H 226', { cls: 'hf' }) + P('M172 78 H 226', { cls: 'hf', d: 0.2 }) + P('M172 78 H 196 V 110 H 226', { cls: 'hf', d: 0.4 });
    [34, 66, 98].forEach((y, i) => { g += R(226, y, 70, 24, { rx: 4, fill: 'rgba(101,185,208,.12)', cls: 'hseq', d: i * 1.3 }) + bar(238, y + 9, 36, 6, C); });
  } else if (kind === 'crm') {
    /* ~10s loop: click a mentee, an AI summary window opens, pick check (green, row leaves) or X (red, row leaves) */
    g += R(24, 30, 272, 106, { rx: 6, stroke: D }) + bar(36, 40, 60, 6) + O(266, 43, 3.5, { fill: GN, stroke: 'none', cls: 'xdg' }) + O(280, 43, 3.5, { fill: RD, stroke: 'none', cls: 'xdr' });
    g += `<rect class="xhl xhlA" x="28" y="72" width="264" height="20" rx="3" fill="rgba(101,185,208,.2)"/><rect class="xhl xhlB" x="28" y="92" width="264" height="20" rx="3" fill="rgba(101,185,208,.2)"/>`;
    [0, 1, 2, 3].forEach((i) => {
      const y = 62 + i * 20, cls = i === 1 ? 'xrA' : i === 2 ? 'xrB' : '';
      const tint = i === 1 ? `<rect class="xtA" x="28" y="${y - 10}" width="264" height="20" rx="3" fill="${GN}"/>` : i === 2 ? `<rect class="xtB" x="28" y="${y - 10}" width="264" height="20" rx="3" fill="${RD}"/>` : '';
      g += `<g${cls ? ` class="${cls}"` : ''}>${tint}${L(36, y - 10, 284, y - 10, { stroke: W, sw: 0.8 })}${O(46, y, 6, { stroke: [C, A, B, C][i] })}${bar(60, y - 3, 66 + (i % 2) * 22, 6)}${bar(188, y - 3, 34, 6, W)}${R(238, y - 7, 46, 14, { rx: 7, fill: 'rgba(101,185,208,.14)' })}</g>`;
    });
    g += `<g class="xwin">${R(132, 38, 164, 94, { rx: 6, fill: 'rgba(3,14,20,.97)', sw: 1.5 })}${T(144, 52, 'AI SUMMARY', { size: 7, fill: B })}${O(284, 48, 3, { fill: C, stroke: 'none', cls: 'hp' })}${bar(144, 60, 136, 5)}${bar(144, 70, 112, 5)}${bar(144, 80, 124, 5)}${bar(144, 90, 70, 5, A)}`
      + `${R(146, 106, 62, 18, { rx: 9, stroke: GN })}<rect class="xbY" x="146" y="106" width="62" height="18" rx="9" fill="${GN}"/>${P('M170 115 l4 4 l8 -9', { stroke: GN, sw: 2 })}`
      + `${R(222, 106, 62, 18, { rx: 9, stroke: RD })}<rect class="xbN" x="222" y="106" width="62" height="18" rx="9" fill="${RD}"/>${P('M246 111 l10 10 M256 111 l-10 10', { stroke: RD, sw: 2 })}</g>`;
    g += `<g class="xcur"><circle class="xrip" r="9" fill="none" stroke="${B}" stroke-width="1.5"/><path d="M0 0 L0 13 L3.6 9.8 L6.2 15.4 L8.4 14.4 L5.8 8.9 L10.4 8.9 Z" fill="#fff" stroke="#031014" stroke-width="1"/></g>`;
  } else if (kind === 'lyrics') {
    /* ~6s loop: blanks fill in one by one, then a star pops for the point */
    const star = Array.from({ length: 10 }, (_, k) => { const a = (-90 + 36 * k) * Math.PI / 180, r = k % 2 ? 5.2 : 12; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(' ');
    g += P('M40 60 V 90 M40 60 q 9 2 10 12', { stroke: B, sw: 1.8 }) + O(35, 92, 5.2, { stroke: B, sw: 1.8 });
    [[44, [44, 26, 36], 1], [66, [30, 50, 22], 2], [88, [56, 22, 38], 1], [110, [36, 42, 28], 0]].forEach(([y, ws, bi], i) => {
      let px = 76;
      ws.forEach((w, j) => { g += j === bi ? R(px, y - 5, w, 12, { stroke: A, dash: '3 2', rx: 2 }) + bar(px + 2, y - 3, w - 4, 8, A, { cls: `xl${i}` }) : bar(px, y - 2, w, 6); px += w + 8; });
    });
    [30, 18, 36, 22, 28].forEach((h, i) => { g += bar(246 + i * 10, 124 - h, 6, h, C, { rx: 1.5, cls: 'heq', d: i * 0.17 }); });
    g += `<g transform="translate(266 54)"><polygon class="xstar" points="${star}" fill="${A}" stroke="${B}" stroke-width="1"/>${[[-21, 0, -16, 0], [21, 0, 16, 0], [0, -20, 0, -15], [15, -15, 11, -11], [-15, -15, -11, -11]].map(([a, b, c, d]) => L(a, b, c, d, { stroke: A, sw: 1.6, cls: 'xspark' })).join('')}</g>`;
  } else if (kind === 'ledger') {
    /* Buddi: three phone screens from the concept (overview, shared bill split, voice capture) lighting up in turn */
    const ph = (x0, d, inner) => `<g class="xph" style="--d:${d}s">${R(x0, 30, 84, 110, { rx: 10, sw: 1.4 })}${bar(x0 + 30, 35, 24, 3, D)}${inner}</g>`;
    g += ph(26, 0, T(35, 52, 'buddi.', { size: 8, fill: B, ls: 0.5 }) + T(35, 63, 'TOTAL BALANCE', { size: 4.6, ls: 0.6 }) + T(35, 79, '$4,286', { size: 15, fill: B, ls: 0 })
      + PL('35,98 50,94 64,96 78,88 92,90 102,84', { stroke: A, sw: 1.8, cls: 'hd' }) + R(34, 104, 36, 20, { rx: 4 }) + bar(39, 109, 18, 3) + bar(39, 116, 10, 3, A) + R(74, 104, 28, 20, { rx: 4 }) + bar(79, 109, 14, 3) + bar(79, 116, 8, 3, GN) + O(48, 132, 2, { fill: C, stroke: 'none' }) + O(68, 132, 2, { fill: D, stroke: 'none' }) + O(88, 132, 2, { fill: D, stroke: 'none' }));
    g += ph(118, 2, T(127, 52, 'SHARED BILL', { size: 5.5, ls: 0.6 }) + T(127, 70, '$96.00', { size: 14, fill: B, ls: 0 })
      + [C, A, B, GN].map((c, i) => O(134 + i * 16, 86, 6, { stroke: c, cls: 'hp', d: i * 0.4 })).join('')
      + [0, 1, 2, 3].map((i) => bar(127, 102 + i * 8, 30, 3) + bar(168, 101 + i * 8, 26, 4, A, { cls: 'hgx', d: i * 0.3 })).join(''));
    g += ph(210, 4, O(252, 58, 12, { stroke: C }) + O(252, 58, 12, { stroke: C, cls: 'hp' }) + R(249, 50, 6, 11, { rx: 3, stroke: B }) + P('M245 58 q 0 8 7 8 q 7 0 7 -8 M252 66 V 70', { stroke: B })
      + R(224, 76, 56, 10, { rx: 5, stroke: GN }) + T(252, 83, 'DRAFT READY', { size: 4.8, anchor: 'middle', fill: GN, ls: 0.4 })
      + bar(219, 92, 66, 6, W) + bar(219, 102, 40, 6, W) + R(219, 116, 66, 16, { rx: 8, fill: 'rgba(101,185,208,.22)' }) + T(226, 126.5, 'CONFIRM', { size: 6, fill: B, ls: 0.8 }) + P('M270 124 l3.5 3.5 l7 -8', { stroke: GN, sw: 2, cls: 'hpop' }));
  }
  const art = `<svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${g}</svg>`;
  return `<div class="holo">${art}<span class="holo-tag"><i></i>${HOLO_LABEL[kind] || ''}</span><i class="hc tl"></i><i class="hc tr"></i><i class="hc bl"></i><i class="hc br"></i></div>`;
}

/* small fighter-style ships crossing at three depths (far = tiny, slow, dim; near = larger, faster, bright) */
const SHIP_DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="sh-wing" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#d3d8d4"/><stop offset=".45" stop-color="#848b88"/><stop offset="1" stop-color="#2f3534"/></linearGradient><linearGradient id="sh-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5351"/><stop offset="1" stop-color="#15191a"/></linearGradient><radialGradient id="sh-hull" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#f4f5ef"/><stop offset=".35" stop-color="#b4b8b3"/><stop offset=".75" stop-color="#646a66"/><stop offset="1" stop-color="#2b302e"/></radialGradient></defs></svg>';
const WING = 'url(#sh-wing)', DARK = 'url(#sh-dark)', HULL = 'url(#sh-hull)';
const SHIP_SVG = {
  // twin hexagonal panels around a ball cockpit
  tie: `<svg viewBox="0 0 60 48"><path d="M5 2 12 1 17 13V35L12 47 5 46 1 33V15Z" fill="${DARK}" stroke="${WING}" stroke-width="1.6"/><path d="M9 2V46M1 15 17 35M17 13 1 33M1 24H17" stroke="#8f9692" stroke-width=".7" fill="none"/><path d="M17 22H24V26H17ZM36 22H45V26H36Z" fill="${WING}"/><circle cx="30" cy="24" r="9" fill="${HULL}"/><path d="M27 19H33L36 22V26L33 29H27L24 26V22Z" fill="#0b1618" stroke="#c9cec8" stroke-width=".8"/><path d="M30 19V29M24 24H36M27 19 33 29M33 19 27 29" stroke="#8f9692" stroke-width=".6"/><path d="M48 1 55 2 59 15V33L55 46 48 47 43 35V13Z" fill="${DARK}" stroke="${WING}" stroke-width="1.6"/><path d="M51 2V46M43 13 59 33M59 15 43 35M43 24H59" stroke="#8f9692" stroke-width=".7" fill="none"/></svg>`,
  // four wings in an X, long nose, a cannon on every tip
  xw: `<svg viewBox="0 0 80 48"><path d="M26 22 8 5 16 4 40 21ZM26 26 8 43 16 44 40 27Z" fill="${WING}"/><path d="M30 22 19 10 27 10 44 22ZM30 26 19 38 27 38 44 26Z" fill="${DARK}"/><path d="M6 4.5H34M6 43.5H34M17 10H42M17 38H42" stroke="${WING}" stroke-width="1.3"/><path d="M6 4.5H34M6 43.5H34" stroke="#c9cec8" stroke-width=".7"/><path d="M13 8 16 10M13 40 16 38" stroke="#C7594F" stroke-width="2.4"/><path d="M20 19H46L78 23.4V24.6L46 29H20Z" fill="${WING}"/><path d="M22 24H76" stroke="#f4f5ef" stroke-width=".5" opacity=".7"/><path d="M44 20.5 53 21.6 55 24H42Z" fill="#0b2e3a" stroke="#9fd8ee" stroke-width=".6"/><path d="M62 22.6 68 23.2V24.8L62 25.4Z" fill="#C7594F"/><rect x="15" y="17.5" width="14" height="5" rx="2.5" fill="${HULL}"/><rect x="15" y="25.5" width="14" height="5" rx="2.5" fill="${HULL}"/><circle cx="14" cy="20" r="4" fill="#E39B36" opacity=".35"/><circle cx="14" cy="28" r="4" fill="#E39B36" opacity=".35"/><circle cx="15" cy="20" r="1.7" fill="#ffd9a0"/><circle cx="15" cy="28" r="1.7" fill="#ffd9a0"/></svg>`,
  // the long wedge-shaped cruiser, like a pyramid lying down
  sd: `<svg viewBox="0 0 240 90"><path d="M238 52 12 28 40 52Z" fill="${WING}"/><path d="M238 52 40 52 14 72Z" fill="${DARK}"/><path d="M12 28 40 52 14 72 4 62V36Z" fill="#3a4140"/><path d="M238 52 40 52" stroke="#e8ebe6" stroke-width=".7"/><path d="M28 34 190 49M46 44 160 50M40 58 150 54M30 63 96 58" stroke="#4d5552" stroke-width=".6"/><path d="M44 36 104 42 96 47 50 45Z" fill="#9aa19d"/><path d="M52 30 82 34 80 41 56 39Z" fill="${WING}"/><path d="M63 22H71L73 33 62 32Z" fill="#6f7673"/><path d="M50 16 86 19 84 24 52 23Z" fill="${WING}" stroke="#d3d8d4" stroke-width=".5"/><circle cx="56" cy="14" r="3.2" fill="${HULL}"/><circle cx="79" cy="16" r="3.2" fill="${HULL}"/><path d="M58 20.5h2M64 21h2M70 21.4h2M76 21.8h2M70 45h2M84 46h2M104 48h2M128 49h2M60 55h2M82 54h2" stroke="#ffe9a8" stroke-width="1"/><g fill="#65B9D0" opacity=".5"><circle cx="5" cy="42" r="7"/><circle cx="5" cy="56" r="7"/><circle cx="5" cy="49" r="5"/></g><g fill="#e9fbff"><circle cx="6" cy="42" r="3"/><circle cx="6" cy="56" r="3"/><circle cx="6" cy="49" r="2"/></g></svg>`
};
/* Every flight keeps to its own horizontal lane (y, in vh), so no two paths can ever cross. */
const FLIGHTS = [
  { kind: 'sd', y: 7, dir: 1, w: 160, lum: 1, dur: 170, at: 0.2, depth: 6, fleet: 1 },
  { kind: 'tie', y: 24, dir: -1, w: 28, lum: 1.1, dur: 66, at: 0.1, depth: 12, fleet: 3 },
  { kind: 'sd', y: 36, dir: -1, w: 84, lum: 0.8, dur: 220, at: 0.7, depth: 4, fleet: 1 },
  { kind: 'xw', y: 48, dir: 1, w: 50, lum: 1.1, dur: 56, at: 0.4, depth: 16, fleet: 3 },
  { kind: 'tie', y: 61, dir: 1, w: 18, lum: 0.85, dur: 100, at: 0.8, depth: 6, fleet: 2 },
  { kind: 'xw', y: 61, dir: 1, w: 22, lum: 0.85, dur: 100, at: 0.3, depth: 6, fleet: 1 }
];
const FORMATION = { 1: [[0, 0]], 2: [[0, 0], [-1.5, 0.5]], 3: [[0, 0], [-1.35, -0.85], [-1.35, 0.85]] };
function shipsHTML() {
  const small = (innerWidth || 1280) < 700 ? 0.6 : 1;
  const layers = {};
  FLIGHTS.forEach((f) => {
    const w = f.w * small, from = f.dir > 0 ? -45 : 145, to = f.dir > 0 ? 145 : -45;
    const flip = f.dir < 0 && f.kind !== 'tie' ? 'scaleX(-1)' : 'none';
    const ships = FORMATION[f.fleet].map(([x, y], i) => `<div style="position:absolute;left:${(x * w).toFixed(1)}px;top:${(y * w * 0.7).toFixed(1)}px;width:${w}px;transform:translate(-50%,-50%)"><div class="shipbody" style="filter:brightness(${f.lum}) contrast(1.15) drop-shadow(0 -1px 0 rgba(215,238,250,.75)) drop-shadow(0 2px 1px rgba(0,0,0,.9));animation-duration:${f.kind === 'sd' ? 9 : 3}s;animation-delay:${-i * 1.1}s">${SHIP_SVG[f.kind]}</div></div>`).join('');
    (layers[f.depth] = layers[f.depth] || []).push(`<div class="flight" style="--x0:${from}vw;--y0:${f.y}vh;--x1:${to}vw;--y1:${f.y}vh;--s0:1;--s1:1;animation-duration:${f.dur}s;animation-delay:${-f.at * f.dur}s"><div style="transform:${flip}">${ships}</div></div>`);
  });
  const groups = Object.entries(layers).map(([d, items]) => `<div class="plx" data-depth="${d}" style="position:absolute;inset:0;transition:transform .7s cubic-bezier(.2,.7,.2,1)">${items.join('')}</div>`).join('');
  return `<div data-ships aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden">${SHIP_DEFS}${groups}</div>`;
}

/* ================= state ================= */
const S = { view: 'home', descended: false, holo: false, dockOpen: true, overDock: false, hot: -1, active: -1, warping: false, away: false };
let autoTimer = null, holoTimer = null, introKey = null, droidTimer = null;
const main = $('#main'), dock = $('#dock'), dockSpacer = $('#dockSpacer'), warp = $('#warp');

/* ================= section shells ================= */
const GRID_BG = 'background-image:linear-gradient(rgba(231,232,228,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(231,232,228,.035) 1px,transparent 1px);background-size:56px 56px';
const H2 = 'margin:0 0 22px;font-family:\'Space Grotesk\',sans-serif;font-weight:600;font-size:clamp(36px,6vw,68px);line-height:.98;letter-spacing:-.04em';

function skyStars() {
  const r = rnd(41), tints = ['#fff', '#fff', '#a0d7f0', '#ffd696'];
  const dots = Array.from({ length: 130 }, (_, i) => `<circle cx="${(r() * 100).toFixed(2)}%" cy="${(r() * 66).toFixed(2)}%" r="${(0.5 + Math.pow(r(), 3) * 1.3).toFixed(2)}" fill="${tints[i % 4]}" opacity="${(0.35 + r() * 0.65).toFixed(2)}"${i % 4 === 1 ? ` class="tw" style="animation-delay:-${(r() * 4).toFixed(1)}s"` : ''}/>`);
  return `<svg class="ph-stars" width="100%" height="100%">${dots.join('')}</svg>`;
}
function planetHeader(planetBg, shadow, fade, label) {
  return `<div aria-hidden="true" class="ph-wrap">
<div class="ph-space">
${skyStars()}
<div class="planet" style="background:${planetBg};--halo:${shadow}"><i class="planet-tex"></i><i class="planet-shade"></i></div>
</div>
<div style="position:absolute;left:clamp(20px,4vw,56px);top:28px;font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.24em;color:#E8C943">ARRIVING — ${label}</div>
</div>`;
}

/* Her Story layout switch: 'tour' = hologram screens turned by scrolling, 'readme' = compact README panel. */
const STORY = { variant: 'tour', orbit: false };
function readmeHTML() {
  const col = (h, items) => `<div><h3>${h}</h3><ul>${items.map((t) => `<li><i></i><span>${t}</span></li>`).join('')}</ul></div>`;
  return `<div class="rd"><div class="rd-head"><span>PERSONAL README · ANDREA MAYO</span><span class="rd-live"><i></i>LIVE</span></div>
<div class="rd-grid">${col('Who she is', ['Peruvian. Asking “why?” since she was little.', 'Economics, then banking at EY, BBVA and BCP.', 'Now at Berkeley Haas, looking for 2027 internships in Product, Strategy &amp; Ops.'])}${col('What she cares about', ['Client obsession.', 'Seeing the direct impact of her work.', 'A culture that questions the status quo.'])}${col('How she works', ['Asks before assuming.', 'Adapts fast, keeps order.', 'Builds for the people who use it.', 'Moves from insight to action.'])}</div></div>`;
}

/* Her Story: four hologram screens projected on the planet. Scrolling turns the ring from one chapter to
   the next, with the whole text on the screen. Swiping sideways and the arrow keys do the same. */
function glyph(kind) {
  const dot = (x, y, r = 3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  const g = {
    ask: `<circle cx="32" cy="32" r="26" stroke-dasharray="3 5" class="hf"/><path d="M24 26q0-10 9-10t9 8q0 6-7 9-3 2-3 7"/>${dot(32, 48, 2.4)}`,
    adapt: `<path d="M6 46Q32-2 58 46" stroke-dasharray="4 4" class="hf"/><path d="M6 54h52"/>${[[6, 46], [19, 28], [32, 22], [45, 28], [58, 46]].map(([x, y]) => dot(x, y)).join('')}`,
    connect: `<path d="M12 48 32 12 52 48ZM32 12v22M12 48l20-14M52 48 32 34"/>${[[12, 48], [32, 12], [52, 48], [32, 34]].map(([x, y]) => dot(x, y, 4.2)).join('')}`,
    why: `<circle cx="32" cy="32" r="27" stroke-dasharray="2 6" class="hf"/><path d="m32 14 5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z"/>`
  };
  return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${g[kind]}</svg>`;
}

function tourHTML() {
  const n = String(CHAPTERS.length).padStart(2, '0');
  const screens = CHAPTERS.map((c, i) => `<article class="scr" aria-label="Chapter ${c.n}: ${esc(c.t)}" data-i="${i}">
<i class="hc tl"></i><i class="hc tr"></i><i class="hc bl"></i><i class="hc br"></i>
<div class="scr-head"><span>● CHAPTER ${c.n} / ${n}</span><span>MVP-8 TRANSMISSION</span></div>
<div class="scr-title"><div class="scr-art">${glyph(c.g)}</div>
<h3>${c.t}</h3></div>
<p>${c.p}</p>
<span class="scr-tag">${c.l}</span></article>`).join('');
  return `<div class="tour" id="tour">
<div class="tour-pin" tabindex="0" role="group" aria-label="Chapters. Scroll, swipe sideways or use the left and right arrow keys.">
<div class="tour-floor" aria-hidden="true"></div>
<div class="tour-ring">${screens}</div>
<div class="tour-beam" aria-hidden="true"></div><div class="tour-emit" aria-hidden="true"></div>
<div class="tour-hud"><span class="tour-dots">${CHAPTERS.map((c) => `<button type="button" aria-label="Chapter ${c.n}: ${esc(c.t)}"></button>`).join('')}</span><span class="tour-hint" aria-hidden="true">SCROLL TO TURN ⟷</span></div>
</div></div>`;
}

function wireTour() {
  const root = $('#tour'); if (!root) return;
  const stage = $('#story'), pin = $('.tour-pin', root), scr = $$('.scr', root), dots = $$('.tour-dots button', root), n = CHAPTERS.length;
  let shown = 0, goal = 0, raf = 0;
  const size = () => { const h = Math.min(370, pin.clientHeight - 112) + 'px'; scr.forEach((el) => { el.style.height = h; }); };
  const place = () => {
    const w = scr[0].offsetWidth, R = w * 1.25;
    scr.forEach((el, i) => {
      const d = i - shown, a = Math.abs(d);
      el.style.transform = `translate(-50%,-50%) translateZ(${-R}px) rotateY(${(d * 50).toFixed(2)}deg) translateZ(${R}px)`;
      el.style.opacity = Math.max(0, 1 - a * (a < 1 ? 0.55 : 0.6)).toFixed(3);
      el.style.zIndex = String(10 - Math.round(a));
      el.classList.toggle('front', a < 0.5);
      el.setAttribute('aria-hidden', String(i !== goal));
    });
    dots.forEach((el, i) => el.setAttribute('aria-current', String(i === goal)));
  };
  const tick = () => {
    if (!root.isConnected) return;
    shown += (goal - shown) * 0.12;
    if (Math.abs(goal - shown) < 0.002) shown = goal;
    place();
    raf = shown === goal ? 0 : requestAnimationFrame(tick);
  };
  // returns false at either end, so a short screen can still scroll the page there
  const go = (k) => {
    const next = Math.max(0, Math.min(n - 1, k));
    if (next === goal) return false;
    goal = next;
    if (reduced()) { shown = goal; place(); } else if (!raf) raf = requestAnimationFrame(tick);
    return true;
  };

  wireSteps(stage, (dir) => (dir > 0 ? goal < n - 1 : goal > 0), (dir) => go(goal + dir));
  dots.forEach((el, i) => el.addEventListener('click', () => go(i)));
  const onResize = () => { if (!root.isConnected) { removeEventListener('resize', onResize); return; } size(); place(); };
  addEventListener('resize', onResize);
  size(); place();
}

function storyHTML() {
  // everything on one screen: the planet behind, the introduction on one side, the turning hologram on the other
  if (STORY.variant === 'tour') return `<section id="story" class="story1" aria-label="Her Story">
${planetHeader('repeating-linear-gradient(172deg,rgba(176,98,40,.16) 0 12px,transparent 12px 54px),radial-gradient(ellipse 80% 30vh at 50% 0,#e6cfa6 0,#d9bd90 28%,#cdb48e 52%,#e3d6bf 80%,#F1F0EA 100%)', '0 -2px 12px rgba(230,150,80,.45),0 -18px 60px rgba(215,125,60,.18)', '#F1F0EA', 'ORIGIN')}
<div class="story1-grid"><div class="story1-text">
<h2 class="pg-h">Curious by nature. Organized by habit.</h2>
<p class="pg-p">Curious enough to question everything, organized enough to fix it. Andrea went from economics to banking, building the tools and systems teams actually use. Now she is bringing that to Product, Strategy &amp; Ops.</p>
</div>${tourHTML()}</div></section>`;
  const orbit = ORBIT.map((o, i) => {
    const rad = o.a * Math.PI / 180;
    const pos = st({ position: 'absolute', left: (50 + o.r * Math.cos(rad)) + '%', top: (50 + o.r * Math.sin(rad)) + '%', transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 6, flexDirection: 'column' });
    const dot = st({ width: 10, height: 10, borderRadius: '50%', background: i % 2 ? '#E39B36' : '#65B9D0', display: 'block' });
    return `<div style="${pos}"><i style="${dot}"></i><span style="font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;background:#F1F0EA;padding:2px 5px;white-space:nowrap">${o.label}</span></div>`;
  }).join('');
  const chapters = STORY.variant === 'readme' ? readmeHTML() : tourHTML();
  return `<section id="story" aria-label="Her Story" style="background:radial-gradient(ellipse 420px 240px at 10% 700px,rgba(227,155,54,.11),transparent 70%),radial-gradient(ellipse 520px 280px at 90% 1000px,rgba(201,120,58,.10),transparent 70%),radial-gradient(ellipse 360px 220px at 28% 1500px,rgba(227,155,54,.09),transparent 70%),radial-gradient(ellipse 480px 260px at 80% 1900px,rgba(201,120,58,.08),transparent 70%),repeating-linear-gradient(165deg,transparent 0 260px,rgba(201,120,58,.08) 260px 261px,transparent 261px 400px),repeating-linear-gradient(112deg,transparent 0 420px,rgba(201,120,58,.06) 420px 421px,transparent 421px 640px);color:#161918;padding:0 24px clamp(40px,6vw,80px)">
${planetHeader('repeating-linear-gradient(172deg,rgba(176,98,40,.16) 0 12px,transparent 12px 54px),radial-gradient(ellipse 80% 30vh at 50% 0,#e6cfa6 0,#d9bd90 28%,#cdb48e 52%,#e3d6bf 80%,#F1F0EA 100%)', '0 -2px 12px rgba(230,150,80,.45),0 -18px 60px rgba(215,125,60,.18)', '#F1F0EA', 'ORIGIN')}
<div style="max-width:1120px;margin:0 auto;padding-top:clamp(36px,5vw,64px)">
<div style="display:grid;grid-template-columns:${STORY.orbit ? 'repeat(auto-fit,minmax(min(100%,340px),1fr))' : '1fr'};gap:56px;align-items:center">
<div>
<h2 style="${H2.replace('margin:0 0 22px', 'margin:0 0 24px')};max-width:900px">Curious by nature. Organized by habit.</h2>
<p style="margin:0;font-size:clamp(17px,2vw,21px);line-height:1.6;color:#2f3432;max-width:620px">Curious enough to question everything, organized enough to fix it. Andrea went from economics to banking, building the tools and systems teams actually use. Now she is bringing that to Product, Strategy &amp; Ops.</p>
</div>
${STORY.orbit ? `<div>
<div role="img" aria-label="Orbital diagram: Andrea at the center, orbited by Business, Technology, People and Data" style="position:relative;width:100%;max-width:420px;aspect-ratio:1/1;margin:0 auto">
<div style="position:absolute;inset:0;border-radius:50%;border:1px dashed #8d918d;animation:spin 160s linear infinite"></div>
<div style="position:absolute;inset:16%;border-radius:50%;border:1px solid #b9bbb5"></div>
<div style="position:absolute;inset:32%;border-radius:50%;border:1px solid #b9bbb5"></div>
<div style="position:absolute;left:50%;top:50%;width:22%;aspect-ratio:1/1;transform:translate(-50%,-50%);border-radius:50%;background:#161918;color:#E8C943;display:grid;place-items:center;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(14px,2.4vw,20px)">AM</div>
${orbit}
</div>
<p style="margin:28px auto 0;max-width:420px;font-family:'Space Grotesk',sans-serif;font-size:clamp(18px,2.4vw,22px);line-height:1.35;letter-spacing:-.02em;font-weight:500">“The best part of a complex problem is the moment the pieces start to connect.”</p>
</div>` : ''}
</div>
<div style="margin-top:clamp(8px,2vw,24px)">${chapters}</div>
</div>
</section>`;
}

/* The one-screen pattern shared by How She Works, Experience and Portfolio: a fixed title inside the planet,
   a row of holograms under it, and one screen per hologram that the camera zooms into. */
function zoomSection({ id, label, cls = '', planet, halo, fade, arriving, title, sub, back, names, tiles, screens }) {
  const row = tiles.map((t, i) => `<button type="button" class="pk" aria-label="Zoom into ${esc(names[i])}">${t}</button>`).join('');
  const slides = screens.map((body, i) => `<article class="zs zs-proj" aria-label="${esc(names[i])}"><div class="zs-card">${body.replace('<!--back-->', `<button type="button" class="zs-back">← ${back}</button>`)}</div></article>`).join('');
  return `<section id="${id}" class="pf1 ${cls}" aria-label="${label}" style="${cls.includes('ice') ? '' : GRID_BG}">
${planetHeader(planet, halo, fade, arriving)}
<div class="pf-head"><h2 class="pg-h">${title}</h2>
<p class="pg-p">${sub}</p></div>
<div class="zoom">
<div class="zs zs-intro"><div class="zs-peek" style="--cols:${tiles.length}">${row}</div></div>
${slides}
</div>
<div class="tour-hud"><span class="tour-dots">${[back, ...names].map((t) => `<button type="button" aria-label="${esc(t)}"></button>`).join('')}</span><span class="tour-hint" aria-hidden="true">SCROLL TO ZOOM</span></div>
</section>`;
}
/* several pieces of one screen, shown one at a time so everything fits */
function tabbed(labels, panels, name) {
  return `<div class="tabbox"><div class="tabs" role="group" aria-label="${esc(name)}">${labels.map((t, i) => `<button type="button" data-tab="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
<div class="panels">${panels.map((p, i) => `<div class="panel${i === 0 ? ' on' : ''}" data-panel="${i}">${p}</div>`).join('')}</div></div>`;
}

function projectsHTML() {
  const names = PROJECTS.map((p) => p.title);
  const tiles = PROJECTS.map((p) => `${thumb(p.thumb)}<span>${p.title}&nbsp;→</span><em><b>${p.metrics[0].v}</b> ${p.metrics[0].t}</em>`);
  const screens = PROJECTS.map((p, i) => {
    const secs = [['Overview', p.summary], ...p.secs];
    return `<div class="zs-media zs-side">${thumb(p.thumb)}<div class="metrics">${p.metrics.map((m) => `<div><b>${m.v}</b><span>${m.t}</span></div>`).join('')}</div></div>
<div class="zs-text"><div class="zs-top"><span class="zs-n">CASE ${String(i + 1).padStart(2, '0')} · <i>● ANONYMIZED</i></span><!--back--></div><h3>${p.title}</h3>
${tabbed(secs.map((s) => s[0]), secs.map((s) => `<p>${esc(s[1])}</p>`), 'Case study steps')}
<div class="zs-foot">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
<p class="zs-note">No confidential data, client information or internal systems shown. Visuals are simplified and conceptual.</p></div>`;
  });
  return zoomSection({
    id: 'projects', label: 'How She Works', names, tiles, screens, back: 'All cases', arriving: 'THE FORGE',
    planet: 'repeating-linear-gradient(176deg,rgba(0,0,0,.28) 0 10px,transparent 10px 40px),radial-gradient(ellipse 80% 30vh at 50% 0,#454a47 0,#2a2e2c 25%,#161918 55%,#0c0e0d 80%,#080A0B 100%)',
    halo: '0 -2px 12px rgba(227,155,54,.5),0 -16px 60px rgba(227,155,54,.16)', fade: '#080A0B',
    title: 'How she approaches difficult problems.',
    sub: 'The outcomes matter. So does the path to get there: understanding the problem, aligning people, making trade-offs, and learning from what happens next.'
  });
}

/* Experience: a timeline that lights up as you scroll, with skills in their own column beside it. */
function experienceHTML() {
  const bullets = (items) => `<ul class="pts">${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  const item = (badge, body) => `<div class="tl-item"><span class="tl-node">${badge}</span><div class="xp-card">${body}</div></div>`;
  const part = (k, t, rows) => `<section class="tl-part" id="xp-${k}" aria-labelledby="xp-${k}-h"><h3 class="xp-h" id="xp-${k}-h">${t}</h3>${rows}</section>`;
  const beside = (badge, body) => `<div class="side-item"><span class="dot">${badge}</span><div class="xp-card">${body}</div></div>`;
  const work = JOBS.map((j) => item(logoBadge(j.logo, 44), `<span class="when">${j.org}</span><h4>${j.role}</h4>${bullets(j.items)}`)).join('');
  const vol = VOLUNTEER.map((v) => beside(`<img class="dot-img" src="${v.logo}" alt="${esc(v.org)}" loading="lazy">`, `<span class="when">${v.org} · ${v.when}</span><h4>${v.role}</h4><p>${v.text}</p>`)).join('');
  const edu = EDU.map((e) => beside(logoBadge(e.logo, 56, false), `<span class="when">${e.b}</span><h4>${e.school}</h4><p>${e.a}</p>`)).join('');
  const caps = CAPS.map((c, i) => `<li class="chip" style="--i:${i}">${c}</li>`).join('');
  return `<section id="experience" class="xp ice" aria-label="Experience">
${planetHeader('repeating-linear-gradient(174deg,rgba(100,135,160,.2) 0 12px,transparent 12px 50px),radial-gradient(ellipse 80% 30vh at 50% 0,#dfeaef 0,#c2d5df 30%,#bcd0da 55%,#d6e3ea 80%,#DFEAF0 100%)', '0 -2px 12px rgba(195,228,242,.6),0 -18px 60px rgba(150,200,225,.22)', '#DFEAF0', 'THE ARCHIVE')}
<div class="pf-head"><h2 class="pg-h">Product results, earned inside a bank.</h2>
<p class="pg-p">Andrea doesn’t just analyze problems. She finds the real one, ships the fix with engineers, proves it worked, and gets people to use it. Six years of that across BCP, BBVA and EY, with the numbers to back it.</p>
<nav class="xp-nav" aria-label="Experience sections">${[['work', 'Work'], ['skills', 'Skills'], ['volunteering', 'Volunteering'], ['education', 'Education']].map(([k, t]) => `<button type="button" data-jump="xp-${k}">${t}</button>`).join('')}</nav></div>
<div class="xp-body">
<div class="tl"><i class="tl-line" aria-hidden="true"><i class="tl-fill"></i></i>${part('work', 'Work', work)}</div>
<div class="xp-side"><section id="xp-skills" aria-labelledby="xp-skills-h"><h3 class="xp-h" id="xp-skills-h">Skills</h3>
<div id="skills" class="hp-unit"><div class="hp-field"><div class="hp-cone" aria-hidden="true"></div><div class="hp-globe" aria-hidden="true"><i></i><i></i><i></i><i></i></div><ul class="chips">${caps}</ul></div><div class="hp-base" aria-hidden="true"><i></i></div></div></section>
${part('volunteering', 'Volunteering', vol)}${part('education', 'Education', edu)}</div>
</div>
</section>`;
}
/* the line fills as you read; each stop lights up once the line reaches it */
function wireTimeline() {
  const page = $('#experience'); if (!page) return;
  const rail = $('.tl-line', page), fill = $('.tl-fill', page), stops = $$('.tl-item', page);
  const draw = () => {
    if (!page.isConnected) { removeEventListener('scroll', draw); removeEventListener('resize', draw); return; }
    const r = rail.getBoundingClientRect(), end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const reach = end ? r.height : Math.max(0, Math.min(r.height, innerHeight * 0.7 - r.top));
    fill.style.height = reach + 'px';
    stops.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < innerHeight - 60) el.classList.add('seen');
      el.classList.toggle('lit', top + 22 - r.top <= reach);
    });
  };
  page.classList.add('live');
  addEventListener('scroll', draw, { passive: true });
  addEventListener('resize', draw);
  draw();
}

/* One-screen sections: one wheel, trackpad, swipe or arrow-key gesture moves one step.
   go(dir) returns false at either end, so a short window can still scroll the page there. */
function wireSteps(stage, can, go) {
  let sum = 0, last = 0, locked = 0;
  stage.addEventListener('wheel', (e) => {
    if (e.ctrlKey) return;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const now = performance.now(), fresh = now - last > 180; last = now;   // ignore a trackpad's momentum tail
    const ok = can(Math.sign(d));
    if (ok === 'page') return;
    if (ok || !fresh) e.preventDefault();
    if (now < locked) return;
    if (fresh) sum = 0;
    sum += d * (e.deltaMode === 1 ? 30 : 1);
    if (Math.abs(sum) < 30) return;
    if (go(Math.sign(sum))) locked = now + 750;
    sum = 0;
  }, { passive: false });
  let sx = null, sy = 0;
  stage.addEventListener('pointerdown', (e) => { if (!e.button && !e.target.closest('button,a')) { sx = e.clientX; sy = e.clientY; } });
  stage.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy, d = Math.abs(dx) > Math.abs(dy) ? dx : dy; sx = null;
    if (Math.abs(d) > 40) go(-Math.sign(d));
  });
  stage.addEventListener('pointercancel', () => { sx = null; });
  const keys = (e) => {
    if (!stage.isConnected) { removeEventListener('keydown', keys); return; }
    if (dock.contains(e.target)) return;
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
    if (dir && go(dir)) e.preventDefault();
  };
  addEventListener('keydown', keys);
}

/* Portfolio: the title stays put. Below it, scrolling or swiping flies from the three holograms through
   each project and back to the three; clicking a hologram zooms straight into that project. */
function wireZoom(id) {
  const stage = $('#' + id); if (!stage) return;
  const zoom = $('.zoom', stage), slides = $$('.zs', stage), thumbs = $$('.pk', stage), dots = $$('.tour-dots button', stage), sky = $('.ph-space', stage), n = slides.length;
  let at = 0, prev = 0, dir = 1, e = 1, t0 = 0, raf = 0;      // at = slide on screen (0 = the three in a row)
  const paint = (el, scale, op, blur) => {
    el.style.transform = `scale(${scale.toFixed(3)})`;
    el.style.opacity = op.toFixed(3);
    el.style.filter = blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : 'none';
    el.style.visibility = op > 0 ? 'visible' : 'hidden';
  };
  // going forward the old screen flies past the camera and the new one grows out of the distance; backwards is the reverse
  const place = () => {
    const still = reduced(), far = 0.3, near = 2.6;
    slides.forEach((el, i) => {
      if (i === at) paint(el, still ? 1 : (dir > 0 ? far + (1 - far) * e : near - (near - 1) * e), Math.max(0, 1.35 * e - 0.35), still ? 0 : (1 - e) * 9);
      else if (i === prev && e < 1) paint(el, still ? 1 : 1 + ((dir > 0 ? near : far) - 1) * e, Math.max(0, 1 - 1.35 * e), still ? 0 : e * 9);
      else paint(el, 1, 0, 0);
      el.inert = i !== at;
    });
    const depth = (at ? 1 : 0) * e + (prev ? 1 : 0) * (1 - e);
    sky.style.transform = still ? '' : `scale(${(1 + 0.12 * depth).toFixed(3)})`;
    dots.forEach((el, i) => el.setAttribute('aria-current', String(i === at)));
  };
  const tick = (now) => {
    if (!stage.isConnected) return;
    const p = Math.min(1, Math.max(0, (now - t0) / 850));
    e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(2 - 2 * p, 3) / 2;
    place();
    raf = p < 1 ? requestAnimationFrame(tick) : 0;
  };
  const show = (k, way) => {
    if (k === at) return false;
    // fly into (or out of) the matching hologram
    const thumb = thumbs[(k || at) - 1];
    if (thumb && (at === 0 || k === 0)) {
      const z = zoom.getBoundingClientRect(), col = thumb.offsetLeft + thumb.offsetWidth / 2;
      slides[0].style.transformOrigin = `${col + parseFloat(getComputedStyle(zoom).paddingLeft)}px ${Math.min(thumb.offsetHeight / 2, z.height / 2)}px`;
    }
    prev = at; at = k; dir = way; t0 = performance.now(); e = reduced() ? 1 : 0;
    place();
    if (!reduced() && !raf) raf = requestAnimationFrame(tick);
    return true;
  };
  // on a window too short to hold a project, the page scrolls first and zooms once it reaches the end
  const room = (d) => (d > 0 ? scrollY + innerHeight < document.documentElement.scrollHeight - 2 : scrollY > 2);
  const step = (d) => !room(d) && show((at + d + n) % n, d);
  wireSteps(stage, (d) => (room(d) ? 'page' : true), step);
  thumbs.forEach((b, i) => b.addEventListener('click', () => { show(i + 1, 1); $('.zs-back', slides[i + 1]).focus({ preventScroll: true }); }));
  const close = () => { const was = at; if (show(0, -1)) thumbs[was - 1].focus({ preventScroll: true }); };
  $$('.zs-back', stage).forEach((b) => b.addEventListener('click', close));
  dots.forEach((el, i) => el.addEventListener('click', () => show(i, i > at ? 1 : -1)));
  const keys = (ev) => {
    if (!stage.isConnected) { removeEventListener('keydown', keys); return; }
    if (ev.key === 'Escape' && at && !dock.contains(ev.target)) close();
  };
  addEventListener('keydown', keys);
  const touch = () => {
    if (!stage.isConnected) { removeEventListener('resize', touch); return; }
    stage.style.touchAction = document.documentElement.scrollHeight > innerHeight + 2 ? 'pan-y' : 'none';
  };
  addEventListener('resize', touch);
  place(); touch();
}

function portfolioHTML() {
  const names = ['Women in Finance', 'Fill the Lyrics', 'Buddi'];
  const tiles = SLOTS.map((p, i) => `${thumb(p.thumb)}<span>${names[i]} →</span>`);
  const screens = SLOTS.map((p) => `<div class="zs-media">${thumb(p.thumb)}</div><div class="zs-text">
<div class="zs-top"><span class="zs-n">${p.n}</span><!--back--></div><h3>${p.t}</h3>
${Array.isArray(p.d) ? `<dl>${p.d.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : `<p>${p.d}</p>`}
<div class="zs-foot"><a class="hbtn" href="${p.href}" target="_blank" rel="noopener">${p.cta || 'Play it'} ↗</a>${p.tags.map((t) => `<span>${t}</span>`).join('')}</div></div>`);
  return zoomSection({
    id: 'portfolio', label: 'Portfolio', names, tiles, screens, back: 'All projects', arriving: 'THE WORKBENCH',
    planet: 'repeating-linear-gradient(170deg,rgba(101,185,208,.14) 0 10px,transparent 10px 44px),radial-gradient(ellipse 80% 30vh at 50% 0,#33808a 0,#1f5663 25%,#133a46 50%,#0c242d 76%,#080A0B 100%)',
    halo: '0 -2px 12px rgba(101,185,208,.6),0 -18px 60px rgba(101,185,208,.2)', fade: '#080A0B',
    title: 'Personal projects &amp; experiments.',
    sub: 'A home for prototypes, apps, games, and experiments built while learning about product development, AI, and technology.'
  });
}

function contactHTML() {
  const links = [
    { label: 'EMAIL', ic: 'email', value: CONFIG.email, href: CONFIG.email && 'mailto:' + CONFIG.email },
    { label: 'LINKEDIN', ic: 'linkedin', value: 'LinkedIn', href: CONFIG.linkedin },
    { label: 'GITHUB', ic: 'github', value: 'GitHub', href: CONFIG.github },
    { label: 'SUBSTACK', ic: 'substack', value: 'Substack', href: CONFIG.substack },
    { label: 'X (TWITTER)', ic: 'x', value: '@amayo286', href: CONFIG.x }
  ].filter((l) => l.href).map((l) => `<a class="clink" href="${esc(l.href)}"${l.label === 'EMAIL' ? '' : ' target="_blank" rel="noopener"'}><span style="display:inline-flex;align-items:center;gap:12px;font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.16em;color:#E39B36">${icon(l.ic, 20)}${l.label}</span><span style="font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:clamp(20px,3.4vw,32px);letter-spacing:-.025em">${esc(l.value)} ↗</span></a>`).join('');
  return `<section id="contact" aria-label="Contact" style="position:relative;overflow:hidden;display:flex;align-items:center;min-height:calc(100dvh - 46px);box-sizing:border-box;padding:72px 24px">
<div aria-hidden="true" style="position:absolute;left:50%;top:50%;width:min(90vw,820px);aspect-ratio:1/1;margin:calc(min(90vw,820px) / -2) 0 0 calc(min(90vw,820px) / -2);border-radius:50%;border:1px solid rgba(231,232,228,.1);animation:spin 70s linear infinite"><i style="position:absolute;left:50%;top:-5px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#E39B36;box-shadow:0 0 14px #E39B36"></i></div>
<div style="position:relative;width:100%;max-width:760px;margin:0 auto;text-align:center">
<h2 style="${H2.replace('clamp(36px,6vw,68px)', 'clamp(36px,6.4vw,72px)')}">Every good journey starts with a conversation.</h2>
<p style="margin:0 auto 48px;font-size:clamp(16px,2vw,19px);line-height:1.65;color:#b8bbb6;max-width:520px">Andrea is always glad to meet curious people working on meaningful problems. Reach out any time.</p>
<div style="display:flex;flex-direction:column;border-top:1px solid rgba(231,232,228,.18);text-align:left">${links}</div>
</div>
</section>`;
}

/* ================= home ================= */
function homeHTML() {
  const L = bits(5), R = bits(9);
  const left = L.map((b, i) => `<div style="${b.box}">${i === 1 ? '<button type="button" id="replay" class="replay" aria-label="Replay intro animation" title="Replay intro">↻</button>' : `<i style="${b.inner}"></i>`}</div>`).join('');
  const right = R.map((b) => `<div style="${b.box}"><i style="${b.inner}"></i></div>`).join('');
  const keys = DEST.map((d, i) => `<button type="button" class="key" data-i="${i}" style="--k:${i}" aria-label="${esc(d.t + ' — ' + d.s)}">
<span style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span style="font-family:'DM Mono',monospace;font-size:13px;color:#E39B36;letter-spacing:.1em">${d.n}</span><span class="led"></span></span>
<span class="kscope" aria-hidden="true">${navIcon(d.id)}</span>
<span style="display:block;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:18px;letter-spacing:-.02em;margin-bottom:6px">${d.t}</span>
<span style="display:block;font-size:12px;line-height:1.35;color:#aeb2ad">${d.s}</span></button>`).join('');
  const ring = [0, 0.8, 1.6].map((d) => `<i style="position:absolute;inset:0;border-radius:50%;border:2px solid #65B9D0;animation:ping 2.4s ease-out ${d}s infinite"></i>`).join('');
  return `<div id="homeWrap" style="position:relative;height:100vh;overflow:hidden">
${shipsHTML()}
<div id="beam" aria-hidden="true"></div>
<section id="home" aria-label="Home" style="position:relative;overflow:hidden;background:transparent;touch-action:none">
<div id="crawl" data-crawlwrap="" style="position:absolute;inset:0;perspective:360px;perspective-origin:50% 0%;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 22%);mask-image:linear-gradient(to bottom,transparent 0,#000 22%)">
<div id="crawlText" style="position:absolute;top:100%;left:0;right:0;margin:0 auto;width:min(1000px,92vw);transform-origin:50% 0;animation:crawl 32s linear .5s both;animation-play-state:paused;text-align:center;color:#E8C943;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(26px,4.6vw,60px);line-height:1.45;letter-spacing:-.005em;padding-bottom:40px">
<p style="margin:0 0 1.4em;font-size:.85em;letter-spacing:.04em;text-transform:uppercase">A long time ago, in a career not so far away...</p>
<h1 style="margin:0 0 .3em;font-size:2.6em;line-height:1;letter-spacing:-.03em;text-transform:uppercase;font-weight:700">Andrea Mayo</h1>
<p style="margin:0 0 1.6em;font-size:.6em;letter-spacing:.22em;text-transform:uppercase">Episode I · The Intersection</p>
<p style="margin:0 0 1.2em;text-align:justify">Armed with a background in finance and endless curiosity, she has spent years exploring businesses, solving complex problems, and finding ways to make things work better.</p>
<p style="margin:0 0 1.2em;text-align:justify">Each mission sharpened a new skill. Banking taught her to find the real problem and let the numbers tell the truth. Boardrooms taught her to make the complex simple. Leading teams taught her to unite people who rarely agree, and building taught her to finish what she starts, now faster than ever with AI.</p>
<p style="margin:0 0 1.4em;text-align:justify">Now, she is in the Berkeley Haas system, targeting Product and Strategy roles, where business meets technology and the things people love.</p>
<p style="margin:0;font-size:.85em;letter-spacing:.04em;text-transform:uppercase">The journey continues...</p>
</div></div>
<button type="button" id="skipIntro" class="skipintro" aria-label="Skip intro">Skip intro <span aria-hidden="true">›››</span></button>
<div id="hero"></div>
</section>
<section id="deck" aria-label="Navigation deck" style="position:relative;background:linear-gradient(transparent 0,transparent 74%,#0b0d0d 75%);overflow:hidden">
<div id="scene" style="position:absolute;left:50%;top:0;width:1200px;height:400px;transform-origin:50% 0">
<div aria-hidden="true" style="position:absolute;left:-100px;top:90px;width:1400px;height:600px;border-radius:700px 700px 0 0 / 210px 210px 0 0;border-top:3px solid #8a918d;background:repeating-linear-gradient(90deg,transparent 0 179px,rgba(0,0,0,.45) 179px 180px),linear-gradient(#3a403e,#1d2221 14%,#101312 50%,#0b0d0d);box-shadow:0 -10px 30px rgba(0,0,0,.7),inset 0 12px 20px rgba(255,255,255,.04)"></div>
<div style="position:absolute;left:6px;top:212px;width:140px;height:190px;overflow:hidden;z-index:3;transform-origin:left center;transform:perspective(700px) rotateY(24deg);background:linear-gradient(#262b29,#0e1110);border:1px solid #4a504d;border-radius:90px 6px 6px 22px;box-shadow:inset 0 0 24px #000,0 10px 24px rgba(0,0,0,.6);padding:16px 10px 10px 16px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;flex-direction:column;align-items:center;gap:6px;background:#031013;border:2px solid #050606;border-radius:6px;box-shadow:0 0 0 1px #3a403e,inset 0 0 14px #000;padding:8px 6px"><div aria-hidden="true" style="position:relative;width:58px;height:58px;display:grid;place-items:center">${ring}<i style="position:relative;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a0,#E8C943 50%,#8a6a10);box-shadow:0 0 12px rgba(232,201,67,.8)"></i></div><div style="font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.08em;color:#65B9D0"><span style="color:#E8C943">● CALL</span><br>TRANSMISSION</div></div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px">${left}</div></div>
<div aria-hidden="true" style="position:absolute;right:6px;top:212px;width:140px;height:190px;overflow:hidden;z-index:3;transform-origin:right center;transform:perspective(700px) rotateY(-24deg);background:linear-gradient(#262b29,#0e1110);border:1px solid #4a504d;border-radius:6px 90px 22px 6px;box-shadow:inset 0 0 24px #000,0 10px 24px rgba(0,0,0,.6);padding:16px 16px 10px 10px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;flex-direction:column;justify-content:center;gap:4px;background:#031013;border:2px solid #050606;border-radius:6px;box-shadow:0 0 0 1px #3a403e,inset 0 0 14px #000;padding:8px 8px;min-height:92px;font-family:'DM Mono',monospace"><div style="font-size:10px;letter-spacing:.14em;color:#666B68">DEST. CODE</div><div id="routeCode" style="font-size:24px;letter-spacing:.06em;color:#E8C943">RT-––</div><div id="routeStatus" style="font-size:11px;letter-spacing:.06em;color:#666B68">AWAITING INPUT</div></div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px">${right}</div></div>
<div role="group" aria-label="Navigation deck controls" style="position:absolute;left:150px;top:112px;width:900px;height:288px;background:#7a817d;border-radius:450px 450px 0 0 / 70px 70px 0 0;z-index:4;box-shadow:0 -8px 24px rgba(0,0,0,.6)">
<div style="position:absolute;inset:3px 3px 0 3px;border-radius:447px 447px 0 0 / 67px 67px 0 0;background:linear-gradient(#2a2f2d,#151918 30%,#0b0d0d);padding:38px 44px 0;display:flex;flex-direction:column;gap:12px">
<div style="display:flex;align-items:center;gap:14px;min-height:34px">
<div aria-hidden="true" style="display:flex;gap:8px;align-items:center"><span style="width:8px;height:8px;border-radius:50%;background:#65B9D0;box-shadow:0 0 8px #65B9D0"></span><span style="width:8px;height:8px;border-radius:50%;background:#7FAF7B;box-shadow:0 0 8px #7FAF7B"></span><span id="ledAmber" style="width:8px;height:8px;border-radius:50%;background:#2a2f2d"></span><span id="ledRed" style="width:8px;height:8px;border-radius:50%;background:#2a2f2d"></span></div>
<div aria-live="polite" role="status" style="flex:1;background:#050607;border:1px solid #3a403e;border-radius:3px;padding:6px 10px;font-family:'DM Mono',monospace;font-size:13px;line-height:1.4;color:#E7E8E4">${droidIcon}<span style="color:#65B9D0;letter-spacing:.1em;margin-right:8px">MVP-8</span><span id="droidText" aria-hidden="true"></span><span id="droidCaret" class="caret" aria-hidden="true">▌</span><span id="droidSr" class="sr">Where to, pilot? I recommend the projects.</span></div>
</div>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">${keys}</div>
<div aria-hidden="true" style="height:7px;background:repeating-linear-gradient(90deg,#050606 0 4px,#252a28 4px 7px)"></div>
</div></div>
</div>
</section>
</div>`;
}

function heroHTML() {
  const link = (href, label, ic) => href ? `<a class="hbtn" href="${esc(href)}"${label === 'Email' ? '' : ' target="_blank" rel="noopener"'}>${icon(ic)}${label}</a>` : '';
  const photo = `<img class="photo" src="${esc(CONFIG.photo)}" alt="Portrait of Andrea Mayo" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',textContent:'Add ${esc(CONFIG.photo)}'}))">`;
  const corners = ['top:-1px;left:-1px;border-width:2px 0 0 2px', 'top:-1px;right:-1px;border-width:2px 2px 0 0', 'bottom:-1px;left:-1px;border-width:0 0 2px 2px', 'bottom:-1px;right:-1px;border-width:0 2px 2px 0'].map((c) => `<i style="position:absolute;${c};width:12px;height:12px;border-color:#65B9D0;border-style:solid"></i>`).join('');
  return `<div style="position:relative;width:min(1040px,100%)">
<div style="position:relative;padding:14px 26px 18px;border:1px solid rgba(101,185,208,.55);background:linear-gradient(rgba(9,28,36,.9),rgba(3,11,15,.86));box-shadow:0 0 40px rgba(101,185,208,.18),inset 0 0 40px rgba(101,185,208,.06);transform-origin:50% 100%;animation:holoIn 1.6s ease both">
<div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(101,185,208,.07) 0 1px,transparent 1px 3px)"></div>
${corners}
<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 40px">
<div style="flex:1 1 360px;max-width:620px;color:#E8C943;animation:glitch 2.8s steps(1) 1s both">
<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;margin-bottom:10px"><span style="font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.24em;opacity:.85">WHO SHE IS</span><span class="hbadge"><i></i>Looking for 2027 internships</span></div>
<h1 style="margin:0 0 12px;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(28px,3.8vw,52px);line-height:.92;letter-spacing:-.04em;text-transform:uppercase">Andrea Mayo</h1>
<p style="margin:0 0 8px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:clamp(13.5px,1.4vw,17px);line-height:1.45">Armed with a background in finance and endless curiosity, she has spent years exploring businesses, solving complex problems, and finding ways to make things work better.</p>
<p style="margin:0 0 10px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:clamp(13.5px,1.4vw,17px);line-height:1.45">Now, she is in the Berkeley Haas system, targeting Product and Strategy roles, where business meets technology and the things people love.</p>
<div style="font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.2em;margin-bottom:12px">THE JOURNEY CONTINUES...</div>
<div style="display:flex;flex-wrap:wrap;gap:12px">${link(CONFIG.email && 'mailto:' + CONFIG.email, 'Email', 'email')}${link(CONFIG.linkedin, 'LinkedIn', 'linkedin')}</div>
</div>
<div style="flex:0 0 auto;width:min(170px,36vw);aspect-ratio:3/4;padding:8px;border:1px solid rgba(101,185,208,.5);background:rgba(2,4,5,.4);animation:glitch 2.4s steps(1) 1.5s both">${photo}</div>
</div>
</div>
</div>`;
}

/* geometry that depends on viewport (ported from heroStyle/beamStyle/deckK) */
const deckK = () => Math.max(0.42, Math.min(innerWidth / 1200, innerHeight * 0.52 / 400, 1.3));
function layoutHome() {
  const home = $('#home'); if (!home) return;
  const W = innerWidth, H = innerHeight, k = Math.min(1, (H * 0.48 - 16) / 420), kd = deckK();
  home.style.height = '48%';
  const hero = $('#hero');
  hero.style.cssText = st({
    position: 'absolute', top: 0, left: '50%', marginLeft: -(50 / k) + '%', width: (100 / k) + '%', height: (100 / k) + '%', zIndex: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '12px 48px', padding: '16px 24px 8px', overflow: 'hidden', transformOrigin: '50% 0',
    transform: 'scale(' + (S.descended ? k : k * 0.55) + ')', opacity: S.descended ? 1 : 0, pointerEvents: S.descended ? 'auto' : 'none', transition: 'opacity 1.8s ease,transform 2.4s cubic-bezier(.16,.8,.3,1)'
  });
  const deck = $('#deck'); deck.style.height = 400 * kd + 'px';
  $('#scene').style.transform = 'translateX(-50%) scale(' + kd + ')';
  const beam = $('#beam');
  if (!S.holo) { beam.style.cssText = ''; return; }
  const hh = H * 0.48, kh = Math.min(1, (H * 0.48 - 16) / 420);
  const sx = (W - 1200 * kd) / 2 + 80 * kd, sy = hh + 245 * kd;
  const pw = Math.min(1040 * kh, W), pl = W / 2 - pw / 2, by = Math.min(hh - 6, (hh + 360 * kh) / 2) - 4;
  const x1 = pl + pw * 0.04, x2 = pl + pw * 0.36, d = Math.hypot(sx - x1, sy - by);
  const first = !beam.style.cssText;
  beam.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none;clip-path:polygon(' + sx + 'px ' + sy + 'px,' + x1 + 'px ' + by + 'px,' + x2 + 'px ' + by + 'px);background:radial-gradient(circle at ' + sx + 'px ' + sy + 'px,rgba(150,215,235,.85) 0,rgba(101,185,208,.35) ' + (d * 0.6) + 'px,rgba(101,185,208,.1) ' + d + 'px);' + (first ? 'animation:beamOn 1.4s ease both' : '');
}

function showHolo() {
  S.holo = true;
  $('#hero').innerHTML = heroHTML();
  layoutHome();
}
function descend() {
  if (S.descended || S.view !== 'home') return;
  S.descended = true;
  const fleet = $('[data-ships]'); if (fleet) fleet.classList.add('on');   // ships appear once the crawl is over
  const crawl = $('#crawl'); if (crawl) crawl.remove();
  const sk = $('#skipIntro'); if (sk) sk.remove();
  layoutHome();
  clearTimeout(holoTimer); holoTimer = setTimeout(showHolo, 1500);
}

function paintRoute() {
  const act = S.active >= 0 ? DEST[S.active] : S.hot >= 0 ? DEST[S.hot] : null;
  const code = $('#routeCode'); if (!code) return;
  code.textContent = act ? act.code : 'RT-––';
  const status = $('#routeStatus');
  status.textContent = S.active >= 0 ? 'ROUTE LOCKED' : S.hot >= 0 ? 'ROUTE READY' : 'AWAITING INPUT';
  status.style.color = S.active >= 0 ? '#E8C943' : S.hot >= 0 ? '#7FAF7B' : '#666B68';
  const led = (el, c, on) => { el.style.background = on ? c : '#2a2f2d'; el.style.boxShadow = on ? '0 0 8px ' + c : 'none'; };
  led($('#ledAmber'), '#E39B36', S.hot >= 0);
  led($('#ledRed'), '#C7594F', S.warping);
}
/* MVP-8 "types" its lines like a terminal, with a blinking caret waiting at the end */
function setDroid(t) {
  const el = $('#droidText'), sr = $('#droidSr'), caret = $('#droidCaret'); if (!el) return;
  clearTimeout(droidTimer);
  if (sr) sr.textContent = t;
  if (reduced()) { el.textContent = t; return; }
  let i = 0; el.textContent = '';
  const tick = () => {
    i++; el.textContent = t.slice(0, i);
    if (caret) caret.classList.toggle('typing', i < t.length);
    if (i < t.length) droidTimer = setTimeout(tick, 16 + Math.random() * 30);
  };
  droidTimer = setTimeout(tick, 60);
}

/* ================= intro controls: skip, scroll to advance, hold to speed up ================= */
function wireIntroControls() {
  const homeEl = $('#home'), text = $('#crawlText'), skip = $('#skipIntro');
  if (!homeEl || !text) return;
  const anim = () => (text.getAnimations ? text.getAnimations()[0] : null);
  const advance = (ms) => {                      // push the crawl forward by ms of its own timeline
    const a = anim(); if (!a || S.descended) return;
    a.currentTime = Math.max(0, (a.currentTime || 0) + ms);
  };
  skip.addEventListener('click', descend);

  // scroll / trackpad: each pixel scrolled skips ahead ~25ms (scrolling up rewinds slightly)
  homeEl.addEventListener('wheel', (e) => { advance(e.deltaY * 25); }, { passive: true });

  // press & hold (mouse or touch) = 5x speed; drag up/down also scrubs
  let holdTimer = null, fast = false, lastY = 0, moved = 0;
  const setRate = (r) => { const a = anim(); if (a) a.playbackRate = r; };
  const release = () => { clearTimeout(holdTimer); if (fast) { fast = false; setRate(1); homeEl.classList.remove('fast'); } };
  homeEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button,a')) return;
    lastY = e.clientY; moved = 0;
    holdTimer = setTimeout(() => { fast = true; setRate(5); homeEl.classList.add('fast'); }, 280);
  });
  homeEl.addEventListener('pointermove', (e) => {
    if (!(e.buttons & 1) && e.pointerType === 'mouse') return;
    const dy = lastY - e.clientY; lastY = e.clientY; moved += Math.abs(dy);
    if (moved > 10 && !fast) clearTimeout(holdTimer);
    if (e.pointerType !== 'mouse' || moved > 10) advance(dy * 25);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => homeEl.addEventListener(t, release));

  // keyboard: Esc skips, Arrow Down / Page Down advance
  removeEventListener('keydown', introKey);
  introKey = (e) => {
    if (S.view !== 'home' || S.descended) { removeEventListener('keydown', introKey); return; }
    if (e.key === 'Escape') descend();
    else if (e.key === 'ArrowDown' || e.key === 'PageDown') advance(1500);
  };
  addEventListener('keydown', introKey);
}

/* Size the crawl to this screen: measure how far the text must travel for the last line to leave the
   screen, end the animation exactly there, and pick a duration that keeps a steady reading speed. */
function fitCrawl(el) {
  const keep = el.style.animation; el.style.animation = 'none';
  const last = el.querySelector('p:last-child');
  let need = 140;
  for (let pct = 100; pct <= 260; pct += 0.5) { el.style.transform = 'rotateX(58deg) translateY(-' + pct + '%)'; if (last.getBoundingClientRect().bottom < 0) { need = pct; break; } }
  el.style.transform = ''; el.style.animation = keep;
  const lh = parseFloat(getComputedStyle(el).lineHeight) || 80;
  const secs = Math.min(38, Math.max(26, (need / 100 * el.offsetHeight / lh) / 1.24));   // ~1.24 lines per second
  el.style.setProperty('--crawl-end', '-' + (need + 0.3) + '%');
  el.style.animationDuration = secs + 's';
  return secs;
}
function startCrawl() {
  const el = $('#crawlText'); if (!el) return;
  const go = () => {
    if (S.descended || S.view !== 'home' || !document.body.contains(el)) return;
    const secs = fitCrawl(el);
    el.style.animationPlayState = 'running';
    autoTimer = setTimeout(descend, (secs + 2) * 1000);          // fallback if animationend never fires
  };
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(go); else go();
}

function enterHome({ instant }) {
  S.view = 'home';
  setSky('home');
  main.innerHTML = homeHTML();
  dock.hidden = true; dockSpacer.hidden = true;
  S.descended = instant; S.holo = instant; S.hot = -1; S.active = -1;
  clearTimeout(autoTimer); clearTimeout(holoTimer);
  if (instant) { const fl = $('[data-ships]'); if (fl) fl.classList.add('on'); const c = $('#crawl'); if (c) c.remove(); const k = $('#skipIntro'); if (k) k.remove(); $('#hero').innerHTML = heroHTML(); }
  else startCrawl();
  const crawlText = $('#crawlText'); if (crawlText) crawlText.addEventListener('animationend', descend);
  if (!instant) wireIntroControls();
  layoutHome(); paintRoute();
  clearTimeout(droidTimer);
  const hello = 'Where to, pilot? I recommend the projects.';
  if (instant) setDroid(hello); else droidTimer = setTimeout(() => setDroid(hello), 1700); // after the deck powers on
  $$('.key', main).forEach((b) => {
    const i = +b.dataset.i;
    const enter = () => { S.hot = i; setDroid(DEST[i].say); paintRoute(); };
    const leave = () => { S.hot = -1; paintRoute(); };
    b.addEventListener('click', () => travel(i));
    b.addEventListener('mouseenter', enter); b.addEventListener('focus', enter);
    b.addEventListener('mouseleave', leave); b.addEventListener('blur', leave);
  });
  $('#replay').addEventListener('click', () => enterHome({ instant: false }));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ================= sections + dock ================= */
const SECTION = { story: storyHTML, projects: projectsHTML, experience: experienceHTML, portfolio: portfolioHTML, contact: contactHTML };

function buildDock() {
  dock.innerHTML = `<nav class="docknav" aria-label="Navigation deck" style="width:100%;background:linear-gradient(#2c3230,#0f1211 40%,#050606);border-top:2px solid #8a918d;border-radius:50% 50% 0 0 / 30px 30px 0 0;padding:20px clamp(16px,4vw,56px) 10px;display:flex;flex-direction:column;gap:10px;box-shadow:0 -14px 34px rgba(0,0,0,.75)">
<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:stretch">
<button type="button" class="homebtn" data-i="-1" aria-label="Home — back to the start"><i aria-hidden="true" style="position:absolute;top:7px;width:6px;height:6px;border-radius:50%;background:#65B9D0;box-shadow:0 0 8px #65B9D0"></i><span style="margin-top:8px">HOME</span></button>
${DEST.map((d, i) => `<button type="button" class="dkey" data-i="${i}" aria-label="${esc(d.t + ' — ' + d.s)}"><span style="display:flex;justify-content:space-between;align-items:center;gap:8px">${navIcon(d.id)}<span style="margin-right:auto;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:15px;letter-spacing:-.01em">${d.t}</span><span class="led"></span></span></button>`).join('')}
</div>
<div class="lamps" aria-hidden="true">${'<i></i>'.repeat(24)}</div>
<div class="dockfoot" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 24px;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.06em;color:#8d928e;border-top:1px solid rgba(231,232,228,.12);padding-top:8px"><span>Andrea Mayo © 2026</span><span style="display:inline-flex;align-items:center">${droidIcon}Built with curiosity. Navigated by MVP-8.</span></div>
</nav>
<button type="button" class="minibar" aria-label="Open the navigation console" aria-expanded="false"><span class="where"></span><span class="up">▲ <b>Console</b></span><span class="perch" aria-hidden="true">${droidIcon}</span></button>`;
  $$('[data-i]', dock).forEach((b) => b.addEventListener('click', () => { travel(+b.dataset.i); foldDock(true); }));
  const mini = $('.minibar', dock);
  let away = 0;
  mini.addEventListener('click', () => { foldDock(false); const cur = $('.dkey.cur', dock); if (cur) cur.focus({ preventScroll: true }); });
  dock.addEventListener('pointerenter', (e) => { clearTimeout(away); if (e.pointerType === 'mouse') foldDock(false); });
  dock.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') away = setTimeout(() => foldDock(true), 500); });
  dock.addEventListener('keydown', (e) => { if (e.key === 'Escape') { foldDock(true); mini.focus({ preventScroll: true }); } });
  dock.addEventListener('focusout', (e) => { if (e.relatedTarget && !dock.contains(e.relatedTarget)) foldDock(true); });
  document.addEventListener('pointerdown', (e) => { if (!dock.contains(e.target)) foldDock(true); });
  addEventListener('scroll', () => { if (Math.abs(scrollY - openedAt) > 40) foldDock(true); }, { passive: true });
}
let openedAt = 0;
function foldDock(folded) {
  if (dock.classList.contains('min') === folded) return;
  openedAt = scrollY;
  dock.classList.toggle('min', folded);
  $('.minibar', dock).setAttribute('aria-expanded', String(!folded));
}

function paintDock() {
  $$('.dkey', dock).forEach((b) => {
    const cur = DEST[+b.dataset.i].id === S.view;
    b.classList.toggle('cur', cur);
    if (cur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  const here = DEST.find((d) => d.id === S.view);
  if (here) $('.minibar .where', dock).textContent = here.t;
  dock.classList.add('open', 'min');
  syncDockSpacer();
}

function syncDockSpacer() {
  if (!dock.hidden) dockSpacer.style.height = '46px';
}

function enterSection(id) {
  S.view = id;
  setSky(id);
  if (id === 'story') setTimeout(wireTour, 0);
  if (id === 'portfolio' || id === 'projects') setTimeout(() => wireZoom(id), 0);
  if (id === 'experience') setTimeout(wireTimeline, 0);
  clearTimeout(autoTimer); clearTimeout(holoTimer);
  main.innerHTML = SECTION[id]();
  dock.hidden = false; dockSpacer.hidden = false;
  S.dockOpen = true; S.overDock = false;
  paintDock();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* jump to a part of the page */
main.addEventListener('click', (e) => {
  const b = e.target.closest('[data-jump]'); if (!b) return;
  // scroll this window only: scrollIntoView would also drag along any page the site is embedded in
  const top = document.getElementById(b.dataset.jump).getBoundingClientRect().top + scrollY - 16;
  window.scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' });
});

/* tabs inside a screen */
main.addEventListener('click', (e) => {
  const b = e.target.closest('[data-tab]'); if (!b) return;
  const box = b.closest('.tabbox');
  $$('[data-tab]', box).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-panel]', box).forEach((x) => x.classList.toggle('on', x.dataset.panel === b.dataset.tab));
});

/* ================= star sky: one canvas behind every tab ================= */
const SKY = (() => {
  const cv = $('#sky'), ctx = cv.getContext('2d');
  let W = 0, H = 0, stars = [], light = false, mx = 0, my = 0, shoot = null, next = 4000;
  const sprite = (rgb) => {
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const g = c.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, 'rgba(' + rgb + ',1)'); r.addColorStop(0.18, 'rgba(' + rgb + ',.9)'); r.addColorStop(0.4, 'rgba(' + rgb + ',.18)'); r.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = r; g.fillRect(0, 0, 32, 32); return c;
  };
  const NIGHT = [sprite('255,255,255'), sprite('160,215,240'), sprite('255,214,150')];
  const DAY = [sprite('70,76,74'), sprite('46,120,140'), sprite('180,110,30')];
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = rnd(97), n = Math.round(Math.min(520, W * H / 2600));
    stars = Array.from({ length: n }, () => {
      const z = Math.pow(r(), 2.4), k = r();
      return { x: r() * W, y: r() * H, z, s: 1.6 + z * 9, c: k > 0.86 ? 2 : k > 0.66 ? 1 : 0, a: 0.35 + r() * 0.65, f: 0.4 + r() * 2, o: r() * 6.3, flare: z > 0.82 && r() > 0.4 };
    });
  };
  const wrap = (v, m) => ((v % m) + m) % m;
  const draw = (now) => {
    const t = reduced() ? 0 : now / 1000, set = light ? DAY : NIGHT, sc = reduced() ? 0 : scrollY;
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      const d = 0.15 + s.z, x = wrap(s.x - t * 3 * d - mx * 40 * d, W), y = wrap(s.y - sc * 0.12 * d - my * 26 * d, H);
      const a = s.a * (0.72 + 0.28 * Math.sin(t * s.f + s.o)) * (light ? 0.55 : 1);
      ctx.globalAlpha = a; ctx.drawImage(set[s.c], x - s.s / 2, y - s.s / 2, s.s, s.s);
      if (s.flare) { ctx.globalAlpha = a * 0.45; ctx.drawImage(set[s.c], x - s.s * 1.5, y - 0.6, s.s * 3, 1.2); ctx.drawImage(set[s.c], x - 0.6, y - s.s * 1.5, 1.2, s.s * 3); }
    }
    if (!light && !reduced()) {                       // now and then, a shooting star
      if (!shoot && now > next) shoot = { x: Math.random() * W * 0.8, y: Math.random() * H * 0.45, t: now };
      if (shoot) {
        const p = (now - shoot.t) / 900, hx = shoot.x + p * 320, hy = shoot.y + p * 130;
        const g = ctx.createLinearGradient(hx - 120, hy - 49, hx, hy);
        g.addColorStop(0, 'rgba(160,215,240,0)'); g.addColorStop(1, 'rgba(235,248,255,.9)');
        ctx.globalAlpha = Math.max(0, Math.sin(Math.PI * Math.min(1, p))); ctx.strokeStyle = g; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(hx - 120, hy - 49); ctx.lineTo(hx, hy); ctx.stroke();
        if (p >= 1) { shoot = null; next = now + 4000 + Math.random() * 7000; }
      }
    }
    ctx.globalAlpha = 1;
  };
  const loop = (now) => { draw(now); if (!reduced()) requestAnimationFrame(loop); };
  addEventListener('resize', () => { size(); if (reduced()) draw(0); });
  addEventListener('scroll', () => { if (reduced()) draw(0); }, { passive: true });
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } }, { passive: true });
  size(); requestAnimationFrame(loop);
  return { theme(isLight) { light = isLight; if (reduced()) draw(0); } };
})();
function setSky(view) {
  const light = view === 'story' || view === 'experience';
  document.body.style.background = view === 'experience' ? '#DFEAF0' : light ? '#F1F0EA' : view === 'projects' || view === 'portfolio' ? '#080A0B' : '#020405';
  SKY.theme(light);
}

/* ================= travel (hyperspace) ================= */
/* The jump: ~1.9s. Stars stretch into streaks that accelerate out of the center (0 to 1.0s), a white flash
   covers the arrival (the section is swapped at the flash peak), then the streaks decelerate and fade over
   the new section (1.0 to 1.9s). Drawn on a canvas so it can carry hundreds of stars at once. */
const WARP_T = { jump: 1000, total: 1900 };
function warpHTML(label) {
  return `<div class="wp" role="status" aria-live="assertive"><canvas class="wp-cv" aria-hidden="true"></canvas><div class="wp-vig" aria-hidden="true"></div>
<div class="wp-txt"><div class="wp-k">ROUTE LOCKED</div><div class="wp-t">${esc(label)}</div><div class="wp-s">ENGAGING HYPERDRIVE</div></div></div>`;
}
function runWarp(onJump, onDone) {
  const wp = warp.querySelector('.wp'), cv = warp.querySelector('.wp-cv'), ctx = cv.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const W = cv.width = Math.round(innerWidth * dpr), H = cv.height = Math.round(innerHeight * dpr);
  const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2, TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), in3 = (v) => v * v * v, out3 = (v) => 1 - Math.pow(1 - v, 3);
  const mk = () => ({ a: Math.random() * TAU, r: 0.03 + Math.pow(Math.random(), 0.6) * 0.97, z: 0.06 + Math.random() * 0.94, h: Math.random() });
  const stars = Array.from({ length: 560 }, mk);
  const rho = (s, z) => s.r * R * 0.1 / z;
  const t0 = performance.now(); let last = t0, jumped = false;
  const frame = (now) => {
    const t = Math.max(0, now - t0), dt = Math.max(0, Math.min(48, now - last)) / 1000; last = now;
    const pre = t < WARP_T.jump, post = clamp((t - WARP_T.jump) / (WARP_T.total - WARP_T.jump));
    const v = pre ? 0.15 + 3.6 * in3(clamp(t / WARP_T.jump)) : 0.2 + 3.55 * (1 - out3(post));   // speed profile
    const g = clamp(v / 3.4), fade = pre ? 1 : Math.pow(1 - post, 1.2);
    if (!jumped && t >= WARP_T.jump) { jumped = true; wp.classList.add('rev'); onJump(); }
    ctx.globalCompositeOperation = 'source-over';
    if (pre) { ctx.fillStyle = 'rgba(2,4,5,' + (0.55 - 0.3 * g).toFixed(2) + ')'; ctx.fillRect(0, 0, W, H); } else ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.12 + 0.55 * g));      // tunnel glow
    gr.addColorStop(0, 'rgba(235,248,255,' + (0.85 * g * fade).toFixed(2) + ')'); gr.addColorStop(0.35, 'rgba(101,185,208,' + (0.35 * g * fade).toFixed(2) + ')'); gr.addColorStop(1, 'rgba(101,185,208,0)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 4; k++) {                                                       // expanding rings
      const p = ((t / 700) + k / 4) % 1;
      ctx.strokeStyle = 'rgba(150,215,235,' + (0.22 * g * (1 - p) * fade).toFixed(3) + ')'; ctx.lineWidth = 2 * dpr * (0.5 + p);
      ctx.beginPath(); ctx.arc(cx, cy, p * R * 0.95, 0, TAU); ctx.stroke();
    }
    const trail = 2.5 + 2 * g;
    for (const s of stars) {
      const r1 = rho(s, s.z), r0 = rho(s, Math.min(1.4, s.z + v * dt * trail)), ca = Math.cos(s.a), sa = Math.sin(s.a), depth = 1 - s.z;
      const x0 = cx + ca * r0, y0 = cy + sa * r0, x1 = cx + ca * r1, y1 = cy + sa * r1, al = clamp(0.25 + depth * 0.9) * fade;
      ctx.lineWidth = (0.5 + depth * 2.4) * dpr;
      if (v > 1.6 && depth > 0.45) {                                                    // colour fringing at speed
        ctx.strokeStyle = 'rgba(255,90,90,' + (al * 0.28).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(x0 + 1.6 * dpr, y0); ctx.lineTo(x1 + 1.6 * dpr, y1); ctx.stroke();
        ctx.strokeStyle = 'rgba(80,200,255,' + (al * 0.28).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(x0 - 1.6 * dpr, y0); ctx.lineTo(x1 - 1.6 * dpr, y1); ctx.stroke();
      }
      ctx.strokeStyle = 'hsla(' + (190 + s.h * 40).toFixed(0) + ',90%,' + (72 + depth * 24).toFixed(0) + '%,' + al.toFixed(2) + ')';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      s.z -= v * dt; if (s.z < 0.06) Object.assign(s, mk(), { z: 1 });
    }
    const f = t < WARP_T.jump - 180 ? 0 : pre ? in3(clamp((t - (WARP_T.jump - 180)) / 180)) : 1 - out3(clamp((t - WARP_T.jump) / 420));   // white flash
    if (f > 0.01) { ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(236,248,255,' + f.toFixed(2) + ')'; ctx.fillRect(0, 0, W, H); }
    if (t < WARP_T.total) requestAnimationFrame(frame); else onDone();
  };
  requestAnimationFrame(frame);
}

/* i = -1 for Home */
function travel(i) {
  if (S.warping) return;
  const d = i >= 0 ? DEST[i] : null;
  const label = d ? d.t : 'Home', id = d ? d.id : 'home';
  const arrive = () => { if (id === 'home') enterHome({ instant: true }); else enterSection(id); };
  const keyBtn = d && S.view === 'home' ? $('.key[data-i="' + i + '"]') : null;
  if (d) {
    S.active = i; setDroid(d.pick || d.say); paintRoute();
    if (keyBtn) { keyBtn.classList.add('is-active', 'is-pressed'); setTimeout(() => keyBtn.classList.remove('is-pressed'), 160); }
  }
  if (reduced()) { setTimeout(arrive, 120); return; }
  const t0 = d ? 160 : 0;
  S.warping = true;
  setTimeout(() => {
    warp.innerHTML = warpHTML(label); warp.hidden = false; paintRoute();
    runWarp(arrive, () => { warp.hidden = true; warp.innerHTML = ''; S.warping = false; });
  }, t0);
}

/* ================= global listeners ================= */
addEventListener('pointermove', (e) => {   // parallax: star layers and ships shift by depth
  if (S.view !== 'home' || reduced() || e.pointerType === 'touch') return;
  const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
  $$('.plx').forEach((el) => { const d = +el.dataset.depth; el.style.transform = 'translate3d(' + (-nx * d).toFixed(1) + 'px,' + (-ny * d).toFixed(1) + 'px,0)'; });
}, { passive: true });
addEventListener('resize', () => { layoutHome(); syncDockSpacer(); });

/* ================= boot ================= */
buildDock();
enterHome({ instant: reduced() });
