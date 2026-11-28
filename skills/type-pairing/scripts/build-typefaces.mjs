#!/usr/bin/env node
// build-typefaces: turn public font-library snapshots into ../data/typefaces.json, one compact record per family.
// Usage: node scripts/build-typefaces.mjs <snapshot.json> [<snapshot.json> ...]
// Snapshots are recognised by shape: the Google Fonts metadata (familyMetadataList), the Fontshare API (fonts[] with slug)
// and the Fontsource API (an array of {id, family, type}; only type "other" is imported, as Google entries come from Google).
// It merges ../data/classes.json (hand-curated classes), ../data/curated-faces.json (Adobe Fonts and foundry families)
// and checks ../data/commercial-alternatives.json against the result. No dependencies, no network. Node 18 or later.
// Records omit curated when it is false, to keep the file small. The raw snapshots are not committed; record the date you fetched them in the commit message.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DATA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data');
const OUT = path.join(DATA, 'typefaces.json');
const CLASSES = ['humanist-sans', 'geometric-sans', 'grotesque-sans', 'neo-grotesque-sans', 'old-style-serif', 'transitional-serif', 'didone', 'slab', 'glyphic', 'script', 'blackletter', 'mono', 'display', 'rounded-sans', 'condensed-sans'];
const CATEGORIES = ['serif', 'sans', 'display', 'handwriting', 'mono'];
const NOT_SCRIPTS = new Set(['menu', 'math', 'symbols', 'symbols2', 'music', 'emoji', 'braille', 'signwriting', 'mayan-numerals', 'indic-siyaq-numbers', 'ottoman-siyaq-numbers', 'znamenny']);
// The Google metadata carries no licence field. Nearly every family is OFL-1.1; these are the known exceptions.
const GOOGLE_LICENCE = { Arimo: 'Apache-2.0', Tinos: 'Apache-2.0', Cousine: 'Apache-2.0', Ubuntu: 'UFL-1.0', 'Ubuntu Mono': 'UFL-1.0', 'Ubuntu Condensed': 'UFL-1.0' };
const LICENCE_NAMES = { itf_ffl: 'ITF-FFL', sil_ofl: 'OFL-1.1', mit: 'MIT' };

const fail = (msg) => {
  console.error(`error TYPE_E_DATA: ${msg}`);
  process.exit(1);
};
const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    fail(`could not read ${file}: ${err.message}`);
  }
};
const scriptsOf = (subsets) => [...new Set((subsets || []).filter((s) => !NOT_SCRIPTS.has(s) && !s.endsWith('-ext')))].sort();
const axisText = (a) => `${a.tag}:${a.min}-${a.max}`;

function fallbackClass(family, category, stroke) {
  if (category === 'mono' || /\b(mono|code)\b/i.test(family)) return 'mono';
  if (category === 'handwriting') return 'script';
  if (/condensed|narrow|compressed/i.test(family)) return 'condensed-sans';
  if (/slab/i.test(family) || stroke === 'Slab Serif') return 'slab';
  if (category === 'display') return 'display';
  if (/round/i.test(family) && category === 'sans') return 'rounded-sans';
  if (category === 'serif') return 'transitional-serif';
  return 'neo-grotesque-sans';
}

function fromGoogle(meta) {
  const cat = { 'Sans Serif': 'sans', Serif: 'serif', Display: 'display', Handwriting: 'handwriting', Monospace: 'mono' };
  return meta.familyMetadataList
    .filter((f) => !(f.classifications || []).includes('Symbols') && !/emoji/i.test(f.family))
    .map((f) => {
      const keys = Object.keys(f.fonts || {});
      const category = (f.classifications || []).includes('Monospace') ? 'mono' : cat[f.category] || 'display';
      const r = {
        family: f.family,
        category,
        scripts: scriptsOf(f.subsets),
        weights: [...new Set(keys.filter((k) => /^\d+$/.test(k)).map(Number))].sort((a, b) => a - b),
        italic: keys.some((k) => k.endsWith('i')),
        axes: (f.axes || []).map(axisText),
        designers: (f.designers || []).slice(0, 2),
        popularity: f.popularity ?? null,
        source: 'google',
        license: GOOGLE_LICENCE[f.family] || 'OFL-1.1',
        free: true,
        url: `https://fonts.google.com/specimen/${f.family.replace(/ /g, '+')}`,
      };
      if (f.primaryScript && f.primaryScript !== 'Latn') r.primary = f.primaryScript;
      r._stroke = f.stroke;
      return r;
    });
}

