#!/usr/bin/env node
// type-pair: justified type pairings, script coverage and type scales over ../data/typefaces.json.
// Read-only. No dependencies, no network, no child processes, no writes. Node 18 or later.
// Imported by other skills (the design-styles brand connector): keep the exported signatures stable.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Lookups by user-supplied keys go through own(), so "constructor" or "__proto__" never reach Object.prototype.
const own = (o, k) => (o && typeof k === 'string' && Object.hasOwn(o, k) ? o[k] : undefined);

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(HERE, '..', 'data');
const STYLES = path.join(HERE, '..', '..', 'design-styles', 'data', 'styles.json');

export const CLASSES = ['humanist-sans', 'geometric-sans', 'grotesque-sans', 'neo-grotesque-sans', 'rounded-sans', 'condensed-sans', 'old-style-serif', 'transitional-serif', 'didone', 'slab', 'glyphic', 'script', 'blackletter', 'mono', 'display'];
export const OVERUSED = ['Inter', 'Roboto', 'Poppins', 'Montserrat', 'Open Sans', 'Lato', 'Space Grotesk'];
const ROLES = ['display', 'body', 'mono'];
const SOURCES = ['google', 'fontshare', 'fontsource', 'adobe', 'foundry'];
const NOT_BODY = new Set(['script', 'blackletter', 'display', 'glyphic']);
const SERIFS = new Set(['old-style-serif', 'transitional-serif', 'didone', 'slab', 'glyphic']);

export class TypePairError extends Error {
  constructor(code, message, detail) {
    super(message);
    this.code = code;
    this.detail = detail;
  }
}
const fail = (code, message, detail) => {
  throw new TypePairError(code, message, detail);
};

// ---------- the class compatibility matrix (design judgement; see references/pairing.md) ----------
// How well two classes pair in contrasting roles, 0-100. Symmetric. Same-class pairs are low on purpose.
const MATRIX_ROWS = {
  'humanist-sans':      { 'humanist-sans': 25, 'geometric-sans': 45, 'grotesque-sans': 40, 'neo-grotesque-sans': 40, 'rounded-sans': 45, 'condensed-sans': 65, 'old-style-serif': 90, 'transitional-serif': 80, didone: 70, slab: 75, glyphic: 80, script: 65, blackletter: 55, mono: 70, display: 70 },
  'geometric-sans':     { 'geometric-sans': 25, 'grotesque-sans': 50, 'neo-grotesque-sans': 45, 'rounded-sans': 40, 'condensed-sans': 60, 'old-style-serif': 80, 'transitional-serif': 75, didone: 85, slab: 70, glyphic: 70, script: 70, blackletter: 50, mono: 70, display: 65 },
  'grotesque-sans':     { 'grotesque-sans': 25, 'neo-grotesque-sans': 30, 'rounded-sans': 40, 'condensed-sans': 60, 'old-style-serif': 80, 'transitional-serif': 85, didone: 80, slab: 75, glyphic: 65, script: 65, blackletter: 60, mono: 75, display: 70 },
  'neo-grotesque-sans': { 'neo-grotesque-sans': 25, 'rounded-sans': 40, 'condensed-sans': 60, 'old-style-serif': 75, 'transitional-serif': 85, didone: 85, slab: 70, glyphic: 65, script: 70, blackletter: 60, mono: 75, display: 75 },
  'rounded-sans':       { 'rounded-sans': 20, 'condensed-sans': 45, 'old-style-serif': 55, 'transitional-serif': 50, didone: 45, slab: 55, glyphic: 45, script: 50, blackletter: 30, mono: 60, display: 55 },
  'condensed-sans':     { 'condensed-sans': 20, 'old-style-serif': 70, 'transitional-serif': 75, didone: 70, slab: 70, glyphic: 55, script: 60, blackletter: 50, mono: 65, display: 55 },
  'old-style-serif':    { 'old-style-serif': 25, 'transitional-serif': 45, didone: 55, slab: 45, glyphic: 65, script: 70, blackletter: 65, mono: 75, display: 70 },
  'transitional-serif': { 'transitional-serif': 25, didone: 40, slab: 45, glyphic: 60, script: 70, blackletter: 60, mono: 75, display: 70 },
  didone:               { didone: 20, slab: 40, glyphic: 50, script: 60, blackletter: 50, mono: 70, display: 50 },
  slab:                 { slab: 20, glyphic: 45, script: 55, blackletter: 50, mono: 70, display: 60 },
  glyphic:              { glyphic: 15, script: 55, blackletter: 45, mono: 60, display: 50 },
  script:               { script: 5, blackletter: 5, mono: 40, display: 15 },
  blackletter:          { blackletter: 5, mono: 45, display: 15 },
  mono:                 { mono: 20, display: 60 },
  display:              { display: 10 },
};
export const MATRIX = {};
for (const a of CLASSES) MATRIX[a] = {};
for (const [a, row] of Object.entries(MATRIX_ROWS)) for (const [b, v] of Object.entries(row)) MATRIX[a][b] = MATRIX[b][a] = v;

// How strongly a class wants the display role; decides orientation when roles are not given.
const DISPLAYNESS = { display: 10, script: 10, blackletter: 10, glyphic: 9, didone: 8, 'condensed-sans': 7, slab: 6, 'geometric-sans': 5, 'rounded-sans': 5, 'old-style-serif': 4, 'grotesque-sans': 4, 'transitional-serif': 3, 'neo-grotesque-sans': 3, 'humanist-sans': 2, mono: 0 };

// Superfamily prefixes: members share skeleton, metrics and intent, so they pair across roles and scripts.
const SUPERFAMILIES = ['Noto Sans', 'Noto Serif', 'Noto', 'IBM Plex', 'Source', 'Anek', 'Mukta', 'Hind', 'Tiro', 'Baloo', 'Fira', 'Roboto', 'Red Hat', 'PT', 'Libre', 'Alegreya', 'Merriweather', 'Zilla', 'Josefin', 'Barlow', 'Saira', 'Sofia Sans', 'Bespoke', 'Geist', 'Spline Sans', 'Monaspace', 'Iosevka', 'Overpass', 'Ubuntu', 'Zen', 'M PLUS', 'Nanum', 'Cormorant', 'Crimson', 'Playfair', 'Big Shoulders', 'Instrument', 'Inter', 'Atkinson Hyperlegible', 'Exo', 'Lexend', 'Kohinoor', 'Freight', 'Adelle', 'Tisa', 'Museo', 'Fedra', 'GT America', 'Tiempos', 'Söhne', 'Gotham', 'Pitagon', 'iA Writer', 'DejaVu', 'Open Sauce', 'Redaction', 'Lato', 'BIZ UD', 'Shippori', 'Cabin', 'Archivo', 'Work Sans', 'Kozuka', 'Space', 'DM', 'Bodoni', 'Literata', 'Spectral', 'Newsreader', 'Gowun', 'Clash', 'Satoshi', 'General Sans'];
SUPERFAMILIES.sort((a, b) => b.length - a.length);
const superKey = (family) => {
  const k = SUPERFAMILIES.find((p) => family === p || family.startsWith(`${p} `));
  return k ? k.replace(/^Noto (Sans|Serif)$/, 'Noto') : null;
};

