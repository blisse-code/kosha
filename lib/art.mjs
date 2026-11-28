// Draws the README pictures as animated SVG, each in a light and a dark version, from the catalogue.
// Adding a skill or a layer redraws them; `npm run check` fails when a committed picture is stale.
//
// Type pairing (docs/type-pairing.md): Tiro Devanagari Sanskrit for titles and the Sanskrit,
// JetBrains Mono for everything a person reads as a label, a path or a command. JetBrains Mono advances
// exactly 0.6 em per character, which is what lets this file wrap and align text without font metrics.
//
// Motion: every picture rests on its finished state. Entrances run once, and the two flow pictures send
// one pulse along their rail once, so nothing moves for more than 5 seconds (WCAG 2.2.2) and nothing loops.
// Under prefers-reduced-motion nothing moves and nothing is hidden.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, KoshaError } from './core.mjs';
import { listLines } from './format.mjs';

export const FACES = [
  { cls: 'd', file: 'tiro-devanagari-sanskrit-400.woff2', family: 'Tiro Devanagari Sanskrit', query: 'Tiro+Devanagari+Sanskrit', style: 'normal', weight: 400 },
  { cls: 'di', file: 'tiro-devanagari-sanskrit-400-italic.woff2', family: 'Tiro Devanagari Sanskrit', query: 'Tiro+Devanagari+Sanskrit:ital@1', style: 'italic', weight: 400 },
  { cls: 'm', file: 'jetbrains-mono-400.woff2', family: 'JetBrains Mono', query: 'JetBrains+Mono:wght@400', style: 'normal', weight: 400 },
  { cls: 'mb', file: 'jetbrains-mono-500.woff2', family: 'JetBrains Mono', query: 'JetBrains+Mono:wght@500', style: 'normal', weight: 500 },
];
const STACK = {
  d: "'Tiro Devanagari Sanskrit','JetBrains Mono','Noto Serif Devanagari',Georgia,serif",
  m: "'JetBrains Mono','Tiro Devanagari Sanskrit',ui-monospace,Menlo,Consolas,monospace",
};

export const THEME = {
  light: { ground: '#f6f2ea', panel: '#fffdf8', well: '#efe8db', ink: '#1f1b16', ink2: '#5b5448', line: '#d9cfbd', brass: '#8a5b12', tint: '#b8862f', teal: '#2a675e' },
  dark: { ground: '#15130f', panel: '#1c1914', well: '#100e0b', ink: '#f1eadc', ink2: '#b6ac98', line: '#3a342a', brass: '#d9a54c', tint: '#a77a2e', teal: '#71b6a8' },
};

const EASE_IN = 'cubic-bezier(.22,1,.36,1)';
const EASE_IO = 'cubic-bezier(.65,0,.35,1)';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r1 = (n) => Math.round(n * 10) / 10;
const MONO = 0.6;

function wrap(str, max) {
  const out = [];
  for (const word of str.split(' ')) {
    const last = out[out.length - 1];
    if (last !== undefined && (last + ' ' + word).length <= max) out[out.length - 1] = last + ' ' + word;
    else out.push(word);
  }
  return out;
}

// Which characters each embedded face really has (from npm run fonts). A mono label may borrow a glyph
// the mono face lacks (the dotted letters of romanised Sanskrit) from Tiro, and the other way round.
let cover = null;
function coverage() {
  if (!cover) {
    cover = {};
    for (const f of FACES) {
      const file = path.join(ROOT, 'docs', 'fonts', f.file.replace('.woff2', '.chars.txt'));
      if (!fs.existsSync(file)) throw new KoshaError('KOSHA_E_FONTS', `docs/fonts/${path.basename(file)} is missing.`, 'Run npm run fonts (needs the network) and commit docs/fonts/.');
      cover[f.cls] = new Set([...fs.readFileSync(file, 'utf8').replace(/\n$/, '')]);
    }
  }
  return cover;
}
const FALLBACK = { d: 'm', di: 'm', m: 'd', mb: 'd' };