function fromFontshare(api) {
  return api.fonts.map((f) => {
    const cat = String(f.category || '').toLowerCase();
    const first = cat.split(',')[0].trim();
    const category = /blackletter/.test(cat) ? 'display' : { sans: 'sans', serif: 'serif', slab: 'serif', display: 'display', script: 'handwriting', handwritten: 'handwriting' }[first] || 'display';
    const styles = (f.styles || []).filter((s) => !s.is_variable && s.weight?.number >= 100);
    return {
      family: f.name,
      category,
      scripts: scriptsOf(String(f.script || 'latin').split(',').map((s) => s.trim().toLowerCase())),
      weights: [...new Set(styles.map((s) => Math.round(s.weight.number / 100) * 100))].sort((a, b) => a - b),
      italic: (f.styles || []).some((s) => s.is_italic),
      axes: (f.axes || []).map((a) => axisText({ tag: a.property || a.name, min: a.range_left, max: a.range_right })),
      designers: (f.designers || []).map((d) => d.name).filter(Boolean).slice(0, 2),
      popularity: null,
      source: 'fontshare',
      license: LICENCE_NAMES[f.license_type] || f.license_type || 'unknown',
      free: true,
      url: `https://www.fontshare.com/fonts/${f.slug}`,
      foundry: f.publisher?.name || 'Indian Type Foundry',
      _stroke: first === 'slab' ? 'Slab Serif' : null,
    };
  });
}

function fromFontsource(list) {
  const cat = { monospace: 'mono', 'sans-serif': 'sans', serif: 'serif', display: 'display', handwriting: 'handwriting', other: 'display' };
  return list
    .filter((f) => f.type === 'other')
    .map((f) => ({
      family: f.family,
      category: cat[f.category] || 'display',
      scripts: scriptsOf(f.subsets),
      weights: [...new Set(f.weights || [])].sort((a, b) => a - b),
      italic: (f.styles || []).includes('italic'),
      axes: f.variable && typeof f.variable === 'object' ? Object.entries(f.variable).map(([tag, v]) => axisText({ tag, min: v.min, max: v.max })) : [],
      designers: [],
      popularity: null,
      source: 'fontsource',
      license: LICENCE_NAMES[String(f.license).toLowerCase()] || f.license || 'unknown',
      free: true,
      url: `https://fontsource.org/fonts/${f.id}`,
    }));
}