// ---------- scripts ----------
const SCRIPT_ALIASES = {
  hindi: 'devanagari', marathi: 'devanagari', nepali: 'devanagari', sanskrit: 'devanagari', konkani: 'devanagari', maithili: 'devanagari', deva: 'devanagari',
  bangla: 'bengali', assamese: 'bengali', odia: 'oriya', punjabi: 'gurmukhi', urdu: 'arabic', persian: 'arabic', farsi: 'arabic',
  chinese: 'chinese-simplified', zh: 'chinese-simplified', 'zh-hans': 'chinese-simplified', 'zh-hant': 'chinese-traditional', ja: 'japanese', jp: 'japanese',
  ko: 'korean', hangul: 'korean', kr: 'korean', russian: 'cyrillic', ukrainian: 'cyrillic', sinhalese: 'sinhala', burmese: 'myanmar', amharic: 'ethiopic',
};
const SCRIPT_GROUPS = { cjk: ['chinese-simplified', 'japanese', 'korean'], indic: ['devanagari', 'bengali', 'tamil', 'telugu', 'kannada', 'malayalam', 'gujarati', 'gurmukhi', 'oriya'] };
export function expandScripts(list) {
  const raw = (Array.isArray(list) ? list : String(list || '').split(',')).map((s) => String(s).trim().toLowerCase()).filter(Boolean);
  const out = new Set(['latin']);
  for (const s of raw) for (const x of own(SCRIPT_GROUPS, s) || [own(SCRIPT_ALIASES, s) || s]) out.add(x);
  return [...out];
}
// The Noto family name for a script, used as the last-resort fallback.
const NOTO_NAME = { devanagari: 'Devanagari', bengali: 'Bengali', tamil: 'Tamil', telugu: 'Telugu', kannada: 'Kannada', malayalam: 'Malayalam', gujarati: 'Gujarati', gurmukhi: 'Gurmukhi', oriya: 'Oriya', hebrew: 'Hebrew', thai: 'Thai', khmer: 'Khmer', lao: 'Lao', myanmar: 'Myanmar', sinhala: 'Sinhala', ethiopic: 'Ethiopic', georgian: 'Georgian', armenian: 'Armenian', tibetan: 'Tibetan', japanese: 'JP', korean: 'KR', 'chinese-simplified': 'SC', 'chinese-traditional': 'TC', 'chinese-hongkong': 'HK' };
// System faces worth listing before the generic family in a CSS stack, per script.
const SYSTEM_STACK = {
  devanagari: ['"Kohinoor Devanagari"', '"Nirmala UI"', 'Mangal'], bengali: ['"Kohinoor Bangla"', '"Nirmala UI"', 'Vrinda'], tamil: ['"Tamil Sangam MN"', '"Nirmala UI"', 'Latha'],
  telugu: ['"Kohinoor Telugu"', '"Nirmala UI"', 'Gautami'], kannada: ['"Kannada Sangam MN"', '"Nirmala UI"', 'Tunga'], malayalam: ['"Malayalam Sangam MN"', '"Nirmala UI"', 'Kartika'],
  gujarati: ['"Kohinoor Gujarati"', '"Nirmala UI"', 'Shruti'], gurmukhi: ['"Gurmukhi MN"', '"Nirmala UI"', 'Raavi'], oriya: ['"Oriya Sangam MN"', '"Nirmala UI"', 'Kalinga'],
  arabic: ['"Geeza Pro"', '"Segoe UI"'], hebrew: ['"Arial Hebrew"', '"Segoe UI"'], thai: ['Thonburi', '"Leelawadee UI"'],
  japanese: ['"Hiragino Sans"', '"Yu Gothic"', 'Meiryo'], korean: ['"Apple SD Gothic Neo"', '"Malgun Gothic"'], 'chinese-simplified': ['"PingFang SC"', '"Microsoft YaHei"'], 'chinese-traditional': ['"PingFang TC"', '"Microsoft JhengHei"'],
};
const SYSTEM_STACK_SERIF = { japanese: ['"Hiragino Mincho ProN"', '"Yu Mincho"'], 'chinese-simplified': ['"Songti SC"', 'SimSun'], korean: ['AppleMyungjo', 'Batang'] };

// ---------- licences ----------
export const LICENCE_NOTES = {
  'OFL-1.1': 'SIL Open Font Licence: self-host, embed in apps and modify freely; do not sell the fonts on their own; a modified version must drop any Reserved Font Name.',
  'Apache-2.0': 'Apache 2.0: self-host, embed and modify freely; keep the licence notice.',
  'UFL-1.0': 'Ubuntu Font Licence: free use and embedding; modified versions must be renamed.',
  'ITF-FFL': 'ITF Free Font Licence (Fontshare): free for personal and commercial work, but not open source; do not redistribute, resell or modify the files, so check it before bundling them in an app, a template or a public repository.',
  'adobe-cc': 'Adobe Fonts licence: needs an active Creative Cloud plan; web use only through an Adobe-hosted web project, no self-hosting; app embedding and broadcast are not covered; fonts stop working when the plan ends.',
  commercial: 'Commercial licence: buy the right licence for each use (desktop, web traffic, app embedding, broadcast); web and app rights are usually separate.',
};
const OPEN = new Set(['OFL-1.1', 'Apache-2.0', 'UFL-1.0', 'MIT', 'CC0-1.0', 'Unlicense']);

// ---------- loading ----------
export const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKC').replace(/["'’]/g, '').replace(/\s+/g, ' ').trim();
let cache = null;

const readJson = (file, what) => {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (err) {
    fail('TYPE_E_DATA', `Could not read the ${what} at ${file}.`, err.code === 'ENOENT' ? 'The file is missing. Rebuild it with scripts/build-typefaces.mjs or reinstall the skill.' : err.message);
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    fail('TYPE_E_DATA', `The ${what} at ${file} is not valid JSON.`, err.message);
  }
};

export function load(dir = DATA_DIR) {
  if (dir === DATA_DIR && cache) return cache;
  const faces = readJson(path.join(dir, 'typefaces.json'), 'typeface data');
  const classes = readJson(path.join(dir, 'classes.json'), 'class data');
  const commercialDoc = readJson(path.join(dir, 'commercial-alternatives.json'), 'commercial alternatives');
  if (!Array.isArray(faces) || !faces.length) fail('TYPE_E_DATA', `The typeface data in ${dir} is empty.`, 'Rebuild it with scripts/build-typefaces.mjs.');
  const commercial = commercialDoc.faces || {};
  const byName = new Map();
  for (const f of faces) {
    if (!f.free && commercial[f.family]) f.free_alternatives = commercial[f.family].free_alternatives;
    byName.set(norm(f.family), f);
  }
  const aliases = new Map();
  for (const [a, b] of Object.entries({ ...(classes.aliases || {}), ...(commercialDoc.aliases || {}) })) aliases.set(norm(a), b);
  const commercialByName = new Map(Object.entries(commercial).map(([k, v]) => [norm(k), { name: k, ...v }]));
  const bySuper = new Map();
  for (const f of faces) {
    const k = superKey(f.family);
    if (k) (bySuper.get(k) || bySuper.set(k, []).get(k)).push(f);
  }
  const g = { faces, byName, classes, commercial, aliases, commercialByName, bySuper, dir };
  if (dir === DATA_DIR) cache = g;
  return g;
}
const G = (g) => g || load();