// A drawing surface that remembers which faces and characters it used, so each SVG embeds only what it needs.
function surface(name, th) {
  const used = new Set();
  const missing = new Set();
  const text = (cls, x, y, s, size, fill, extra = '') => {
    used.add(cls);
    const c = coverage();
    for (const ch of s) {
      if (ch === ' ' || c[cls].has(ch)) continue;
      if (c[FALLBACK[cls]].has(ch)) used.add(FALLBACK[cls]);
      else missing.add(ch);
    }
    return `<text x="${r1(x)}" y="${r1(y)}" class="${cls}" font-size="${size}" fill="${fill}"${extra ? ' ' + extra : ''}>${esc(s)}</text>`;
  };
  const finish = (w, h, title, desc, body, css = '') => {
    if (missing.size) throw new KoshaError('KOSHA_E_GLYPH', `${name} uses characters the embedded fonts do not have: ${[...missing].join(' ')}.`, 'Run npm run fonts to download subsets that include them, then npm run build.');
    const faces = FACES.filter((f) => used.has(f.cls)).map((f) => {
      const b64 = fs.readFileSync(path.join(ROOT, 'docs', 'fonts', f.file)).toString('base64');
      return `@font-face{font-family:'${f.family}';font-style:${f.style};font-weight:${f.weight};src:url(data:font/woff2;base64,${b64}) format('woff2')}`;
    }).join('');
    const classes = `.d,.di{font-family:${STACK.d}}.di{font-style:italic}.m,.mb{font-family:${STACK.m};font-variant-ligatures:none;white-space:pre}.mb{font-weight:500}`;
    const motion = `.in{animation:k-in .8s ${EASE_IN} both}@keyframes k-in{from{opacity:0;transform:translateY(10px)}}.fade{animation:k-fade .9s ${EASE_IN} both}@keyframes k-fade{from{opacity:0}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<style>${faces}${classes}${motion}${css}</style>
<rect width="${w}" height="${h}" rx="16" fill="${th.ground}"/>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="15.5" fill="none" stroke="${th.line}"/>
${body}
</svg>
`;
  };
  return { text, finish };
}

const delay = (s) => `style="animation-delay:${r1(s * 1000) / 1000}s"`;

// 1. The mark: five sheaths nested inside each other, touching at the base, the innermost filled.
function hero(cat, th) {
  const W = 1200, H = 440;
  const { text, finish } = surface('hero', th);
  const layers = cat.layers;
  const cx = 922, base = 396, step = 32, rIn = 42;
  const radii = layers.map((_, i) => rIn + step * (layers.length - 1 - i));
  let body = '';
  body += `<g class="in" ${delay(0.05)}>${text('d', 76, 120, 'कोश', 40, th.brass)}</g>`;
  body += `<g class="in" ${delay(0.15)}>${text('d', 70, 232, 'Kosha', 132, th.ink)}</g>`;
  body += `<g class="in" ${delay(0.3)}>${text('di', 76, 286, 'kośa: a treasury; a sheath that holds', 28, th.ink2)}</g>`;
  const line1 = `${cat.skills.length} agent skills for running real design projects,`;
  const line2 = `in ${cat.layers.length} layers, from the made thing to the system.`;
  body += `<g class="in" ${delay(0.42)}>${text('m', 77, 346, line1, 17, th.ink2)}${text('m', 77, 372, line2, 17, th.ink2)}</g>`;
  layers.forEach((l, i) => {
    const r = radii[i];
    const cy = base - r;
    const len = r1(2 * Math.PI * r);
    const op = (0.34 + (0.66 * i) / (layers.length - 1)).toFixed(2);
    const inner = i === layers.length - 1;
    body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${th.tint}" fill-opacity="${inner ? 1 : 0.07}" class="fade" ${delay(0.9 + i * 0.12)}/>`;
    body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${th.brass}" stroke-opacity="${op}" stroke-width="1.5" stroke-dasharray="${len}" transform="rotate(90 ${cx} ${cy})" class="draw" style="--len:${len};animation-delay:${r1(0.25 + i * 0.14)}s"/>`;
    const ly = inner ? cy + 5 : base - 2 * r + 21;
    body += `<g class="fade" ${delay(1.2 + i * 0.1)}>${text('m', cx, ly, l.id, 13, inner ? th.ground : th.ink2, 'text-anchor="middle"')}</g>`;
  });
  const css = `.draw{animation:k-draw 1.3s ${EASE_IO} both}@keyframes k-draw{from{stroke-dashoffset:var(--len)}}`;
  return finish(W, H, 'Kosha', `Kosha, कोश, a treasury. ${cat.skills.length} agent skills in ${layers.length} nested layers: ${layers.map((l) => l.label).join(', ')}.`, body, css);
}