function main() {
  const files = process.argv.slice(2);
  if (!files.length) fail('give at least the Google Fonts metadata snapshot. Usage: build-typefaces.mjs <google.json> [fontshare.json] [fontsource.json]');
  const lists = { google: [], fontshare: [], fontsource: [] };
  for (const file of files) {
    const j = readJson(file);
    if (Array.isArray(j?.familyMetadataList)) lists.google = fromGoogle(j);
    else if (Array.isArray(j?.fonts) && j.fonts[0]?.slug) lists.fontshare = fromFontshare(j);
    else if (Array.isArray(j) && j[0]?.id && 'type' in j[0]) lists.fontsource = fromFontsource(j);
    else fail(`${file} is not a Google Fonts, Fontshare or Fontsource snapshot`);
  }
  if (!lists.google.length) fail('the Google Fonts snapshot is required');

  const warn = [];
  const errors = [];
  const byName = new Map();
  for (const src of ['google', 'fontshare', 'fontsource']) {
    for (const r of lists[src]) {
      const have = byName.get(r.family);
      if (have) (have.also ||= []).includes(src) || have.also.push(src);
      else byName.set(r.family, r);
    }
  }

  const curated = readJson(path.join(DATA, 'curated-faces.json'));
  for (const c of curated.faces) {
    if (byName.has(c.family)) {
      warn.push(`curated face "${c.family}" already comes from ${byName.get(c.family).source}; kept that record`);
      continue;
    }
    if (!CLASSES.includes(c.class)) errors.push(`curated face "${c.family}": unknown class ${c.class}`);
    if (!CATEGORIES.includes(c.category)) errors.push(`curated face "${c.family}": unknown category ${c.category}`);
    for (const f of ['source', 'license', 'url', 'note']) if (!c[f]) errors.push(`curated face "${c.family}": missing ${f}`);
    byName.set(c.family, { family: c.family, category: c.category, class: c.class, curated: true, scripts: c.scripts, weights: null, italic: null, axes: [], designers: [], popularity: null, source: c.source, license: c.license, free: c.free, url: c.url, foundry: c.foundry, note: c.note });
  }
  for (const fam of curated.league?.families || []) {
    const r = byName.get(fam);
    if (r) r.foundry = curated.league.foundry;
    else warn.push(`League family "${fam}" is in no snapshot`);
  }

  const cls = readJson(path.join(DATA, 'classes.json'));
  const assigned = new Map();
  for (const [k, fams] of Object.entries(cls.classes)) {
    if (!CLASSES.includes(k)) errors.push(`classes.json: unknown class ${k}`);
    for (const fam of fams) {
      if (assigned.has(fam)) errors.push(`classes.json: "${fam}" is listed under both ${assigned.get(fam)} and ${k}`);
      assigned.set(fam, k);
      if (!byName.has(fam)) warn.push(`classes.json: "${fam}" is in no snapshot`);
    }
  }
  for (const [from, to] of Object.entries(cls.aliases || {})) if (!byName.has(to)) errors.push(`classes.json alias ${from} points to missing "${to}"`);

  let curatedCount = 0;
  for (const r of byName.values()) {
    if (!r.class) {
      const k = assigned.get(r.family);
      r.class = k || fallbackClass(r.family, r.category, r._stroke);
      if (k) r.curated = true;
    }
    if (r.curated) curatedCount++;
    const serifish = ['old-style-serif', 'transitional-serif', 'didone', 'slab'].includes(r.class);
    if (r.curated && r.source !== 'adobe' && r.source !== 'foundry' && ((serifish && r.category === 'sans') || (r.class.endsWith('-sans') && r.category === 'serif'))) warn.push(`"${r.family}": class ${r.class} but category ${r.category}; check the judgement`);
    delete r._stroke;
  }

  const com = readJson(path.join(DATA, 'commercial-alternatives.json'));
  for (const [name, m] of Object.entries(com.faces)) {
    if (!CLASSES.includes(m.class)) errors.push(`commercial-alternatives: "${name}" has unknown class ${m.class}`);
    if (!m.free_alternatives?.length) errors.push(`commercial-alternatives: "${name}" has no free alternatives`);
    for (const alt of m.free_alternatives || []) {
      const r = byName.get(alt);
      if (!r) errors.push(`commercial-alternatives: "${name}" names "${alt}", which is not in typefaces.json`);
      else if (!r.free) errors.push(`commercial-alternatives: "${name}" names "${alt}", which is not free`);
    }
  }
  for (const r of byName.values()) if (!r.free && !com.faces[r.family]) errors.push(`paid face "${r.family}" has no entry in commercial-alternatives.json`);

  const records = [...byName.values()].sort((a, b) => a.family.localeCompare(b.family));
  const text = `[\n${records.map((r) => JSON.stringify(r)).join(',\n')}\n]\n`;
  for (const w of warn) console.error(`warning ${w}`);
  if (errors.length) {
    for (const e of errors) console.error(`error   ${e}`);
    fail(`${errors.length} problem(s); typefaces.json not written`);
  }
  fs.writeFileSync(OUT, text);
  const bySource = {};
  for (const r of records) bySource[r.source] = (bySource[r.source] || 0) + 1;
  console.log(`wrote ${OUT}: ${records.length} families (${Object.entries(bySource).map(([k, v]) => `${k} ${v}`).join(', ')}), ${curatedCount} with curated classes, ${Math.round(text.length / 1024)} KB, ${warn.length} warning(s)`);
}

main();