// ---------- lookup ----------
export function classify(name, g) {
  g = G(g);
  const tryName = (n) => {
    const k = norm(n);
    if (g.byName.has(k)) return g.byName.get(k);
    if (g.aliases.has(k)) {
      const to = g.aliases.get(k);
      return g.byName.get(norm(to)) || (g.commercialByName.has(norm(to)) ? commercialRecord(g.commercialByName.get(norm(to))) : null);
    }
    if (g.commercialByName.has(k)) return commercialRecord(g.commercialByName.get(k));
    return null;
  };
  if (!String(name ?? '').trim()) return null;
  const bare = String(name).replace(/\s*\([^)]*\)\s*$/, '').trim();
  return tryName(name) || tryName(bare) || tryName(bare.replace(/\s+(italic|regular|bold|light|medium|book|roman|pro|std|variable|vf)$/i, '')) || null;
}

const CATEGORY_OF = (cls) => (cls === 'mono' ? 'mono' : cls === 'script' ? 'handwriting' : cls === 'display' || cls === 'blackletter' ? 'display' : SERIFS.has(cls) ? 'serif' : 'sans');
function commercialRecord(m) {
  return {
    family: m.name, category: CATEGORY_OF(m.class), class: m.class, curated: true, scripts: null, weights: null, italic: null, axes: [], designers: [], popularity: null,
    source: m.kind === 'adobe' ? 'adobe' : m.kind === 'system' ? 'system' : m.kind === 'open' ? 'other' : 'foundry',
    license: m.kind === 'adobe' ? 'adobe-cc' : m.kind === 'open' ? 'open' : m.kind === 'system' ? 'system' : 'commercial', free: m.kind === 'open', url: null,
    free_alternatives: m.free_alternatives, note: m.note, mapping: true,
  };
}

function resolveFace(name, g) {
  if (name && typeof name === 'object' && name.family && name.class) return name;
  const r = classify(name, g);
  if (r) return r;
  const q = norm(name);
  const near = G(g).faces.filter((f) => norm(f.family).includes(q) || (q.length > 3 && norm(f.family).startsWith(q.slice(0, 4)))).sort((a, b) => (a.popularity ?? 9999) - (b.popularity ?? 9999)).slice(0, 5).map((f) => f.family);
  fail('TYPE_E_FAMILY', `No typeface called "${name}".`, near.length ? `Did you mean ${near.join(', ')}? Check spelling; names match the font library's family name.` : 'Try: type-pair find --class <class>, or give the brand font with its exact family name.');
}

export const bodyCapable = (f) => !NOT_BODY.has(f.class) && f.category !== 'display' && f.category !== 'handwriting';
const covers = (f, s) => (f.scripts == null ? 'unknown' : f.scripts.includes(s) ? 'native' : 'missing');

// A matched partner: a member of the same superfamily (Anek Latin -> Anek Devanagari), else a face by the same designer.
export function findPartner(face, script, g) {
  g = G(g);
  const k = superKey(face.family);
  const same = (k ? g.bySuper.get(k) || [] : []).filter((f) => f.family !== face.family && f.scripts?.includes(script));
  if (same.length) {
    same.sort((a, b) => (b.class === face.class) - (a.class === face.class) || (b.category === face.category) - (a.category === face.category) || (a.popularity ?? 9999) - (b.popularity ?? 9999));
    return { family: same[0].family, matched: true, how: 'superfamily' };
  }
  if (face.designers?.length) {
    const by = g.faces.filter((f) => f.family !== face.family && f.scripts?.includes(script) && f.designers?.some((d) => face.designers.includes(d)) && bodyCapable(f) === bodyCapable(face));
    if (by.length) {
      by.sort((a, b) => (b.class === face.class) - (a.class === face.class) || (a.popularity ?? 9999) - (b.popularity ?? 9999));
      return { family: by[0].family, matched: true, how: 'designer' };
    }
  }
  const serif = SERIFS.has(face.class);
  const name = own(NOTO_NAME, script);
  const tries = name ? [`Noto ${serif ? 'Serif' : 'Sans'} ${name}`, `Noto Sans ${name}`, script === 'arabic' ? (serif ? 'Noto Naskh Arabic' : 'Noto Sans Arabic') : null] : [serif ? 'Noto Serif' : 'Noto Sans'];
  for (const t of tries.filter(Boolean)) {
    const f = g.byName.get(norm(t));
    if (f?.scripts?.includes(script)) return { family: f.family, matched: false, how: 'fallback' };
  }
  const any = g.faces.filter((f) => f.scripts?.includes(script) && bodyCapable(f)).sort((a, b) => (a.popularity ?? 9999) - (b.popularity ?? 9999))[0];
  return any ? { family: any.family, matched: false, how: 'fallback' } : null;
}

// ---------- scoring ----------
const roleRank = (r) => ROLES.indexOf(r);
const isOverused = (f, brand) => OVERUSED.includes(f.family) && !brand.includes(norm(f.family));