// 2. The map: each layer is a sheath around the next, with its skills listed inside it.
function layersMap(cat, th) {
  const W = 1200, M = 24, INSET = 30, PAD_X = 28, HEAD_COL = 132, SKILL_COL = 430, LINE = 24;
  const { text, finish } = surface('layers', th);
  const n = cat.layers.length;
  const headH = (k) => Math.max(92, 40 + (k - 1) * LINE + 30);
  const heights = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const own = headH(cat.layers[i].skills.length);
    heights[i] = i === n - 1 ? own : own + heights[i + 1] + 20;
  }
  const H = heights[0] + 2 * M;
  let body = '';
  let y = M;
  cat.layers.forEach((l, i) => {
    const x = M + i * INSET, w = W - 2 * x, h = heights[i];
    const d0 = 0.1 + i * 0.13;
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${th.tint}" fill-opacity="${i === n - 1 ? 0.16 : 0.045}" stroke="${th.line}"/>`;
    g += `<rect x="${x + PAD_X}" y="${y - 1}" width="36" height="2" rx="1" fill="${th.brass}"/>`;
    g += text('d', x + PAD_X, y + 44, l.devanagari, 25, th.brass);
    g += text('di', x + PAD_X, y + 72, l.sanskrit, 17, th.ink2);
    g += text('d', x + PAD_X + HEAD_COL, y + 44, l.label, 27, th.ink);
    g += text('m', x + PAD_X + HEAD_COL, y + 71, l.gloss, 13, th.ink2);
    const sx = x + PAD_X + SKILL_COL;
    const avail = x + w - PAD_X - sx;
    l.skills.forEach((name, k) => {
      if (name.length * 15 * MONO > avail) throw new KoshaError('KOSHA_E_LAYOUT', `The skill name ${name} is too long to fit inside the ${l.id} layer of docs/layers.svg.`, 'Shorten the name, or widen SKILL_COL in lib/art.mjs.');
      g += `<g class="fade" ${delay(d0 + 0.35 + k * 0.06)}>${text('m', sx, y + 44 + k * LINE, name, 15, th.ink)}</g>`;
    });
    body += `<g class="in" ${delay(d0)}>${g}</g>`;
    y += headH(l.skills.length);
  });
  return finish(W, H, 'The five layers of kosha', cat.layers.map((l) => `${l.label} (${l.sanskrit}): ${l.skills.join(', ')}`).join('. ') + '.', body);
}

