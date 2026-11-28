#!/usr/bin/env node
// brand-read: pull a brand's colours and fonts out of local files into one brand.json, printed to stdout.
// Reads design tokens (DTCG, Tokens Studio, Style Dictionary, Figma variable exports), CSS/SCSS/LESS, Markdown,
// plain text, CSV/TSV (spreadsheet exports), HTML and SVG. Read-only: no network, no dependencies, no writes.
// PDFs, images, slide decks, Google Docs, live websites and Figma files are read by the agent with its own tools,
// then written into the same brand.json shape (see references/brand-intake.md).
//
// Safety: every pattern here is bounded, so a hostile or broken file costs linear time. Files are capped at
// MAX_BYTES, text lines at MAX_LINE characters and JSON nesting at MAX_DEPTH levels.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TYPEFACES = path.join(HERE, '..', '..', 'type-pairing', 'data', 'typefaces.json');
const PALETTE = path.join(HERE, '..', '..', 'color-palette', 'scripts', 'palette.mjs');

export const MAX_BYTES = 2 * 1024 * 1024;
export const MAX_LINE = 2000;
export const MAX_DEPTH = 64;
const MAX_WARN_LIST = 10;

export class BrandError extends Error {
  constructor(code, message, detail) { super(message); this.code = code; this.detail = detail; }
}

// color-palette's parser is the judge of a valid colour when it is installed beside this skill; otherwise a local
// strict check stands in. Loaded once, at import, so readFiles stays synchronous.
let paletteParse = null;
try { if (fs.existsSync(PALETTE)) paletteParse = (await import(pathToFileURL(PALETTE).href)).parse; } catch { paletteParse = null; }

const NUM = '[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:%|deg|rad|grad|turn)?';
const LOCAL_FN = new RegExp(`^(?:rgba?|hsla?|oklch)\\(\\s*${NUM}(?:\\s*[,\\s/]\\s*${NUM}){2,3}\\s*\\)$`, 'i');
function validColour(v) {
  const s = String(v).trim();
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(s)) return true;
  if (s.length > 120) return false;
  if (paletteParse) { try { return paletteParse(s).every((x) => Number.isFinite(x)); } catch { return false; } }
  return LOCAL_FN.test(s);
}

// Colour literals. The functional forms are bounded ([^()]{0,80}) and cannot nest, so a missing ")" costs at most
// 80 characters per opening, never a scan to the end of the file.
const COLOR_RE = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b|\b(?:rgba?|hsla?|oklch)\([^()]{0,80}\)/g;
const isWholeColour = (s) => { const t = s.trim(); const m = t.match(COLOR_RE); return Boolean(m && m.length === 1 && m[0] === t); };
const GENERIC_FONTS = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-sans-serif', 'ui-serif', 'ui-monospace', 'inherit', 'initial', 'unset', '-apple-system', 'blinkmacsystemfont', 'emoji', 'math']);

const ROLE_WORDS = [
  [/\b(background|bg|canvas|paper|ground|base)\b/i, 'ground'],
  [/\b(surface|card|panel)\b/i, 'surface'],
  [/\b(text|foreground|fg|ink|body|copy|heading)\b/i, 'ink'],
  [/\b(primary|accent|main|key|hero|cta)\b/i, 'accent'],
  [/\b(secondary|support|tertiary)\b/i, 'secondary'],
  [/\b(success|positive|green)\b/i, 'success'],
  [/\b(warning|caution)\b/i, 'warning'],
  [/\b(danger|error|negative|destructive)\b/i, 'danger'],
  [/\b(info|informational)\b/i, 'info'],
];
const FONT_ROLE = [[/\b(display|heading|headline|title|h1|hero)\b/i, 'display'], [/\b(body|text|copy|paragraph|base)\b/i, 'body'], [/\b(mono|code)\b/i, 'mono']];
const guess = (table, s) => (table.find(([re]) => re.test(s)) || [])[1];