export function pairScore(a, b, { roleA, roleB, scripts, brand = [] } = {}, g) {
  g = G(g);
  for (const r of [roleA, roleB]) if (r != null && !ROLES.includes(r)) fail('TYPE_E_USAGE', `Unknown role "${r}".`, `Roles are ${ROLES.join(', ')}.`);
  const fa = resolveFace(a, g);
  const fb = resolveFace(b, g);
  const brandN = brand.map(norm);
  let ra = roleA;
  let rb = roleB;
  if (!ra && !rb) {
    const da = (own(DISPLAYNESS, fa.class) ?? 3) + (['display', 'handwriting'].includes(fa.category) ? 3 : 0);
    const db = (own(DISPLAYNESS, fb.class) ?? 3) + (['display', 'handwriting'].includes(fb.category) ? 3 : 0);
    [ra, rb] = da > db || (da === db && fa.family.localeCompare(fb.family) <= 0) ? ['display', 'body'] : ['body', 'display'];
  } else if (!ra) ra = rb === 'display' ? 'body' : 'display';
  else if (!rb) rb = ra === 'display' ? 'body' : 'display';
  // Canonical order so pairScore(a, b, A, B) equals pairScore(b, a, B, A).
  let pair = [{ f: fa, role: ra }, { f: fb, role: rb }];
  pair.sort((x, y) => roleRank(x.role) - roleRank(y.role) || x.f.family.localeCompare(y.f.family));
  const [p1, p2] = pair;
  const reasons = [];
  const warnings = [];
  const partners = [];
  const sameFamily = p1.f.family === p2.f.family;
  const k1 = superKey(p1.f.family);
  const sameSuper = !sameFamily && k1 && k1 === superKey(p2.f.family);
  let score;
  if (sameFamily) {
    score = 55;
    reasons.push(`${p1.f.family} in both roles: one family keeps everything coherent, so contrast must come from size, weight and case.`);
  } else {
    score = own(own(MATRIX, p1.f.class), p2.f.class) ?? 40;
    reasons.push(`${p1.f.family} (${p1.f.class}, ${p1.role}) with ${p2.f.family} (${p2.f.class}, ${p2.role}): class pairing ${score}/100 in the compatibility matrix.`);
    if (p1.f.class === p2.f.class && !sameSuper) {
      score -= 20;
      warnings.push(`Both faces are ${p1.f.class} from different families: too alike to contrast, too different to match. Use one family, or change the class of one role.`);
    }
  }
  if (sameSuper) {
    score += 15;
    reasons.push(`${p1.f.family} and ${p2.f.family} belong to the ${k1} superfamily: shared skeleton and metrics.`);
  } else if (!sameFamily && p1.f.designers?.some((d) => p2.f.designers?.includes(d))) {
    score += 8;
    reasons.push(`Shared designer (${p1.f.designers.find((d) => p2.f.designers.includes(d))}): the two faces come from one hand.`);
  }
  for (const { f, role } of pair) {
    if (role === 'body') {
      if (!bodyCapable(f)) {
        score -= 40;
        warnings.push(`${f.family} is a ${f.class === 'display' ? 'display' : f.class} face: never set body text in it.`);
      } else if ((f.class === 'didone' || /\b(display|headline|poster)\b/i.test(f.family)) && !f.axes?.some((x) => x.startsWith('opsz'))) {
        score -= 15;
        warnings.push(`${f.family} is drawn for large sizes (${f.class === 'didone' ? 'hairline contrast' : 'a display cut'}); its thin strokes break up at body sizes. Keep it for headings or use a text cut.`);
      } else if (f.class === 'mono') {
        score -= 10;
        warnings.push(`${f.family} is monospaced: as body text it suits code-heavy documentation only.`);
      }
      if (f.weights == null) warnings.push(`Weights of ${f.family} are not in the data: confirm at least four (regular, italic, medium or semibold, bold) before using it for body text.`);
      else if (f.weights.length < 4) {
        score -= 15;
        warnings.push(`${f.family} has ${f.weights.length} weight${f.weights.length === 1 ? '' : 's'}; body text needs at least 4.`);
      } else if (f.weights.length >= 6) {
        score += 3;
        reasons.push(`${f.family} has ${f.weights.length} weights, enough for a full text hierarchy.`);
      }
      if (f.italic === false) {
        score -= 6;
        warnings.push(`${f.family} has no true italic; browsers will slant the roman, which reads poorly.`);
      }
      if (f.axes?.some((x) => x.startsWith('wght'))) {
        score += 2;
        reasons.push(`${f.family} is variable on weight: one file serves every weight.`);
      }
    }
    if (role === 'mono' && f.class !== 'mono') warnings.push(`${f.family} is not monospaced; the utility role needs a mono face for code and tabular data.`);
    if (!f.curated) warnings.push(`The class of ${f.family} (${f.class}) is inferred from its category, not curated; check it by eye.`);
    if (isOverused(f, brandN)) {
      score -= 10;
      warnings.push(`${f.family} is overused as a default; it reads as no decision. Fine when a brand requires it (pass it as the anchor or brand).`);
    }
    if (!f.free) warnings.push(`${f.family} is paid (${f.license}). ${own(LICENCE_NOTES, f.license) || ''}${f.free_alternatives?.length ? ` Closest free relatives: ${f.free_alternatives.join(', ')}.` : ''}`.trim());
    else if (!OPEN.has(f.license) && own(LICENCE_NOTES, f.license)) warnings.push(`${f.family}: ${own(LICENCE_NOTES, f.license)}`);
  }
  for (const s of expandScripts(scripts)) {
    for (const { f, role } of pair) {
      if (role === 'mono' && s !== 'latin') continue;
      const c = covers(f, s);
      if (c === 'native') {
        if (s !== 'latin') reasons.push(`${f.family} covers ${s} itself.`);
        continue;
      }
      if (c === 'unknown') {
        warnings.push(`Script coverage of ${f.family} is not in the data: confirm it sets ${s}, and that the licence includes that script.`);
        continue;
      }
      const p = findPartner(f, s, g);
      if (p?.matched) {
        score -= 3;
        partners.push({ script: s, for: f.family, family: p.family, matched: true });
        reasons.push(`${f.family} lacks ${s}; its matched partner ${p.family} (${p.how}) sets it.`);
      } else if (p) {
        score -= role === 'body' ? 12 : 6;
        partners.push({ script: s, for: f.family, family: p.family, matched: false });
        warnings.push(`${f.family} has no ${s} and no matched partner; fall back to ${p.family} and match x-height, weight and colour by eye.`);
      } else {
        score -= 25;
        warnings.push(`Nothing in the data sets ${s} for ${f.family}.`);
      }
    }
  }
  score = Math.max(0, Math.min(100, Math.round(score)));
  const roles = {};
  for (const { f, role } of pair) roles[role] = f.family;
  return { score, reasons, warnings, roles, partners };
}