// A row of cards on a rail, with one pulse that travels the rail and lights each card as it arrives.
function railFlow(name, th, W, cards, opts) {
  const { text, finish } = surface(name, th);
  const n = cards.length, X0 = 30, GAP = opts.gap, CW = (W - 2 * X0 - GAP * (n - 1)) / n;
  const PAD = 20, SIZE = opts.size, LH = Math.round(SIZE * 1.62), CH_W = SIZE * MONO;
  const maxChars = Math.floor((CW - 2 * PAD) / CH_W);
  const RAIL = 46, TOP = 78;
  const laid = cards.map((c) => {
    const lines = [];
    for (const b of c.body) {
      if (b.gap) { lines.push({ gap: true }); continue; }
      const parts = b.pre ? [b.text] : wrap(b.text, maxChars);
      for (const p of parts) {
        if (p.length > maxChars) throw new KoshaError('KOSHA_E_LAYOUT', `"${p}" is too wide for a card in docs/${name}.svg.`, 'Shorten the line in lib/art.mjs.');
        lines.push({ ...b, text: p });
      }
    }
    return lines;
  });
  const bodyH = Math.max(...laid.map((ls) => ls.reduce((h, l) => h + (l.gap ? LH * 0.5 : LH), 0)));
  const CHT = 104 + bodyH + PAD;
  const H = TOP + CHT + (opts.below ? opts.below.height : 30);
  const cxs = cards.map((_, i) => X0 + i * (CW + GAP) + CW / 2);
  const T = opts.loop, start = opts.loopDelay;
  const hop = 0.11, dwell = (0.84 - hop * (n - 1)) / n;
  const arrive = cxs.map((_, i) => 0.06 + i * (dwell + hop));
  const pct = (f) => `${r1(f * 100)}%`;

  let travel = `0%{transform:translateX(${cxs[0]}px);opacity:0}${pct(0.04)}{opacity:1}`;
  cxs.forEach((x, i) => {
    travel += `${pct(arrive[i])},${pct(arrive[i] + dwell)}{transform:translateX(${x}px)}`;
  });
  travel += `${pct(arrive[n - 1] + dwell)}{opacity:1}${pct(Math.min(0.99, arrive[n - 1] + dwell + 0.06))},100%{transform:translateX(${cxs[n - 1]}px);opacity:0}`;
  let css = `.pulse{opacity:0;animation:k-travel ${T}s ${EASE_IO} ${start}s 1 both}@keyframes k-travel{${travel}}`;
  css += `.lit{opacity:0;animation-duration:${T}s;animation-delay:${start}s;animation-iteration-count:1;animation-timing-function:linear;animation-fill-mode:both}`;
  cxs.forEach((_, i) => {
    const a = arrive[i], b = arrive[i] + dwell;
    css += `.lit${i}{animation-name:k-lit${i}}@keyframes k-lit${i}{0%,${pct(Math.max(0, a - 0.01))}{opacity:0}${pct(a + 0.03)},${pct(b - 0.02)}{opacity:1}${pct(Math.min(0.995, b + 0.05))},100%{opacity:0}}`;
  });
  css += `.type{animation:k-type 1.1s steps(var(--n)) both}@keyframes k-type{from{clip-path:inset(0 100% 0 0)}}`;

  let body = `<g class="fade" ${delay(0.1)}><line x1="${cxs[0]}" y1="${RAIL}" x2="${cxs[n - 1]}" y2="${RAIL}" stroke="${th.line}" stroke-width="1.5"/></g>`;
  cards.forEach((c, i) => {
    const x = X0 + i * (CW + GAP), d0 = 0.15 + i * 0.12;
    let g = `<line x1="${cxs[i]}" y1="${RAIL}" x2="${cxs[i]}" y2="${TOP}" stroke="${th.line}" stroke-width="1.5"/>`;
    g += `<circle cx="${cxs[i]}" cy="${RAIL}" r="5" fill="${th.ground}" stroke="${th.ink2}" stroke-width="1.5"/>`;
    g += `<rect x="${x}" y="${TOP}" width="${r1(CW)}" height="${CHT}" rx="12" fill="${th.panel}" stroke="${th.line}"/>`;
    g += `<rect x="${x}" y="${TOP}" width="${r1(CW)}" height="${CHT}" rx="12" fill="none" stroke="${th.brass}" stroke-width="1.5" class="lit lit${i}"/>`;
    g += `<circle cx="${cxs[i]}" cy="${RAIL}" r="5" fill="${th.brass}" class="lit lit${i}"/>`;
    g += text('m', x + PAD, TOP + 30, String(i + 1).padStart(2, '0'), 12, th.ink2);
    g += text('d', x + PAD, TOP + 64, c.title, opts.titleSize, th.ink);
    if (c.command) g += text('mb', x + PAD, TOP + 88, c.command, SIZE, th.brass);
    let ly = TOP + 104 + LH * 0.75;
    for (const l of laid[i]) {
      if (l.gap) { ly += LH * 0.5; continue; }
      const t = text(l.bold ? 'mb' : 'm', x + PAD + (l.indent || 0) * CH_W, ly, l.text, SIZE, l.tone === 'ink2' ? th.ink2 : l.tone === 'brass' ? th.brass : l.tone === 'teal' ? th.teal : th.ink);
      if (l.well) g += `<rect x="${x + PAD - 8}" y="${r1(ly - LH * 0.72)}" width="${r1(CW - 2 * PAD + 16)}" height="${LH}" fill="${th.well}"/>`;
      g += l.typed ? `<g class="type" style="--n:${l.text.length};animation-delay:${l.typed}s">${t}</g>` : t;
      ly += LH;
    }
    body += `<g class="in" ${delay(d0)}>${g}</g>`;
  });
  body += `<g class="pulse"><rect x="-26" y="${RAIL - 2}" width="26" height="4" rx="2" fill="url(#comet)"/><circle cx="0" cy="${RAIL}" r="5.5" fill="${th.brass}"/></g>`;
  const defs = `<defs><linearGradient id="comet" x1="0" x2="1"><stop offset="0" stop-color="${th.brass}" stop-opacity="0"/><stop offset="1" stop-color="${th.brass}" stop-opacity=".9"/></linearGradient></defs>`;
  if (opts.below) body += opts.below.draw({ text, cxs, top: TOP, cardBottom: TOP + CHT, H, th });
  return finish(W, H, opts.title, opts.desc, defs + body, css);
}