function normHex(c) {
  const s = String(c).trim();
  const m3 = s.match(/^#([0-9a-f]{3})$/i);
  if (m3) return '#' + [...m3[1]].map((h) => h + h).join('').toUpperCase();
  if (/^#[0-9a-f]{6}$/i.test(s)) return s.toUpperCase();
  return s; // rgb(), hsl(), oklch() are kept as written; palette.mjs parses them
}

function cleanFont(f) {
  if (typeof f !== 'string') return null;
  const first = f.slice(0, 200).split(',')[0].trim().replace(/^['"]|['"]$/g, '').trim();
  return first && first.length <= 80 && !GENERIC_FONTS.has(first.toLowerCase()) && !first.startsWith('var(') && !first.startsWith('$') ? first : null;
}

// ---------- text helpers (all single pass) ----------

/** Remove every open...close span (comments), by indexOf. An unclosed opener removes to the end. */
function stripSpans(text, open, close) {
  let out = '', i = 0;
  for (;;) {
    const a = text.indexOf(open, i);
    if (a < 0) return out + text.slice(i);
    out += text.slice(i, a) + ' ';
    const b = text.indexOf(close, a + open.length);
    if (b < 0) return out;
    i = b + close.length;
  }
}

/** Remove url(...) values, which hold paths, fragments and data URIs, never brand colours. */
function stripUrls(text) {
  let out = '', i = 0;
  const lower = text.toLowerCase();
  for (;;) {
    const a = lower.indexOf('url(', i);
    if (a < 0) return out + text.slice(i);
    out += text.slice(i, a) + ' ';
    let j = a + 4;
    while (j < text.length && /\s/.test(text[j])) j++;
    const q = text[j];
    if (q === '"' || q === "'") { const e = text.indexOf(q, j + 1); j = e < 0 ? text.length : e + 1; }
    const b = text.indexOf(')', j);
    if (b < 0) return out;
    i = b + 1;
  }
}

/** Split a table or CSV line into cells on tab, pipe, or a comma outside parentheses. */
function splitCells(line) {
  const cells = [];
  let depth = 0, start = 0;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (ch === '\t' || ch === '|' || (ch === ',' && depth === 0)) { cells.push(line.slice(start, i)); start = i + 1; }
  }
  cells.push(line.slice(start));
  return cells.map((c) => c.trim()).filter(Boolean);
}

// ---------- font index: built once, looked up by word n-grams ----------

let FACE_INDEX = null;
function faceIndex() {
  if (FACE_INDEX) return FACE_INDEX;
  const byName = new Map();
  let maxWords = 1;
  try {
    for (const f of JSON.parse(fs.readFileSync(TYPEFACES, 'utf8'))) {
      if (typeof f?.family !== 'string' || f.family.length < 4) continue;
      const words = f.family.toLowerCase().split(/\s+/);
      byName.set(words.join(' '), f.family);
      maxWords = Math.max(maxWords, words.length);
    }
  } catch { /* type-pairing not installed: only the "font: Name" fallback applies */ }
  FACE_INDEX = { byName, maxWords };
  return FACE_INDEX;
}

/** Known typefaces named in a line, longest match first at each position, at most three. */
function facesIn(line, idx) {
  const words = line.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const hits = [];
  for (let i = 0; i < words.length && hits.length < 3; i++) {
    for (let n = Math.min(idx.maxWords, words.length - i); n >= 1; n--) {
      const name = idx.byName.get(words.slice(i, i + n).join(' '));
      if (name) { if (!hits.includes(name)) hits.push(name); i += n - 1; break; }
    }
  }
  return hits;
}

// ---------- per-format readers ----------

function addColour(out, value, name, from, role) {
  if (typeof value !== 'string' && typeof value !== 'number') { out.rejected.push(`${from}${name ? ` ${name}` : ''}: ${value === null ? 'null' : typeof value}`); return; }
  const v = String(value).trim();
  if (!validColour(v)) { out.rejected.push(`${from}${name ? ` ${name}` : ''}: "${v.slice(0, 60)}"`); return; }
  out.colors.push({ value: v, name: typeof name === 'string' || typeof name === 'number' ? String(name).slice(0, 120) : '', from, ...(typeof role === 'string' ? { role } : {}) });
}

function addFont(out, family, name, from, role) {
  const c = cleanFont(family);
  if (!c) { if (family !== undefined && typeof family !== 'string') out.rejected.push(`${from}${name ? ` ${name}` : ''}: a font family that is ${family === null ? 'null' : typeof family}, not a name`); return; }
  out.fonts.push({ family: c, name: typeof name === 'string' ? name.slice(0, 120) : '', from, ...(typeof role === 'string' ? { role } : {}) });
}

function walkTokens(root, out) {
  // Iterative, with a depth limit: a deeply nested file cannot overflow the stack.
  const stack = [{ node: root, trail: [] }];
  let tooDeep = false;
  while (stack.length) {
    const { node, trail } = stack.pop();
    if (!node || typeof node !== 'object') continue;
    if (trail.length > MAX_DEPTH) { tooDeep = true; continue; }
    const type = node.$type ?? node.type;
    const value = node.$value ?? node.value;
    const name = trail.join('.');
    if (value !== undefined && value !== null) {
      if (type === 'color' || (typeof value === 'string' && isWholeColour(value))) addColour(out, value, name, 'tokens');
      else if (type === 'fontFamily' || type === 'fontFamilies' || /font-?famil/i.test(name)) { for (const f of [].concat(value)) addFont(out, f, name, 'tokens'); }
      else if (type === 'typography' && typeof value === 'object' && value.fontFamily !== undefined) addFont(out, [].concat(value.fontFamily)[0], name, 'tokens');
    } else if (type === 'fontFamily' || type === 'fontFamilies') out.rejected.push(`tokens ${name}: a font family with no value`);
    // Figma variables export: { variables: [{ name, resolvedType: 'COLOR', valuesByMode: { id: {r,g,b,a} } }] }
    if (node.resolvedType === 'COLOR' && node.valuesByMode && typeof node.valuesByMode === 'object') {
      const v = Object.values(node.valuesByMode)[0];
      const label = typeof node.name === 'string' ? node.name : name;
      if (v && ['r', 'g', 'b'].every((k) => typeof v[k] === 'number' && Number.isFinite(v[k]))) {
        out.colors.push({ value: '#' + [v.r, v.g, v.b].map((x) => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0')).join(''), name: label, from: 'figma variables' });
      } else out.rejected.push(`figma variables ${label}: r, g and b are not all numbers`);
    }
    const kids = Object.entries(node).filter(([k, v]) => !k.startsWith('$') && k !== 'value' && v && typeof v === 'object');
    for (let i = kids.length - 1; i >= 0; i--) stack.push({ node: kids[i][1], trail: [...trail, kids[i][0]] });
  }
  if (tooDeep) out.warnings.push(`Tokens nested deeper than ${MAX_DEPTH} levels were skipped.`);
}

/** CSS, SCSS and LESS: colours and fonts only from declarations (property: value), never from selectors or comments. */
function readCSS(text, out) {
  const src = stripUrls(stripSpans(stripSpans(text, '/*', '*/'), '<!--', '-->'));
  let start = 0;
  for (let i = 0; i <= src.length; i++) {
    const ch = src[i];
    if (i < src.length && ch !== '{' && ch !== '}' && ch !== ';') continue;
    const seg = src.slice(start, i);
    start = i + 1;
    if (ch === '{') continue; // a selector or an at-rule prelude: #bad { } is an id, not a colour
    const colon = seg.indexOf(':');
    if (colon < 0) continue;
    const prop = seg.slice(0, colon).trim();
    if (!prop || prop.length > 200 || !/^(?:--|[$@])?[\w-]+$/.test(prop)) continue;
    const value = seg.slice(colon + 1).trim().replace(/\s*!important$/i, '');
    if (!value || value.length > MAX_LINE) continue;
    const isVar = /^(?:--|[$@])/.test(prop);
    const varName = prop.replace(/^(?:--|[$@])/, '');
    if (isVar && isWholeColour(value)) { addColour(out, value, varName, 'css variable'); continue; }
    if (isVar && /font/i.test(varName)) { addFont(out, value, varName, 'css variable'); continue; }
    if (/^font-family$/i.test(prop)) { addFont(out, value, '', 'css'); continue; }
    if (/^font$/i.test(prop)) continue;
    for (const m of value.matchAll(COLOR_RE)) addColour(out, m[0], '', 'css literal');
  }
}

/** HTML and SVG: <style> blocks, style="" attributes and colour attributes (fill, stroke, ...). */
function readHTML(text, out) {
  const src = stripSpans(text, '<!--', '-->');
  const lower = src.toLowerCase();
  let rest = '', i = 0;
  for (;;) { // <style ...> ... </style>, found by indexOf
    const a = lower.indexOf('<style', i);
    if (a < 0) { rest += src.slice(i); break; }
    rest += src.slice(i, a);
    const gt = lower.indexOf('>', a);
    if (gt < 0) break;
    const end = lower.indexOf('</style>', gt);
    readCSS(src.slice(gt + 1, end < 0 ? src.length : end), out);
    if (end < 0) break;
    i = end + 8;
  }
  for (const m of rest.matchAll(/\bstyle\s{0,10}=\s{0,10}(?:"([^"<>]{0,2000})"|'([^'<>]{0,2000})')/gi)) readCSS(m[1] ?? m[2], out);
  for (const m of rest.matchAll(/\b(fill|stroke|stop-color|flood-color|lighting-color|color|bgcolor)\s{0,10}=\s{0,10}["']([^"'<>]{0,80})["']/gi)) {
    const v = m[2].trim();
    if (v && v !== 'none' && v !== 'currentColor' && isWholeColour(v)) addColour(out, v, m[1], 'html attribute');
  }
}

const COLOUR_LINE = /\b(colou?rs?|hex|palette|swatch|tint|shade|rgb|hsl)\b/i;

/** Markdown, plain text, CSV and TSV. */
function readText(text, out) {
  const idx = faceIndex();
  let longLines = 0;
  for (let line of stripSpans(text, '<!--', '-->').split(/\r?\n/)) {
    if (line.length > MAX_LINE) { longLines++; line = line.slice(0, MAX_LINE); }
    // Markdown link targets and url() hold fragments like #top, never brand colours.
    const scan = stripUrls(line.replace(/\]\([^()]{0,300}\)/g, '] '));
    const cells = splitCells(scan);
    const colourLine = COLOUR_LINE.test(scan);
    for (const m of scan.matchAll(COLOR_RE)) {
      // "#123" in prose is an issue or ticket number. Read an all-digit #rgb only on a colour line, alone in its
      // cell, or straight after a colon ("Grey: #333").
      if (/^#\d{3}$/.test(m[0]) && !colourLine && !cells.includes(m[0]) && !/:\s{0,3}$/.test(scan.slice(Math.max(0, m.index - 4), m.index))) continue;
      const label = cells.filter((c) => !c.match(COLOR_RE) && !/^[\d.%\s]+$/.test(c)).join(' ').replace(/[#*_`>-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
      addColour(out, m[0], label, 'text');
    }
    if (/font|typeface|type ?face|typography|headline|heading|body/i.test(line)) {
      const hits = facesIn(line, idx);
      for (const f of hits) out.fonts.push({ family: f, name: line.trim().slice(0, 60), from: 'text' });
      if (!hits.length) {
        const k = line.search(/font|typeface/i);
        const colon = k < 0 ? -1 : line.indexOf(':', k);
        const m = colon < 0 ? null : line.slice(colon + 1, colon + 1 + 120).match(/^\s*["']?([A-Z][\w ]{2,40}?)["']?\s*(?:[,(;]|$)/i);
        if (m) out.fonts.push({ family: m[1].trim(), name: line.trim().slice(0, 60), from: 'text (unrecognised name)' });
      }
    }
  }
  if (longLines) out.warnings.push(`${longLines} line${longLines > 1 ? 's were' : ' was'} longer than ${MAX_LINE} characters; only the first ${MAX_LINE} characters of each were read.`);
}

/** A file already in brand.json shape: check each entry, keep the good ones, report the rest. */
function readBrandJson(json, out) {
  const colors = Array.isArray(json.colors) ? json.colors : [];
  const fonts = Array.isArray(json.fonts) ? json.fonts : [];
  if (json.colors !== undefined && !Array.isArray(json.colors)) out.rejected.push('brand.json "colors" is not a list');
  if (json.fonts !== undefined && !Array.isArray(json.fonts)) out.rejected.push('brand.json "fonts" is not a list');
  colors.forEach((c, i) => {
    if (typeof c === 'string') addColour(out, c, '', 'brand.json');
    else if (c && typeof c === 'object' && (typeof (c.hex ?? c.value) === 'string' || typeof (c.hex ?? c.value) === 'number')) addColour(out, c.hex ?? c.value, c.name ?? '', 'brand.json', c.role);
    else if (c && typeof c === 'object') out.rejected.push(`brand.json colour ${i + 1}: no hex value`);
    else out.rejected.push(`brand.json colour ${i + 1}: ${c === null ? 'null' : typeof c}`);
  });
  fonts.forEach((t, i) => {
    if (typeof t === 'string') addFont(out, t, '', 'brand.json');
    else if (t && typeof t === 'object' && typeof t.family === 'string') addFont(out, t.family, typeof t.name === 'string' ? t.name : '', 'brand.json', t.role);
    else out.rejected.push(`brand.json font ${i + 1}: no family name`);
  });
}

export function readFiles(files) {
  if (!Array.isArray(files) || !files.length) throw new BrandError('BRAND_E_ARG', 'Give one or more brand files.', 'For example: brand-read tokens.json brand.css guidelines.md > brand.json');
  const out = { colors: [], fonts: [], rejected: [], warnings: [] };
  for (const f of files) {
    let text;
    try {
      const size = fs.statSync(f).size;
      if (size > MAX_BYTES) throw new BrandError('BRAND_E_SIZE', `${path.basename(f)} is ${(size / 1048576).toFixed(1)} MB, over the ${MAX_BYTES / 1048576} MB limit.`, 'A brand file is small. Keep the part with the colours and fonts (the tokens, the variables, the colour page) and read that.');
      text = fs.readFileSync(f, 'utf8');
    } catch (err) {
      if (err instanceof BrandError) throw err;
      throw new BrandError('BRAND_E_READ', `Could not read ${f}.`, err.code || err.message);
    }
    const ext = path.extname(f).toLowerCase();
    if (ext === '.json') {
      let json;
      try { json = JSON.parse(text); } catch (err) { throw new BrandError('BRAND_E_JSON', `${f} is not valid JSON.`, err.message); }
      if (!json || typeof json !== 'object') { out.warnings.push(`${path.basename(f)} holds ${json === null ? 'null' : `a ${typeof json}`}, not tokens or a brand; nothing was read from it.`); continue; }
      if (!Array.isArray(json) && (Array.isArray(json.colors) || Array.isArray(json.fonts))) readBrandJson(json, out); // already a brand.json
      else walkTokens(json, out);
    } else if (['.css', '.scss', '.sass', '.less'].includes(ext)) readCSS(text, out);
    else if (['.html', '.htm', '.svg'].includes(ext)) readHTML(text, out);
    else if (['.md', '.markdown', '.txt', '.csv', '.tsv', '.text'].includes(ext)) readText(text, out);
    else throw new BrandError('BRAND_E_FORMAT', `${path.basename(f)}: this tool does not read ${ext || 'files without an extension'}.`, 'For PDF, images, slides, Google Docs, websites or Figma, the agent reads them and writes brand.json itself (references/brand-intake.md). Spreadsheets: export as CSV first.');
  }
  return consolidate(out, files);
}

function consolidate(out, files) {
  const colors = new Map();
  for (const c of out.colors) {
    const key = normHex(c.value);
    const prev = colors.get(key) || { hex: key, name: '', role: undefined, count: 0, from: new Set() };
    prev.count++;
    prev.from.add(c.from);
    if (!prev.name && c.name) prev.name = c.name;
    // Guess from the token's own name first (color.brand.sand is a sand, not an accent), then its parent.
    const segs = String(c.name || '').split(/[.\/_-]/).filter(Boolean);
    prev.role = prev.role || c.role || guess(ROLE_WORDS, segs.at(-1) || '') || guess(ROLE_WORDS, segs.at(-2) || '') || (segs.length < 2 ? guess(ROLE_WORDS, c.name || '') : undefined);
    colors.set(key, prev);
  }
  const fonts = new Map();
  for (const f of out.fonts) {
    const key = f.family.toLowerCase();
    const prev = fonts.get(key) || { family: f.family, role: undefined, count: 0 };
    prev.count++;
    prev.role = prev.role || f.role || guess(FONT_ROLE, f.name || '');
    fonts.set(key, prev);
  }
  // Named, role-tagged and frequent colours first; one-off literals from CSS last.
  const cs = [...colors.values()].sort((a, b) => (b.role ? 1 : 0) - (a.role ? 1 : 0) || b.count - a.count)
    .map((c) => ({ hex: c.hex, ...(c.name ? { name: c.name } : {}), ...(c.role ? { role: c.role } : {}), seen: c.count, from: [...c.from].join(', ') }));
  const fs2 = [...fonts.values()].sort((a, b) => b.count - a.count).map((f) => ({ family: f.family, ...(f.role ? { role: f.role } : {}), seen: f.count }));
  const warnings = [...new Set(out.warnings)];
  if (out.rejected.length) {
    const shown = out.rejected.slice(0, MAX_WARN_LIST).join('; ');
    warnings.push(`Skipped ${out.rejected.length} value${out.rejected.length > 1 ? 's that are' : ' that is'} not a valid colour or font: ${shown}${out.rejected.length > MAX_WARN_LIST ? `; and ${out.rejected.length - MAX_WARN_LIST} more` : ''}.`);
  }
  if (!cs.length) warnings.push('No colours found. Check the files, or write the colours into brand.json by hand.');
  if (!fs2.length) warnings.push('No fonts found. Add them to brand.json by hand if the guide names them.');
  if (cs.length > 24) warnings.push(`${cs.length} distinct colours found: a stylesheet often carries one-off values. Keep the brand's named colours and delete the rest before weaving.`);
  return { name: '', colors: cs, fonts: fs2, mood: [], rules: [], sources: files.map((f) => path.basename(f)), warnings };
}

// Run as a CLI only when this file is the entry point. Compare real paths: skills folders are often symlinks
// (and macOS temp folders sit behind /var -> /private/var), so plain path comparison would silently skip the CLI.
const isEntry = () => { try { return Boolean(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } };
if (isEntry()) {
  const argv = process.argv.slice(2);
  if (!argv.length || argv[0] === '--help') {
    process.stdout.write('brand-read <files...> [--name "Brand"] > brand.json\n  Reads tokens JSON, CSS/SCSS/LESS, Markdown/TXT, CSV/TSV, HTML and SVG. Prints brand.json to stdout.\n');
  } else {
    try {
      const named = argv.indexOf('--name');
      const files = argv.filter((a, i) => !a.startsWith('--') && !(named > -1 && i === named + 1));
      const b = readFiles(files);
      if (named > -1) b.name = argv[named + 1] || '';
      process.stdout.write(JSON.stringify(b, null, 2) + '\n');
    } catch (err) {
      const e = err instanceof BrandError ? err : new BrandError('BRAND_E_INTERNAL', 'brand-read failed unexpectedly.', `${err?.name || 'Error'}: ${err?.message || err}`);
      process.stderr.write(`error ${e.code}: ${e.message}\n  ${e.detail || ''}\n`);
      process.exit(2);
    }
  }
}