// ---------- CSS stacks ----------
export function cssStack(face, { scripts, partners = [] } = {}) {
  const f = typeof face === 'string' ? resolveFace(face) : face;
  const q = (n) => (/^[a-z-]+$/i.test(n) && !/\s/.test(n) ? n : `"${n}"`);
  const out = [q(f.family)];
  for (const p of partners) if (p.for === f.family && !out.includes(q(p.family))) out.push(q(p.family));
  if (f.free_alternatives?.length && !f.free) out.push(q(f.free_alternatives[0]));
  const serif = SERIFS.has(f.class);
  for (const s of expandScripts(scripts)) for (const x of (serif && own(SYSTEM_STACK_SERIF, s)) || own(SYSTEM_STACK, s) || []) if (!out.includes(x)) out.push(x);
  const generic = f.class === 'mono' ? ['ui-monospace', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'] : f.class === 'script' ? ['cursive'] : serif ? ['ui-serif', 'Georgia', 'serif'] : f.class === 'rounded-sans' ? ['ui-rounded', 'system-ui', 'sans-serif'] : ['system-ui', 'sans-serif'];
  return [...out, ...generic].join(', ');
}

// ---------- briefs ----------
const HINTS = [
  { words: ['editorial', 'magazine', 'news', 'newspaper', 'journal', 'longform', 'blog'], display: ['didone', 'transitional-serif', 'old-style-serif'], body: ['transitional-serif', 'old-style-serif', 'humanist-sans'] },
  { words: ['luxury', 'fashion', 'beauty', 'perfume', 'jewellery', 'jewelry', 'couture', 'premium'], display: ['didone', 'glyphic'], body: ['geometric-sans', 'neo-grotesque-sans', 'humanist-sans'] },
  { words: ['book', 'literary', 'publishing', 'poetry', 'heritage', 'museum', 'history', 'archive', 'academic', 'university'], display: ['old-style-serif', 'glyphic', 'transitional-serif'], body: ['old-style-serif', 'transitional-serif'] },
  { words: ['tech', 'saas', 'developer', 'dashboard', 'data', 'ai', 'startup', 'fintech', 'software', 'product', 'app', 'platform', 'api'], display: ['grotesque-sans', 'neo-grotesque-sans', 'geometric-sans'], body: ['neo-grotesque-sans', 'grotesque-sans', 'humanist-sans'], mono: true },
  { words: ['government', 'civic', 'public', 'health', 'healthcare', 'medical', 'accessibility', 'accessible', 'education', 'school', 'nonprofit', 'charity', 'bank', 'banking', 'insurance'], display: ['humanist-sans', 'transitional-serif'], body: ['humanist-sans', 'neo-grotesque-sans'] },
  { words: ['kids', 'children', 'playful', 'toy', 'toys', 'game', 'games', 'friendly', 'fun'], display: ['rounded-sans', 'display', 'geometric-sans'], body: ['rounded-sans', 'humanist-sans', 'geometric-sans'] },
  { words: ['food', 'restaurant', 'cafe', 'craft', 'bakery', 'coffee', 'tea', 'handmade', 'artisan'], display: ['script', 'slab', 'old-style-serif'], body: ['humanist-sans', 'old-style-serif'] },
  { words: ['sport', 'sports', 'fitness', 'poster', 'festival', 'campaign', 'event', 'music', 'concert'], display: ['condensed-sans', 'display', 'slab'], body: ['grotesque-sans', 'neo-grotesque-sans'] },
  { words: ['wellness', 'calm', 'meditation', 'spa', 'yoga', 'mindfulness'], display: ['old-style-serif', 'transitional-serif', 'humanist-sans'], body: ['humanist-sans'] },
  { words: ['retro', 'vintage', 'nostalgic'], display: ['slab', 'display', 'script'], body: ['old-style-serif', 'grotesque-sans'] },
  { words: ['swiss', 'modernist', 'brutalist', 'minimal', 'minimalist'], display: ['neo-grotesque-sans', 'grotesque-sans'], body: ['neo-grotesque-sans', 'grotesque-sans'] },
  { words: ['code', 'terminal', 'docs', 'documentation'], display: ['grotesque-sans'], body: ['humanist-sans', 'neo-grotesque-sans'], mono: true },
];
const BRIEF_SCRIPTS = { india: 'devanagari', indian: 'devanagari', hindi: 'devanagari', marathi: 'devanagari', nepali: 'devanagari', bengali: 'bengali', bangla: 'bengali', tamil: 'tamil', telugu: 'telugu', kannada: 'kannada', malayalam: 'malayalam', gujarati: 'gujarati', punjabi: 'gurmukhi', arabic: 'arabic', urdu: 'arabic', japanese: 'japanese', japan: 'japanese', chinese: 'chinese-simplified', china: 'chinese-simplified', korean: 'korean', korea: 'korean', thai: 'thai', hebrew: 'hebrew', russian: 'cyrillic', greek: 'greek' };
export function readBrief(text) {
  const words = norm(text).replace(/[^a-z0-9 -]/g, ' ').split(/\s+/).filter(Boolean);
  const display = new Set();
  const body = new Set();
  const scripts = new Set();
  let mono = false;
  const matched = [];
  for (const h of HINTS) {
    if (!h.words.some((w) => words.includes(w))) continue;
    matched.push(h.words.find((w) => words.includes(w)));
    h.display.forEach((c) => display.add(c));
    h.body.forEach((c) => body.add(c));
    if (h.mono) mono = true;
  }
  for (const w of words) if (own(BRIEF_SCRIPTS, w)) scripts.add(own(BRIEF_SCRIPTS, w));
  return { display: [...display], body: [...body], scripts: [...scripts], mono, matched };
}

// ---------- styles (design-styles) ----------
const STYLE_ROLE = { display: 'display', lettering: 'display', secondary: 'display', script: 'display', body: 'body', 'body-latin': 'body' };
function readStyles(file) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (err) {
    fail('TYPE_E_DATA', `The design-styles data is not available at ${file}.`, err.code === 'ENOENT' ? 'type-pairing reads ../../design-styles/data/styles.json. Install the design-styles skill beside this one, or pass stylesFile.' : err.message);
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    fail('TYPE_E_DATA', `The design-styles data at ${file} is not valid JSON.`, err.message);
  }
}
function styleFaces(styleId, { stylesFile = STYLES } = {}, g) {
  g = G(g);
  const styles = readStyles(stylesFile);
  const q = norm(styleId);
  const s = styles.find((x) => x.id === styleId || norm(x.name) === q || (x.aka || []).some((a) => norm(a) === q));
  if (!s) {
    const near = styles.filter((x) => x.id.includes(q.replace(/ /g, '-')) || norm(x.name).includes(q)).slice(0, 5).map((x) => x.id);
    fail('TYPE_E_STYLE', `No style called "${styleId}".`, near.length ? `Did you mean ${near.join(', ')}?` : 'List styles with: node ../design-styles/scripts/style-graph.mjs list');
  }
  const typefaces = (s.values?.typefaces || []).map((t) => {
    const named = classify(t.name, g);
    const free = t.free_alternative ? classify(t.free_alternative, g) : null;
    return { name: t.name, role: own(STYLE_ROLE, t.role) || 'display', styleRole: t.role, note: t.note, named: named ? named.family : null, namedFree: named ? named.free : null, free_alternative: free ? free.family : t.free_alternative || null };
  });
  return { style: { id: s.id, name: s.name }, typefaces };
}

// ---------- suggest ----------
function passes(f, { free, sources }) {
  if (free === true && !f.free) return false;
  if (free === false && f.free) return false;
  if (sources?.length && !sources.includes(f.source)) return false;
  return true;
}
const rank = (f) => f.popularity ?? (f.curated ? 260 : 2000);