// 3. What happens when someone installs a skill.
function installFlow(cat, th) {
  const s = cat.skills.find((x) => x.name === 'slop-guard') || cat.skills[0];
  const layer = cat.layers.find((l) => l.id === s.layer);
  const cards = [
    { title: 'You run', body: [
      { text: '$ npx kosha-skills', pre: true, well: true, bold: true, typed: 0.9 },
      { text: `    add ${s.name}`, pre: true, well: true, bold: true, typed: 1.7 },
      { gap: true },
      { text: 'Or name a whole layer with --layer, or take everything with --all.', tone: 'ink2' },
    ] },
    { title: 'Kosha looks it up', command: 'catalog.json', body: [
      { text: s.name, pre: true, bold: true },
      { text: `layer    ${layer.id}`, pre: true, tone: 'ink2' },
      { text: `licence  ${s.license}`, pre: true, tone: 'ink2' },
      { text: `commit   ${s.source ? s.source.commit.slice(0, 7) : 'local'}`, pre: true, tone: 'ink2' },
      { text: `hash     ${s.hash.slice(0, 10)}`, pre: true, tone: 'ink2' },
      { gap: true },
      { text: 'The commit and hash say exactly which version you get.', tone: 'ink2' },
    ] },
    { title: 'Kosha copies it', command: '~/.claude/skills/', body: [
      { text: `${s.name}/`, pre: true, bold: true },
      { text: '├ SKILL.md', pre: true, indent: 1 },
      { text: '└ .kosha.json', pre: true, indent: 1, tone: 'teal' },
      { gap: true },
      { text: 'The marker records what was installed. A link or a folder kosha did not make is left alone.', tone: 'ink2' },
    ] },
    { title: 'Your agent uses it', command: 'SKILL.md', body: [
      { text: 'Claude Code reads every skill description when a session starts.', tone: 'ink2' },
      { gap: true },
      { text: 'When your task matches one, it opens that SKILL.md and follows it.', tone: 'ink2' },
    ] },
  ];
  return railFlow('install', th, 1200, cards, {
    gap: 28, size: 13, titleSize: 26, loop: 4.4, loopDelay: 1.6,
    title: 'How installing a kosha skill works',
    desc: `You run npx kosha-skills add ${s.name}. Kosha looks the skill up in catalog.json, copies its folder into ~/.claude/skills with a .kosha.json marker, and your agent loads SKILL.md when a task matches.`,
  });
}

// 4. How a maintainer adds a skill and how a release goes out.
function maintainFlow(cat, th) {
  const cards = [
    { title: 'Add it', command: 'kosha.json', body: [
      { text: '{ "name": "my-skill",', pre: true },
      { text: '  "layer": "make",', pre: true },
      { text: '  "source": {', pre: true },
      { text: '   "repo": "you/repo"', pre: true },
      { text: '  } }', pre: true },
    ] },
    { title: 'Sync', command: 'npm run sync', body: [
      { text: 'Copies the skill folder from GitHub, pins the commit in kosha.lock.json and brings its licence.', tone: 'ink2' },
    ] },
    { title: 'Build', command: 'npm run build', body: [
      { text: 'Writes catalog.json, the README tables, NOTICE, the plugin manifest and these pictures.', tone: 'ink2' },
    ] },
    { title: 'Check', command: 'npm run check', body: [
      { text: 'CI fails if a generated file is stale. Tests run on three systems and Node 18, 20 and 22. slop-guard reads the README.', tone: 'ink2' },
    ] },
    { title: 'Release', command: 'npm version minor', body: [
      { text: 'Push the tag. The release workflow checks it, makes the GitHub release and publishes to npm.', tone: 'ink2' },
    ] },
  ];
  const below = {
    height: 112,
    draw: ({ text, cxs, cardBottom, th: t }) => {
      const a = cxs[cxs.length - 1], b = cxs[1], y0 = cardBottom + 6, y1 = cardBottom + 52;
      const label = 'Every Monday a workflow syncs again and opens a pull request when an upstream skill has changed.';
      let g = `<path d="M ${a} ${y0} C ${a} ${y1}, ${b} ${y1}, ${b} ${y0 + 4}" fill="none" stroke="${t.ink2}" stroke-width="1.5" stroke-dasharray="4 5"/>`;
      g += `<path d="M ${b - 5} ${y0 + 12} L ${b} ${y0 + 3} L ${b + 5} ${y0 + 12}" fill="none" stroke="${t.ink2}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      g += text('m', (a + b) / 2, y1 + 30, label, 13, t.ink2, 'text-anchor="middle"');
      return `<g class="fade" ${delay(1.4)}>${g}</g>`;
    },
  };
  return railFlow('maintain', th, 1200, cards, {
    gap: 22, size: 12.5, titleSize: 25, loop: 4.8, loopDelay: 1.8, below,
    title: 'How a skill is added and released',
    desc: 'Add an entry to kosha.json, run npm run sync and npm run build, CI checks that nothing is stale, then a version tag releases to GitHub and npm. A weekly workflow syncs again and opens a pull request when upstream changes.',
  });
}

// 5. The real `kosha list` screen, drawn from the same formatter the CLI prints with.
function terminal(cat, th) {
  const COLS = 112, SIZE = 13.5, LH = 22, PX = 30, CW = SIZE * MONO;
  const { text, finish } = surface('terminal', th);
  const lines = listLines(cat, cat.layers, () => 'available', COLS, '~/.claude/skills');
  const W = Math.ceil(COLS * CW + 2 * PX), BAR = 46;
  const H = BAR + 22 + lines.length * LH + 18;
  const tone = { plain: th.ink, bold: th.ink, dim: th.ink2, ok: th.teal, warn: th.brass };
  let body = `<rect x="1" y="1" width="${W - 2}" height="${BAR}" rx="15" fill="${th.panel}"/><rect x="1" y="${BAR - 14}" width="${W - 2}" height="14" fill="${th.panel}"/><line x1="1" y1="${BAR + 0.5}" x2="${W - 1}" y2="${BAR + 0.5}" stroke="${th.line}"/>`;
  body += text('m', PX, 29, '~ npx kosha-skills list', 13, th.ink2);
  lines.forEach((segs, i) => {
    let col = 0;
    const y = BAR + 22 + (i + 0.72) * LH;
    let row = '';
    for (const [k, t] of segs) {
      const lead = t.length - t.trimStart().length;
      if (t.trim()) row += text(k === 'bold' ? 'mb' : 'm', PX + (col + lead) * CW, y, t.trim(), SIZE, tone[k]);
      col += t.length;
    }
    body += `<g class="fade" ${delay(0.1 + i * 0.025)}>${row}</g>`;
  });
  return finish(W, H, 'kosha list', `The output of npx kosha-skills list: ${cat.skills.length} skills grouped by layer, each with the first sentence of its description.`, body);
}


// 6. A project run with Kosha inside a harness: a brief flows through the layers, skills light up as they
// are used, and the outputs and checks land on the right. One entrance sequence, finished within 4.5 s.
function harnessRun(cat, th) {
  const W = 1200, H = 620;
  const { text, finish } = surface('harness', th);
  const has = (n) => cat.skills.some((s) => s.name === n);
  const steps = [
    { layer: 'think', label: 'Think', items: [['design-styles', 'Swiss anchor, Indian signage accent'], ['research-standard', 'evidence before any claim']] },
    { layer: 'make', label: 'Make', items: [['motion-design', 'tokens, one signature move, reduced-motion versions'], ['presentation-design', 'the sponsor pitch deck']] },
    { layer: 'voice', label: 'Voice', items: [['project-storytelling', 'the readout that asks for a decision'], ['writing-standard', 'page copy at a senior bar']] },
    { layer: 'judgement', label: 'Judgement', items: [['slop-guard', '0 findings in copy and layout'], ['coding-standard', 'tested before it is called done']] },
  ].map((st) => ({ ...st, items: st.items.filter(([n]) => has(n)) })).filter((st) => st.items.length);
  const X0 = 30, BRIEF_W = 250, MID_X = 320, MID_W = 600, OUT_X = 950, OUT_W = 220;
  const TOP = 70, ROW_H = 104, GAP = 14;
  let body = '';
  // Brief
  let b = `<rect x="${X0}" y="${TOP}" width="${BRIEF_W}" height="230" rx="12" fill="${th.panel}" stroke="${th.line}"/>`;
  b += text('m', X0 + 20, TOP + 30, 'THE BRIEF', 12, th.ink2);
  b += text('d', X0 + 20, TOP + 66, 'A launch, in a week', 24, th.ink);
  ['Landing page, pitch deck', 'and launch film for a', 'fintech app for first-time', 'investors in India.'].forEach((l, i) => { b += text('m', X0 + 20, TOP + 104 + i * 22, l, 13.5, th.ink2); });
  b += text('mb', X0 + 20, TOP + 206, '/kosha · 16 skills', 13, th.brass);
  body += `<g class="in" ${delay(0.05)}>${b}</g>`;
  // System frame around the steps
  const sysH = steps.length * (ROW_H + GAP) + 58;
  let sys = `<rect x="${MID_X}" y="${TOP - 34}" width="${MID_W}" height="${sysH}" rx="16" fill="${th.tint}" fill-opacity="0.06" stroke="${th.brass}" stroke-opacity="0.55" stroke-dasharray="5 6"/>`;
  sys += text('mb', MID_X + 20, TOP - 12, 'SYSTEM · harness-atelier runs the loop: plan, make, check, ship', 12.5, th.brass);
  body += `<g class="fade" ${delay(0.15)}>${sys}</g>`;
  steps.forEach((st, i) => {
    const y = TOP + 8 + i * (ROW_H + GAP);
    const d0 = 0.5 + i * 0.55;
    let g = `<rect x="${MID_X + 16}" y="${y}" width="${MID_W - 32}" height="${ROW_H}" rx="12" fill="${th.panel}" stroke="${th.line}"/>`;
    g += `<rect x="${MID_X + 16}" y="${y}" width="${MID_W - 32}" height="${ROW_H}" rx="12" fill="none" stroke="${th.brass}" stroke-width="1.5" class="glow" style="animation-delay:${r1(d0 + 0.1)}s"/>`;
    g += text('m', MID_X + 36, y + 26, String(i + 1).padStart(2, '0'), 12, th.ink2);
    g += text('d', MID_X + 36, y + 58, st.label, 24, th.ink);
    st.items.forEach(([name, note], k) => {
      const iy = y + 34 + k * 40;
      g += `<g class="fade" ${delay(d0 + 0.2 + k * 0.15)}>${text('mb', MID_X + 180, iy, name, 13.5, th.ink)}${text('m', MID_X + 180, iy + 18, note, 12, th.ink2)}</g>`;
    });
    body += `<g class="in" ${delay(d0)}>${g}</g>`;
  });
  // Connectors
  const midY = TOP + 115;
  body += `<g class="fade" ${delay(0.3)}><path d="M ${X0 + BRIEF_W} ${midY} H ${MID_X}" stroke="${th.line}" stroke-width="1.5" fill="none"/></g>`;
  // Outputs
  const outs = [['Landing page', 'design-styles, motion-design'], ['Pitch deck', 'presentation-design'], ['Launch film script', 'project-storytelling']];
  const oStart = 0.5 + steps.length * 0.55 + 0.1;
  body += `<g class="fade" ${delay(oStart - 0.1)}><path d="M ${MID_X + MID_W} ${midY} H ${OUT_X}" stroke="${th.line}" stroke-width="1.5" fill="none"/>${text('m', OUT_X, TOP - 12, 'SHIPS', 12, th.ink2)}</g>`;
  outs.forEach(([o, by], i) => {
    const y = TOP + 8 + i * 84;
    let g = `<rect x="${OUT_X}" y="${y}" width="${OUT_W}" height="70" rx="12" fill="${th.panel}" stroke="${th.line}"/>`;
    g += `<circle cx="${OUT_X + 24}" cy="${y + 26}" r="9" fill="${th.teal}"/><path d="M ${OUT_X + 19.5} ${y + 26} l 3 3 l 6 -6" stroke="${th.panel}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    g += text('mb', OUT_X + 42, y + 31, o, 14, th.ink);
    g += text('m', OUT_X + 20, y + 54, by, 11.5, th.ink2);
    body += `<g class="in" ${delay(oStart + i * 0.15)}>${g}</g>`;
  });
  const checksY = TOP + 8 + 3 * 84 + 6;
  let c = text('m', OUT_X, checksY + 14, 'CHECKS', 12, th.ink2);
  ['slop-guard · 0 findings', 'motion-audit · 0 findings', 'WCAG 2.2 · reduced motion'].forEach((l, i) => { c += text('m', OUT_X, checksY + 40 + i * 22, `● ${l}`, 12.5, th.teal); });
  body += `<g class="fade" ${delay(oStart + 0.6)}>${c}</g>`;
  body += text('m', W / 2, H - 22, 'Illustrative run. Each skill loads only when the task in front of the agent calls for it.', 12.5, th.ink2, 'text-anchor="middle"');
  const css = `.glow{opacity:0;animation:k-glow 1.2s ${EASE_IN} both}@keyframes k-glow{0%{opacity:0}35%{opacity:1}100%{opacity:0}}`;
  return finish(W, H, 'A project, run with Kosha', `A brief (landing page, pitch deck and launch film for a fintech app) passes through Think, Make, Voice and Judgement skills inside a harness-atelier loop, and ships three outputs with slop-guard, motion-audit and accessibility checks passing.`, body, css);
}