export function suggest({ anchor, role, style, stylesFile, brief, scripts, roles, avoid = [], free = true, sources, brand = [], limit = 8 } = {}, g) {
  g = G(g);
  if (free !== true && free !== false && free !== 'any' && free != null) fail('TYPE_E_USAGE', `free must be true, false or "any", not ${JSON.stringify(free)}.`);
  if (free == null) free = true;
  const filt = { free: free === 'any' ? null : free, sources };
  for (const s of sources || []) if (!SOURCES.includes(s)) fail('TYPE_E_USAGE', `Unknown source "${s}".`, `Sources are ${SOURCES.join(', ')}.`);
  roles = roles?.length ? roles : ['display', 'body'];
  for (const r of roles) if (!ROLES.includes(r)) fail('TYPE_E_USAGE', `Unknown role "${r}".`, `Roles are ${ROLES.join(', ')}.`);
  if (role != null && !['display', 'body'].includes(role)) fail('TYPE_E_USAGE', `The anchor role must be display or body, not "${role}".`);
  const hint = brief ? readBrief(brief) : { display: [], body: [], scripts: [], mono: false, matched: [] };
  const want = expandScripts([...(Array.isArray(scripts) ? scripts : String(scripts || '').split(',')), ...hint.scripts]);
  const avoidN = new Set(avoid.map(norm));
  const brandN = brand.map(norm);
  const a = anchor ? resolveFace(anchor, g) : null;
  if (a) brandN.push(norm(a.family));
  const styleBonus = new Map();
  let styleInfo = null;
  if (style) {
    styleInfo = styleFaces(style, { stylesFile }, g);
    for (const t of styleInfo.typefaces) {
      for (const n of [t.named, t.free_alternative]) {
        const f = n && classify(n, g);
        if (f && passes(f, filt)) styleBonus.set(`${t.role}:${f.family}`, t.role);
      }
    }
  }
  const base = g.faces.filter((f) => passes(f, filt) && !avoidN.has(norm(f.family)) && (f.curated || rank(f) <= 300) && !(a && f.family === a.family));
  const pref = (f, r) => {
    const cls = r === 'display' ? hint.display : hint.body;
    let p = rank(f);
    if (cls.includes(f.class)) p -= 400 - 60 * cls.indexOf(f.class);
    if (want.some((s) => s !== 'latin' && f.scripts?.includes(s))) p -= 300;
    if (styleBonus.has(`${r}:${f.family}`)) p -= 1000;
    return p;
  };
  const top = (list, r, n) => list.sort((x, y) => pref(x, r) - pref(y, r)).slice(0, n);
  const displayPool = top(base.filter((f) => f.class !== 'mono'), 'display', 60);
  const bodyPool = top(base.filter((f) => bodyCapable(f) && f.class !== 'mono' && (f.weights == null || f.weights.length >= 4)), 'body', 60);
  const pairs = [];
  // Faces a style names for itself (in any role) lead: a style's own pairing is evidence, the matrix is a default.
  const styleNamed = (f) => styleInfo && [...styleBonus.keys()].some((k) => k.endsWith(`:${f.family}`));
  const tryPair = (d, b) => {
    const own = styleNamed(d) && styleNamed(b);
    if (d.family === b.family) {
      // One family across roles is a real pairing when the style works that way (Swiss, Bauhaus, most modernism).
      if (!own || !bodyCapable(b)) return;
      pairs.push({ display: d.family, body: b.family, score: 96, _rank: 126, reasons: [`One family for every role, the way ${styleInfo.style.name} sets type: contrast comes from size and weight, not from a second face.`], warnings: [], partners: [], _d: d, _b: b });
      return;
    }
    const r = pairScore(d, b, { roleA: 'display', roleB: 'body', scripts: want, brand: brandN }, g);
    let score = r.score;
    const reasons = [...r.reasons];
    let warnings = r.warnings;
    if (own) {
      score = Math.max(score, 88);
      warnings = warnings.filter((w) => !/too alike/.test(w));
      reasons.unshift(`Both faces come from ${styleInfo.style.name}'s own type, so the pairing follows the style.`);
    }
    for (const [f, rr] of [[d, 'display'], [b, 'body']]) {
      if (styleBonus.has(`${rr}:${f.family}`) || (rr === 'body' && styleNamed(f) && bodyCapable(f))) {
        score += 12;
        reasons.push(`${f.family} is named by the style ${styleInfo.style.id}${styleBonus.has(`${rr}:${f.family}`) ? ` for the ${rr} role` : ''}.`);
      }
      const cls = rr === 'display' ? hint.display : hint.body;
      if (cls.includes(f.class)) {
        score += 4;
        reasons.push(`The brief (${hint.matched.join(', ')}) suits ${/^[aeiou]/.test(f.class) ? 'an' : 'a'} ${f.class} ${rr} face.`);
      }
    }
    pairs.push({ display: d.family, body: b.family, score: Math.min(100, score), _rank: score + (own ? 30 : 0), reasons, warnings, partners: r.partners, _d: d, _b: b });
  };
  if (a) {
    const asDisplay = role === 'display' || (!role && !bodyCapable(a)) || (!role && bodyCapable(a));
    const asBody = role === 'body' || (!role && bodyCapable(a));
    if (asDisplay && role !== 'body') for (const b of bodyPool) tryPair(a, b);
    if (asBody && role !== 'display') for (const d of displayPool) tryPair(d, a);
    if (role === 'body' && !bodyCapable(a)) pairs.forEach((p) => p.warnings.unshift(`${a.family} is not a body face; it is kept as the brand requires, but test long text carefully.`));
  } else {
    for (const d of displayPool.slice(0, 45)) for (const b of bodyPool.slice(0, 45)) tryPair(d, b);
    // Every combination of the style's own faces, including one family across both roles.
    if (styleInfo) {
      const own = [...new Set([...styleBonus.keys()].map((k) => k.split(':').slice(1).join(':')))].map((n) => classify(n, g)).filter((f) => f && !f.mapping && passes(f, filt));
      for (const d of own) for (const b of own) if (bodyCapable(b)) tryPair(d, b);
    }
  }
  // Rank on the uncapped score, so the style's own pairings and stronger pairs stay ahead of capped ties; drop repeats.
  pairs.sort((x, y) => (y._rank ?? y.score) - (x._rank ?? x.score) || y.score - x.score || x.display.localeCompare(y.display) || x.body.localeCompare(y.body));
  const seenPair = new Set();
  for (let i = 0; i < pairs.length; i++) { const k = `${pairs[i].display}|${pairs[i].body}`; if (seenPair.has(k)) pairs.splice(i--, 1); else seenPair.add(k); }
  const used = new Map();
  const out = [];
  for (const p of pairs) {
    const ok = [p._d, p._b].every((f) => (a && f.family === a.family) || (used.get(f.family) || 0) < 2);
    if (!ok) continue;
    for (const f of [p._d, p._b]) used.set(f.family, (used.get(f.family) || 0) + 1);
    out.push(p);
    if (out.length >= limit) break;
  }
  const wantMono = roles.includes('mono') || hint.mono;
  return out.map(({ _d, _b, _rank, ...p }) => {
    const res = { ...p };
    if (wantMono) {
      const m = pickMono(_b, _d, filt, avoidN, g);
      if (m) {
        res.mono = m.family;
        res.reasons.push(m.reason);
      }
    }
    const relatives = {};
    for (const f of [_d, _b, res.mono && classify(res.mono, g)].filter(Boolean)) if (!f.free && f.free_alternatives) relatives[f.family] = f.free_alternatives;
    if (Object.keys(relatives).length) res.relatives = relatives;
    res.css = { display: cssStack(_d, { scripts: want, partners: p.partners }), body: cssStack(_b, { scripts: want, partners: p.partners }) };
    if (res.mono) res.css.mono = cssStack(classify(res.mono, g));
    return res;
  });
}

function pickMono(body, display, filt, avoidN, g) {
  const monos = g.faces.filter((f) => f.class === 'mono' && passes(f, filt) && !avoidN.has(norm(f.family)) && f.weights?.length >= 2);
  for (const f of [body, display]) {
    const k = superKey(f.family);
    const m = k && monos.find((x) => superKey(x.family) === k);
    if (m) return { family: m.family, reason: `${m.family} is the mono member of the ${k} superfamily, so code matches the text.` };
  }
  const best = monos.filter((f) => f.curated && !OVERUSED.includes(f.family)).sort((x, y) => rank(x) - rank(y))[0];
  return best ? { family: best.family, reason: `${best.family} for code and tabular figures: a well-made mono with ${best.weights.length} weights.` } : null;
}

// ---------- scale ----------
export const RATIOS = { 'minor-second': 1.067, 'major-second': 1.125, 'minor-third': 1.2, 'major-third': 1.25, 'perfect-fourth': 1.333, 'augmented-fourth': 1.414, 'perfect-fifth': 1.5, golden: 1.618 };
const r2 = (n) => Math.round(n * 100) / 100;
const r4 = (n) => Math.round(n * 10000) / 10000;
function parseSteps(steps) {
  if (Array.isArray(steps)) return steps;
  const m = /^\s*(-?\d+)\s*\.\.\s*(-?\d+)\s*$/.exec(String(steps));
  if (!m) fail('TYPE_E_USAGE', `Bad steps "${steps}".`, 'Use a range like -2..6, or [low, high].');
  return [+m[1], +m[2]];
}
const parseRatio = (ratio) => (typeof ratio === 'string' && own(RATIOS, ratio) ? own(RATIOS, ratio) : Number(ratio));

export function scale({ base = 16, ratio = 1.25, steps = '-2..6', maxBase, maxRatio, minViewport = 360, maxViewport = 1280 } = {}) {
  const b = Number(base);
  const r = parseRatio(ratio);
  if (!Number.isFinite(b) || b <= 0 || b > 200) fail('TYPE_E_USAGE', `Bad base size ${base}.`, 'Give the body size in px, between 1 and 200 (usually 16-20).');
  if (!Number.isFinite(r) || r <= 1 || r > 3) fail('TYPE_E_USAGE', `Bad ratio ${ratio}.`, `Give a number above 1 and up to 3, or one of ${Object.keys(RATIOS).join(', ')}.`);
  const [lo, hi] = parseSteps(steps);
  if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo > hi || hi - lo > 24) fail('TYPE_E_USAGE', `Bad step range ${lo}..${hi}.`, 'Steps are whole numbers, low to high, at most 24 apart.');
  const fluid = maxBase != null || maxRatio != null;
  const mb = maxBase != null ? Number(maxBase) : b;
  const mr = maxRatio != null ? parseRatio(maxRatio) : r;
  if (fluid && (!Number.isFinite(mb) || mb <= 0 || !Number.isFinite(mr) || mr <= 1 || mr > 3)) fail('TYPE_E_USAGE', 'Bad fluid settings.', 'maxBase must be a positive px size and maxRatio above 1 and up to 3.');
  if (fluid && !(maxViewport > minViewport)) fail('TYPE_E_USAGE', 'maxViewport must be larger than minViewport.');
  const out = [];
  for (let n = lo; n <= hi; n++) {
    const px = b * r ** n;
    const row = { step: n, px: r2(px), rem: r4(px / 16), lineHeight: r2(Math.max(1.05, Math.min(1.55, 1.5 - 0.08 * n))) };
    if (fluid) {
      const big = mb * mr ** n;
      const [lo2, hi2] = px <= big ? [px, big] : [big, px];
      const slope = (big - px) / (maxViewport - minViewport);
      const intercept = px - slope * minViewport;
      row.maxPx = r2(big);
      row.clamp = `clamp(${r4(lo2 / 16)}rem, ${r4(intercept / 16)}rem + ${r4(slope * 100)}vw, ${r4(hi2 / 16)}rem)`;
    }
    out.push(row);
  }
  return { base: b, ratio: r, steps: out, measure: 'Body text: 45-75 characters per line (about 60-70ch); captions and sidebars 30-45.', note: 'rem assumes the browser default of 16px; never set the root size in px.' };
}

// ---------- style bridge ----------
export function forStyle(styleId, opts = {}, g) {
  g = G(g);
  if (!styleId) fail('TYPE_E_USAGE', 'Name a style id.', 'Example: type-pair for-style bauhaus');
  const info = styleFaces(styleId, opts, g);
  const filt = { free: opts.free === 'any' ? null : opts.free ?? true, sources: opts.sources };
  const candidates = { display: [], body: [] };
  for (const t of info.typefaces) {
    const usable = [t.named, t.free_alternative].map((n) => n && classify(n, g)).find((f) => f && passes(f, filt));
    if (usable && !candidates[t.role].includes(usable.family)) candidates[t.role].push(usable.family);
  }
  const suggestions = suggest({ ...opts, style: info.style.id, limit: opts.limit ?? 5 }, g);
  return { style: info.style, typefaces: info.typefaces, candidates, suggestions };
}

// ---------- info and find ----------
export function info(name, g) {
  g = G(g);
  const f = resolveFace(name, g);
  const partners = {};
  if (f.scripts) for (const s of ['devanagari', 'bengali', 'tamil', 'arabic', 'japanese', 'chinese-simplified', 'korean', 'thai']) if (!f.scripts.includes(s)) {
    const p = findPartner(f, s, g);
    if (p?.matched) partners[s] = p.family;
  }
  return { ...f, overused: OVERUSED.includes(f.family), bodyCapable: bodyCapable(f), licenceNote: own(LICENCE_NOTES, f.license) || null, matchedPartners: partners, css: cssStack(f, { scripts: f.scripts?.filter((s) => s !== 'latin').slice(0, 3) }) };
}

export function find({ cls, script, minWeights, italic, category, free = 'any', sources, limit = 25 } = {}, g) {
  g = G(g);
  if (cls && !CLASSES.includes(cls)) fail('TYPE_E_USAGE', `Unknown class "${cls}".`, `Classes are ${CLASSES.join(', ')}.`);
  if (minWeights != null && !(Number.isInteger(+minWeights) && +minWeights >= 1)) fail('TYPE_E_USAGE', `Bad --min-weights "${minWeights}".`, 'Give a whole number of 1 or more.');
  const want = script ? expandScripts(script).filter((s) => s !== 'latin' || String(script).includes('latin')) : [];
  const filt = { free: free === 'any' ? null : free, sources };
  return g.faces
    .filter((f) => passes(f, filt) && (!cls || f.class === cls) && (!category || f.category === category) && want.every((s) => f.scripts?.includes(s)) && (minWeights == null || (f.weights?.length || 0) >= +minWeights) && (!italic || f.italic))
    .sort((a, b) => (b.curated ? 1 : 0) - (a.curated ? 1 : 0) || rank(a) - rank(b) || a.family.localeCompare(b.family))
    .slice(0, +limit);
}

// ---------- CLI ----------
const BOOL = new Set(['json', 'free', 'paid', 'any', 'italic', 'mono', 'help']);
function flags(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const x = argv[i];
    if (x.startsWith('--')) {
      const k = x.slice(2);
      if (BOOL.has(k)) o[k] = true;
      else {
        if (i + 1 >= argv.length) fail('TYPE_E_USAGE', `--${k} needs a value.`);
        o[k] = argv[++i];
      }
    } else o._.push(x);
  }
  return o;
}
const freeFlag = (o) => (o.paid ? false : o.any ? 'any' : true);
const list = (v) => (v ? String(v).split(',').map((s) => s.trim()).filter(Boolean) : undefined);
const clean = (t) => String(t).replace(/[\x00-\x08\x0b-\x1f\x7f\x9b]/g, '');

function printPairings(rows) {
  if (!rows.length) return console.log('No pairing passed the filters. Try --any, fewer --source values, or a different role.');
  for (const p of rows) {
    console.log(clean(`${String(p.score).padStart(3)}  ${p.display} + ${p.body}${p.mono ? ` + ${p.mono} (mono)` : ''}`));
    for (const r of p.reasons) console.log(clean(`       + ${r}`));
    for (const w of p.warnings) console.log(clean(`       ! ${w}`));
    for (const [k, v] of Object.entries(p.relatives || {})) console.log(clean(`       free relatives of ${k}: ${v.join(', ')}`));
    for (const [k, v] of Object.entries(p.css || {})) console.log(clean(`       css ${k}: font-family: ${v};`));
  }
}