// 7. A blend from the design-styles atlas, drawn from the real graph data: anchor, accent and seasoning
// with their own swatches and typefaces, the ratio, and the tool's blend score and structure split.
async function loadStyles() {
  const file = path.join(ROOT, 'skills', 'design-styles', 'data', 'styles.json');
  if (!fs.existsSync(file)) return null;
  const mod = await import(new URL('../skills/design-styles/scripts/style-graph.mjs', import.meta.url));
  return { g: mod.load(file), blend: mod.blend };
}

function blendPicture(lib, th) {
  const W = 1200, H = 470;
  const { text, finish } = surface('blend', th);
  const ids = ['swiss-international', 'hand-lettering-signage', 'kolam-rangoli'];
  const st = ids.map((id) => lib.g.byId.get(id));
  if (st.some((x) => !x)) throw new KoshaError('KOSHA_E_LAYOUT', 'The blend picture needs swiss-international, hand-lettering-signage and kolam-rangoli in the design-styles atlas.', 'Change the ids in lib/art.mjs.');
  const r = lib.blend(lib.g, ids.slice(0, 2));
  const roles = [['ANCHOR', '70%', 'structure'], ['ACCENT', '20%', 'surface'], ['SEASONING', '10%', 'one touch']];
  const X0 = 30, TOP = 40, CH = 300, CW = (W - 2 * X0 - 40) / 3;
  const SHORT = { 'swiss-international': 'Swiss International', 'hand-lettering-signage': 'Indian hand-painted signage', 'kolam-rangoli': 'Kolam' };
  let body = '';
  st.forEach((s, i) => {
    const x = X0 + i * (CW + 20);
    const d0 = 0.1 + i * 0.25;
    let g = `<rect x="${x}" y="${TOP}" width="${CW}" height="${CH}" rx="14" fill="${th.panel}" stroke="${th.line}"/>`;
    g += text('mb', x + 22, TOP + 30, `${roles[i][0]} · ${roles[i][1]} · ${roles[i][2]}`, 12, th.brass);
    g += text('d', x + 22, TOP + 66, SHORT[s.id] || s.name, 23, th.ink);
    const yr = (n) => (n < 0 ? `${-n} BCE` : String(n));
    const era = `${s.era?.start != null ? yr(s.era.start) : ''}${s.era?.end === null ? ' to now' : s.era?.end != null ? `–${yr(s.era.end)}` : ''} · ${(s.origin?.places?.[0] || '').split(',')[0]}`;
    g += text('m', x + 22, TOP + 90, era.slice(0, 40), 12, th.ink2);
    const cols = (s.values?.colors || []).slice(0, 5);
    cols.forEach((c, k) => {
      g += `<g class="pop" style="animation-delay:${r1(d0 + 0.3 + k * 0.06)}s"><rect x="${x + 22 + k * 60}" y="${TOP + 108}" width="52" height="52" rx="8" fill="${c.hex}" stroke="${th.line}"/></g>`;
      g += text('m', x + 22 + k * 60, TOP + 176, c.hex.toUpperCase(), 10.5, th.ink2);
    });
    const tf = s.values?.typefaces?.[0];
    if (tf) g += text('m', x + 22, TOP + 204, `Type: ${(tf.free_alternative || tf.name).slice(0, 34)}`, 12.5, th.ink);
    const move = wrap(s.signature_moves?.[0] || '', 44).slice(0, 3);
    move.forEach((l, k) => { g += text('m', x + 22, TOP + 232 + k * 19, l, 12, th.ink2); });
    body += `<g class="in" ${delay(d0)}>${g}</g>`;
  });
  // Ratio bar
  const BY = TOP + CH + 34, BW = W - 2 * X0;
  const parts = [[0.7, th.ink], [0.2, th.brass], [0.1, th.teal]];
  let xx = X0;
  let bar = '';
  parts.forEach(([f, col], i) => {
    const w = BW * f - (i < 2 ? 4 : 0);
    bar += `<rect x="${r1(xx)}" y="${BY}" width="${r1(w)}" height="14" rx="7" fill="${col}" class="grow" style="animation-delay:${r1(1.0 + i * 0.2)}s;transform-origin:${r1(xx)}px ${BY}px"/>`;
    xx += BW * f;
  });
  body += bar;
  const p = r.pairs[0];
  const line = `blend score ${p.score}/100 · structure from ${r.split.structure} · surface from ${r.split.surface.join(', ')} · ${p.clashing.length} clashing ${p.clashing.length === 1 ? 'axis' : 'axes'}`;
  body += `<g class="fade" ${delay(1.6)}>${text('m', X0, BY + 44, line.slice(0, 150), 12.5, th.ink2)}</g>`;
  body += `<g class="fade" ${delay(1.8)}>${text('mb', X0, BY + 72, `$ style-graph blend ${ids[0]} ${ids[1]}`, 13, th.brass)}</g>`;
  const css = `.pop{animation:k-pop .5s ${EASE_IN} both}@keyframes k-pop{from{opacity:0;transform:translateY(6px)}}.grow{animation:k-grow .9s ${EASE_IO} both}@keyframes k-grow{from{transform:scaleX(0)}}`;
  return finish(W, H, 'A blend from the design-styles atlas', `Anchor Swiss International (70%, structure), accent Indian hand-painted signage (20%, surface), seasoning Kolam (10%), with each style's starting colours, typeface and signature move from the atlas, and the graph tool's blend score.`, body, css);
}

export async function diagrams(cat) {
  const lib = await loadStyles();
  const out = [];
  for (const mode of ['light', 'dark']) {
    const th = THEME[mode];
    out.push([`hero-${mode}.svg`, hero(cat, th)]);
    out.push([`layers-${mode}.svg`, layersMap(cat, th)]);
    out.push([`install-${mode}.svg`, installFlow(cat, th)]);
    out.push([`maintain-${mode}.svg`, maintainFlow(cat, th)]);
    out.push([`terminal-${mode}.svg`, terminal(cat, th)]);
    out.push([`harness-${mode}.svg`, harnessRun(cat, th)]);
    if (lib) out.push([`blend-${mode}.svg`, blendPicture(lib, th)]);
  }
  return out;
}