const HELP = `Usage: type-pair <command> [args] [--json]
  pair <family> [--role display|body] [--script devanagari,tamil] [--free|--paid|--any] [--source google,fontshare] [--mono] [--limit 8]
  check <a> <b> [--roles display,body] [--script devanagari]
  suggest [--brief "text"] [--style <id>] [--script ...] [--free|--paid|--any] [--source ...] [--mono] [--avoid a,b]
  for-style <style-id> [--script ...] [--free|--paid|--any]
  find [--class <class>] [--script <script>] [--min-weights n] [--italic] [--category sans] [--free|--paid] [--source ...] [--limit 25]
  scale [--base 16] [--ratio 1.25|major-third] [--steps -2..6] [--max-base 20 --max-ratio 1.333]
  info <family>
Quote family names with spaces in check: type-pair check "Playfair Display" "Source Sans 3". See SKILL.md.`;

function main() {
  const o = flags(process.argv.slice(2));
  const cmd = o._[0];
  const out = (data, text) => (o.json ? console.log(JSON.stringify(data, null, 2)) : text());
  if (!cmd || cmd === 'help' || o.help) return console.log(HELP);
  const common = { scripts: list(o.script), free: freeFlag(o), sources: list(o.source), roles: o.mono ? ['display', 'body', 'mono'] : undefined, avoid: list(o.avoid) || [], brand: list(o.brand) || [], limit: o.limit ? +o.limit : undefined };
  if (cmd === 'pair') {
    const fam = o._.slice(1).join(' ');
    if (!fam) fail('TYPE_E_USAGE', 'Name the family to pair.', 'Example: type-pair pair "Anek Latin" --script devanagari');
    const r = suggest({ ...common, anchor: fam, role: o.role }, undefined);
    return out(r, () => printPairings(r));
  }
  if (cmd === 'suggest') {
    const r = suggest({ ...common, brief: o.brief, style: o.style });
    return out(r, () => printPairings(r));
  }
  if (cmd === 'check') {
    if (o._.length !== 3) fail('TYPE_E_USAGE', 'check takes exactly two families.', 'Quote names with spaces: type-pair check "Playfair Display" "Source Sans 3"');
    const [ra, rb] = list(o.roles) || [];
    const r = pairScore(o._[1], o._[2], { roleA: ra, roleB: rb, scripts: list(o.script), brand: common.brand });
    return out(r, () => {
      console.log(clean(`${r.score}/100  ${Object.entries(r.roles).map(([k, v]) => `${v} (${k})`).join(' + ')}`));
      r.reasons.forEach((x) => console.log(clean(`  + ${x}`)));
      r.warnings.forEach((x) => console.log(clean(`  ! ${x}`)));
      r.partners.forEach((p) => console.log(clean(`  partner for ${p.script}: ${p.family} with ${p.for}${p.matched ? '' : ' (fallback)'}`)));
    });
  }
  if (cmd === 'for-style') {
    const r = forStyle(o._[1], common);
    return out(r, () => {
      console.log(clean(`${r.style.name} (${r.style.id})`));
      for (const t of r.typefaces) console.log(clean(`  ${t.role.padEnd(8)}${t.name}${t.named ? ` -> ${t.named}${t.namedFree === false ? ' (paid)' : ''}` : ' (not a library family)'}${t.free_alternative ? `; free: ${t.free_alternative}` : ''}`));
      console.log(clean(`Candidates: display ${r.candidates.display.join(', ') || 'none'}; body ${r.candidates.body.join(', ') || 'none'}`));
      printPairings(r.suggestions);
    });
  }
  if (cmd === 'find') {
    const r = find({ cls: o.class, script: o.script, minWeights: o['min-weights'], italic: o.italic, category: o.category, free: o.paid ? false : o.free ? true : 'any', sources: common.sources, limit: o.limit || 25 });
    return out(r, () => r.forEach((f) => console.log(clean(`${f.family.padEnd(30)}${f.class.padEnd(20)}${(f.weights ? `${f.weights.length}w` : '?w').padEnd(5)}${f.italic ? 'i ' : '  '}${f.source.padEnd(11)}${f.license.padEnd(11)}${(f.scripts || ['?']).slice(0, 6).join(',')}`))));
  }
  if (cmd === 'scale') {
    const r = scale({ base: o.base ?? 16, ratio: o.ratio ?? 1.25, steps: o.steps ?? '-2..6', maxBase: o['max-base'], maxRatio: o['max-ratio'], minViewport: o['min-viewport'] ? +o['min-viewport'] : undefined, maxViewport: o['max-viewport'] ? +o['max-viewport'] : undefined });
    return out(r, () => {
      for (const s of r.steps) console.log(`${String(s.step).padStart(3)}  ${String(s.px).padStart(7)}px  ${String(s.rem).padStart(7)}rem  lh ${s.lineHeight}${s.clamp ? `  ${s.clamp}` : ''}`);
      console.log(r.measure);
    });
  }
  if (cmd === 'info') {
    const r = info(o._.slice(1).join(' '));
    return out(r, () => {
      console.log(clean(`${r.family}  (${r.class}${r.curated ? '' : ', inferred'}; ${r.category}; ${r.source}; ${r.license}; ${r.free ? 'free' : 'paid'})`));
      if (r.foundry) console.log(clean(`Foundry: ${r.foundry}`));
      if (r.designers?.length) console.log(clean(`Designers: ${r.designers.join(', ')}`));
      console.log(clean(`Scripts: ${r.scripts ? r.scripts.join(', ') : 'not in the data'}`));
      console.log(`Weights: ${r.weights ? r.weights.join(' ') : 'not in the data'}   italic: ${r.italic == null ? '?' : r.italic ? 'yes' : 'no'}   axes: ${r.axes?.join(' ') || 'none'}`);
      if (r.note) console.log(clean(`Note: ${r.note}`));
      if (r.free_alternatives) console.log(clean(`Free relatives: ${r.free_alternatives.join(', ')}`));
      if (Object.keys(r.matchedPartners).length) console.log(clean(`Matched partners: ${Object.entries(r.matchedPartners).map(([s, f]) => `${s} ${f}`).join('; ')}`));
      if (r.overused) console.log('Overused as a default: use it only when a brand requires it.');
      console.log(`Body text: ${r.bodyCapable ? 'yes' : 'no, display only'}`);
      if (r.licenceNote) console.log(clean(`Licence: ${r.licenceNote}`));
      if (r.url) console.log(clean(`URL: ${r.url}`));
      console.log(clean(`CSS: font-family: ${r.css};`));
    });
  }
  fail('TYPE_E_USAGE', `Unknown command "${cmd}".`, 'Run type-pair help.');
}

// Run only when this file is the entry point, not when another module that happens to end in type-pair.mjs is.
// Run as a CLI only when this file is the entry point. Compare real paths: skills folders are often symlinks
// (and macOS temp folders sit behind /var -> /private/var), so plain path comparison would silently skip the CLI.
const isEntry = () => { try { return Boolean(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } };
if (isEntry()) {
  try {
    main();
  } catch (e) {
    // Every failure leaves with a stable code; an unexpected one is TYPE_E_INTERNAL, never a raw stack trace.
    const err = e instanceof TypePairError ? e : new TypePairError('TYPE_E_INTERNAL', 'type-pair failed unexpectedly.', `${e?.name || 'Error'}: ${e?.message || e}`);
    if (process.argv.includes('--json')) console.error(JSON.stringify({ error: { code: err.code, message: err.message, detail: err.detail ?? null } }));
    else console.error(`error ${err.code}: ${err.message}${err.detail ? `\n  ${err.detail}` : ''}`);
    process.exitCode = err.code === 'TYPE_E_USAGE' ? 2 : 1;
  }
}
