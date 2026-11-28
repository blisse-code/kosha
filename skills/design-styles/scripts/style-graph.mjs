#!/usr/bin/env node
// style-graph: search and reason over the design-styles knowledge graph in ../data/styles.json.
// Read-only. No dependencies, no network, no child processes, no writes. Node 18 or later.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DATA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'styles.json');
const AXES = ['ornament', 'geometry', 'temperature', 'time', 'hand', 'volume', 'density'];
const REL = ['influenced_by', 'influenced', 'related', 'contrasts', 'blends_well'];
const KINDS = ['movement', 'period', 'craft-tradition', 'aesthetic', 'ui-style', 'technique', 'typographic'];
const STOP = new Set('a an and or the of for to in on with from by is are be as at it its this that into who what how app site brand page product products design new first'.split(' '));

class GraphError extends Error {
  constructor(code, message, detail) {
    super(message);
    this.code = code;
    this.detail = detail;
  }
}

export function load(file = DATA) {
  let styles;
  try {
    styles = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    throw new GraphError('STYLE_E_DATA', `Could not read ${file}.`, err.message);
  }
  const byId = new Map(styles.map((s) => [s.id, s]));
  const lookup = new Map();
  for (const s of styles) for (const n of [s.id, s.name, ...(s.aka || [])]) lookup.set(norm(n), s.id);
  return { styles, byId, lookup };
}

const norm = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const words = (s) => norm(s).split(' ').filter((w) => w.length > 2 && !STOP.has(w));
// A rough stem so 'trust', 'trusted' and 'trustworthy' meet: the first five letters of the word.
const stem = (w) => norm(w).replace(/ /g, '').slice(0, 5);

export function resolve(g, q) {
  const hit = g.lookup.get(norm(q));
  if (hit) return g.byId.get(hit);
  const near = g.styles.filter((s) => norm(s.name).includes(norm(q)) || s.id.includes(norm(q).replace(/ /g, '-'))).slice(0, 5).map((s) => s.id);
  throw new GraphError('STYLE_E_UNKNOWN', `No style called "${q}".`, near.length ? `Did you mean ${near.join(', ')}?` : 'Try: style-graph find <words>');
}

function neighbours(g, id) {
  const s = g.byId.get(id);
  const out = new Set();
  for (const r of REL) for (const t of s?.relations?.[r] || []) if (g.byId.has(t)) out.add(t);
  for (const o of g.styles) for (const r of REL) if ((o.relations?.[r] || []).includes(id)) out.add(o.id);
  out.delete(id);
  return out;
}

export function shortestPath(g, a, b) {
  if (a === b) return [a];
  const prev = new Map([[a, null]]);
  const queue = [a];
  while (queue.length) {
    const cur = queue.shift();
    for (const n of neighbours(g, cur)) {
      if (prev.has(n)) continue;
      prev.set(n, cur);
      if (n === b) {
        const p = [b];
        for (let x = cur; x; x = prev.get(x)) p.unshift(x);
        return p;
      }
      queue.push(n);
    }
  }
  return null;
}

export function axisDistance(a, b, only = AXES) {
  const d = Math.sqrt(only.reduce((sum, k) => sum + (a.axes[k] - b.axes[k]) ** 2, 0));
  return d / Math.sqrt(only.length * 100);
}

export function blend(g, ids) {
  const list = ids.map((q) => resolve(g, q));
  const pairs = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const [a, b] = [list[i], list[j]];
      const p = shortestPath(g, a.id, b.id);
      const hops = p ? p.length - 1 : null;
      const listed = (a.relations?.blends_well || []).includes(b.id) || (b.relations?.blends_well || []).includes(a.id);
      const contrast = (a.relations?.contrasts || []).includes(b.id) || (b.relations?.contrasts || []).includes(a.id);
      const closeness = 1 - axisDistance(a, b);
      const score = Math.round(100 * (0.55 * closeness + 0.25 * (hops ? 1 / hops : 0) + (listed ? 0.2 : 0)));
      const shared = AXES.filter((k) => Math.abs(a.axes[k] - b.axes[k]) <= 2);
      const clashing = AXES.filter((k) => Math.abs(a.axes[k] - b.axes[k]) >= 5);
      const note = a.blend_notes?.[b.id] ? { from: a.id, ...a.blend_notes[b.id] } : b.blend_notes?.[a.id] ? { from: b.id, ...b.blend_notes[a.id] } : null;
      pairs.push({ a: a.id, b: b.id, score: Math.min(100, score), shared, clashing, path: p, listed, contrast, note });
    }
  }
  const structure = [...list].sort((x, y) => (y.axes.geometry - y.axes.ornament) - (x.axes.geometry - x.axes.ornament));
  const advice = [];
  for (const p of pairs) {
    if (p.clashing.length > 2) advice.push(`${p.a} and ${p.b} clash on ${p.clashing.length} axes (${p.clashing.join(', ')}); keep the tension to one or two by toning the accent down on the others.`);
    if (p.score < 45) advice.push(`${p.a} + ${p.b} is a tension blend: hold the anchor firmly and state why the contrast serves the purpose.`);
    if (p.contrast) advice.push(`The atlas lists ${p.a} and ${p.b} as contrasts: the pairing reads as deliberate opposition.`);
  }
  const borrow = list.slice(1).map((s) => ({ id: s.id, signature_moves: s.signature_moves || [], keep_out: s.excludes || [] }));
  return {
    styles: list.map((s) => s.id),
    anchor: { id: list[0].id, recipe: list[0].recipe || [], values: list[0].values || {} },
    borrow,
    pairs,
    split: { structure: structure[0].id, surface: structure.slice(1).map((s) => s.id) },
    advice,
  };
}

// Purpose words a brief uses, and the words style entries use for the same idea.
const SYNONYMS = {
  fintech: ['finance', 'financial', 'banking', 'bank', 'payments', 'trust', 'corporate', 'data'],
  bank: ['finance', 'financial', 'banking', 'trust', 'corporate'], banking: ['finance', 'financial', 'bank', 'trust', 'corporate'],
  investors: ['finance', 'financial', 'data', 'trust'], insurance: ['finance', 'trust', 'corporate'],
  app: ['interface', 'interfaces', 'mobile', 'product', 'digital', 'dashboard', 'dashboards'], dashboard: ['data', 'interface', 'dashboards', 'product'],
  saas: ['software', 'product', 'interface', 'startup', 'tech'], developer: ['software', 'technical', 'code', 'tech', 'documentation'],
  meditation: ['wellness', 'calm', 'mindfulness', 'spa', 'health'], wellness: ['health', 'calm', 'spa', 'mindfulness'], health: ['wellness', 'medical', 'care'],
  luxury: ['premium', 'fashion', 'jewellery', 'hospitality', 'perfume'], fashion: ['luxury', 'apparel', 'editorial', 'beauty'],
  festival: ['celebration', 'festive', 'events', 'poster', 'campaign'], diwali: ['festive', 'celebration', 'india', 'indian'],
  kids: ['children', 'education', 'toys', 'play'], children: ['kids', 'education', 'toys'], education: ['learning', 'teaching', 'school'],
  museum: ['exhibition', 'heritage', 'culture', 'gallery'], heritage: ['museum', 'craft', 'history', 'tradition'],
  food: ['restaurant', 'packaging', 'cafe', 'hospitality'], restaurant: ['food', 'hospitality', 'menu'], tea: ['packaging', 'craft', 'food'],
  government: ['public', 'civic', 'signage', 'wayfinding'], public: ['civic', 'government', 'signage', 'wayfinding'],
  launch: ['campaign', 'marketing', 'landing'], marketing: ['campaign', 'advertising', 'landing'], game: ['games', 'gaming', 'entertainment'],
  // Demonyms point at the places the atlas records in origin.places.
  mexican: ['mexico'], turkish: ['turkey', 'iznik', 'istanbul', 'ottoman'], japanese: ['japan', 'kyoto', 'tokyo', 'edo'],
  chinese: ['china'], thai: ['thailand', 'bangkok', 'ayutthaya', 'rattanakosin', 'siam'], vietnamese: ['vietnam', 'hanoi'], ethiopian: ['ethiopia'],
  brazilian: ['brazil'], persian: ['iran', 'persia'], korean: ['korea'], indonesian: ['indonesia', 'java', 'bali'],
  javanese: ['java'], balinese: ['bali'], cambodian: ['cambodia', 'angkor'], khmer: ['cambodia', 'angkor'], moroccan: ['morocco'],
  nigerian: ['nigeria'], ghanaian: ['ghana'], peruvian: ['peru'], scandinavian: ['denmark', 'sweden', 'norway', 'finland'],
  italian: ['italy'], french: ['france', 'paris'], german: ['germany'], dutch: ['netherlands'], russian: ['russia'],
  egyptian: ['egypt'], greek: ['greece'], mayan: ['maya'], aztec: ['mexico'],
  india: ['indian'], indian: ['india'], monsoon: ['india', 'indian', 'climate', 'tropical'], tropical: ['climate', 'monsoon'],
  architecture: ['architectural', 'building', 'buildings', 'spaces', 'exhibition'], exhibition: ['museum', 'gallery', 'spaces'],
};
const GENERIC = new Set(['brand', 'brands', 'branding', 'design', 'designs', 'product', 'products', 'using', 'work', 'with', 'for', 'new']);
const expand = (ws) => new Set(ws.flatMap((w) => [w, ...(SYNONYMS[w] || [])]));

export function suggest(g, { forText = '', mood = [], axes = {}, avoid = [], limit = 10 }) {
  const want = expand(words(forText));
  const moods = new Set(mood.map(norm));
  const axisKeys = Object.keys(axes);
  return g.styles
    .filter((s) => !avoid.includes(s.id))
    .map((s) => {
      const fit = words([...(s.best_for || []), s.summary, ...(s.mood || [])].join(' '));
      const purpose = want.size ? fit.filter((w) => want.has(w)).length / want.size : 0;
      const moodText = new Set(words([...(s.mood || []), s.summary, ...(s.principles || []), ...(s.best_for || [])].join(' ')).map(stem));
      const moodHit = moods.size ? [...moods].filter((m) => moodText.has(stem(m))).length / moods.size : 0;
      const axisFit = axisKeys.length ? 1 - Math.sqrt(axisKeys.reduce((sum, k) => sum + (s.axes[k] - axes[k]) ** 2, 0)) / Math.sqrt(axisKeys.length * 100) : 0.5;
      // A brief that names a place or culture favours styles from there.
      const origin = new Set(words([...(s.origin?.places || []), s.family, s.name, ...(s.aka || [])].join(' ')));
      // An avoid line counts only on a specific word: generic words (brand, design) and place names do not trigger it,
      // so "a Thai spa brand" is not caught by "fast-food Thai cliches by non-Thai brands".
      const avoidHit = words((s.avoid_for || []).join(' ')).some((w) => want.has(w) && !GENERIC.has(w) && !origin.has(w) && !SYNONYMS[w]);
      const placeHit = [...want].some((w) => w.length > 3 && origin.has(w));
      const score = 100 * (0.45 * axisFit + 0.3 * moodHit + 0.25 * Math.min(1, purpose * 2)) + (placeHit ? 20 : 0) - (avoidHit ? 25 : 0);
      return { id: s.id, name: s.name, family: s.family, score: Math.round(Math.min(100, Math.max(0, score))), why: { axisFit: +axisFit.toFixed(2), mood: +moodHit.toFixed(2), purpose: +purpose.toFixed(2), placeHit, avoidHit } };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function validate(g) {
  const problems = [];
  const warn = [];
  const seen = new Set();
  for (const s of g.styles) {
    const at = s.id || '(no id)';
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.id || '')) problems.push(`${at}: id must be kebab-case`);
    if (seen.has(s.id)) problems.push(`${at}: duplicate id`);
    seen.add(s.id);
    for (const f of ['name', 'family', 'kind', 'summary']) if (!s[f]) problems.push(`${at}: missing ${f}`);
    if (s.kind && !KINDS.includes(s.kind)) problems.push(`${at}: kind "${s.kind}" is not one of ${KINDS.join(', ')}`);
    for (const k of AXES) if (!Number.isInteger(s.axes?.[k]) || s.axes[k] < 0 || s.axes[k] > 10) problems.push(`${at}: axes.${k} must be an integer 0-10`);
    for (const f of ['principles', 'mood', 'best_for', 'prompt_terms', 'cliches']) if (!Array.isArray(s[f]) || !s[f].length) problems.push(`${at}: ${f} must be a non-empty list`);
    if (!Array.isArray(s.sources) || s.sources.length < 2) problems.push(`${at}: needs at least 2 sources`);
    for (const src of s.sources || []) if (!/^https:\/\//.test(src.url || '')) problems.push(`${at}: source "${src.title}" needs an https URL`);
    if ((s.summary || '').split(/\s+/).length > 60) warn.push(`${at}: summary is over 60 words`);
    if (!Array.isArray(s.recipe) || s.recipe.length < 4) problems.push(`${at}: recipe needs at least 4 steps`);
    if (!Array.isArray(s.excludes) || s.excludes.length < 2) problems.push(`${at}: excludes needs at least 2 items`);
    if (!Array.isArray(s.signature_moves) || s.signature_moves.length < 2) problems.push(`${at}: signature_moves needs at least 2 items`);
    const colors = s.values?.colors || [];
    if (colors.length < 3) problems.push(`${at}: values.colors needs at least 3 colours`);
    for (const c of colors) if (!/^#[0-9a-fA-F]{6}$/.test(c.hex || '') || !c.role) problems.push(`${at}: colour ${JSON.stringify(c)} needs a #rrggbb hex and a role`);
    if (!(s.values?.typefaces || []).length) problems.push(`${at}: values.typefaces needs at least one entry`);
    if (!(s.values?.proportions || []).length) problems.push(`${at}: values.proportions needs at least one entry`);
    for (const [t, n] of Object.entries(s.blend_notes || {})) {
      if (!g.byId.has(t)) warn.push(`${at}: blend_notes points to unknown "${t}"`);
      for (const f of ['this_supplies', 'other_supplies', 'treatment', 'ratio']) if (!n?.[f]) problems.push(`${at}: blend_notes.${t} is missing ${f}`);
    }
    for (const t of s.relations?.blends_well || []) if (!s.blend_notes?.[t]) warn.push(`${at}: blends_well "${t}" has no blend_notes`);
    for (const r of REL) for (const t of s.relations?.[r] || []) if (!g.byId.has(t)) warn.push(`${at}: relations.${r} points to unknown "${t}"`);
  }
  return { problems, warn };
}

function parseAxes(text) {
  const out = {};
  for (const part of (text || '').split(',').filter(Boolean)) {
    const [k, v] = part.split('=');
    if (!AXES.includes(k) || !/^\d+$/.test(v || '') || +v > 10) throw new GraphError('STYLE_E_USAGE', `Bad axis target "${part}".`, `Use axis=0..10 with axes: ${AXES.join(', ')}.`);
    out[k] = +v;
  }
  return out;
}

function flags(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') o.json = true;
    else if (a.startsWith('--')) o[a.slice(2)] = argv[++i];
    else o._.push(a);
  }
  return o;
}

const clean = (t) => String(t).replace(/[\x00-\x08\x0b-\x1f\x7f\x9b]/g, '');

function printStyle(s) {
  const L = [];
  L.push(`${s.name}  (${s.id}; ${s.family}; ${s.kind})`);
  if (s.aka?.length) L.push(`Also: ${s.aka.join(', ')}`);
  L.push(`Era: ${s.era?.start ?? '?'} to ${s.era?.end ?? 'now'}${s.era?.note ? ` (${s.era.note})` : ''}`);
  const o = s.origin || {};
  if (o.places?.length) L.push(`Places: ${o.places.join('; ')}`);
  if (o.people?.length) L.push(`People: ${o.people.join('; ')}`);
  if (o.institutions?.length) L.push(`Institutions: ${o.institutions.join('; ')}`);
  if (o.works?.length) L.push(`Works: ${o.works.join('; ')}`);
  L.push('', s.summary, '');
  L.push(`Principles: ${s.principles.join(' | ')}`);
  if (s.signature_moves?.length) L.push(`Signature moves: ${s.signature_moves.join(' | ')}`);
  if (s.recipe?.length) L.push('How to make it:', ...s.recipe.map((x, i) => `  ${i + 1}. ${x}`));
  if (s.excludes?.length) L.push(`Never: ${s.excludes.join(' | ')}`);
  const v = s.values || {};
  if (v.colors?.length) L.push(`Colours: ${v.colors.map((c) => `${c.hex} ${c.role}${c.name ? ` (${c.name})` : ''}`).join(', ')}`);
  if (v.typefaces?.length) L.push(`Typefaces: ${v.typefaces.map((t) => `${t.name} (${t.role}${t.free_alternative ? `; free: ${t.free_alternative}` : ''})`).join(', ')}`);
  if (v.proportions?.length) L.push(`Proportions: ${v.proportions.join(' | ')}`);
  for (const [t, n] of Object.entries(s.blend_notes || {})) L.push(`Blend with ${t}: ${n.treatment} (${n.ratio}); this supplies ${n.this_supplies}; ${t} supplies ${n.other_supplies}`);
  for (const [k, v] of Object.entries(s.visual || {})) L.push(`${k}: ${Array.isArray(v) ? v.join(', ') : v}`);
  L.push(`Axes: ${AXES.map((k) => `${k} ${s.axes[k]}`).join(', ')}`);
  L.push(`Mood: ${s.mood.join(', ')}`);
  L.push(`Best for: ${s.best_for.join('; ')}`);
  if (s.avoid_for?.length) L.push(`Avoid for: ${s.avoid_for.join('; ')}`);
  L.push(`Prompt terms: ${s.prompt_terms.join(', ')}`);
  L.push(`Clichés: ${s.cliches.join('; ')}`);
  if (s.accessibility) L.push(`Accessibility: ${s.accessibility}`);
  if (s.cultural_note && s.cultural_note !== 'none') L.push(`Cultural note: ${s.cultural_note}`);
  for (const r of REL) if (s.relations?.[r]?.length) L.push(`${r}: ${s.relations[r].join(', ')}`);
  L.push('Sources:', ...s.sources.map((x) => `  ${x.title}: ${x.url}`));
  console.log(clean(L.join('\n')));
}

function main() {
  const o = flags(process.argv.slice(2));
  const cmd = o._[0];
  const out = (data, text) => (o.json ? console.log(JSON.stringify(data, null, 2)) : text());
  if (!cmd || cmd === 'help' || o.help) {
    console.log('Usage: style-graph <list|find|show|related|path|blend|suggest|families|validate> [args] [--json]\nSee SKILL.md for details.');
    return;
  }
  const g = load();
  if (cmd === 'list') {
    const rows = g.styles.filter((s) => (!o.family || s.family === o.family) && (!o.kind || s.kind === o.kind));
    return out(rows.map((s) => ({ id: s.id, name: s.name, family: s.family, kind: s.kind })), () => rows.forEach((s) => console.log(clean(`${s.id.padEnd(34)}${s.name}  ${s.family}`))));
  }
  if (cmd === 'families') {
    const counts = {};
    for (const s of g.styles) counts[s.family] = (counts[s.family] || 0) + 1;
    return out(counts, () => Object.entries(counts).forEach(([f, n]) => console.log(`${f.padEnd(24)}${n}`)));
  }
  if (cmd === 'find') {
    const q = words(o._.slice(1).join(' '));
    if (!q.length) throw new GraphError('STYLE_E_USAGE', 'Give some words to search for.', 'Example: style-graph find calm natural wood');
    const rows = g.styles
      .map((s) => ({ s, n: q.filter((w) => words([s.name, ...(s.aka || []), s.summary, ...(s.mood || []), ...(s.visual?.motifs || []), ...(s.prompt_terms || [])].join(' ')).includes(w)).length }))
      .filter((x) => x.n)
      .sort((a, b) => b.n - a.n)
      .slice(0, 15);
    return out(rows.map((x) => ({ id: x.s.id, name: x.s.name, matches: x.n })), () => rows.forEach((x) => console.log(clean(`${x.s.id.padEnd(34)}${x.s.name}`))));
  }
  if (cmd === 'show') {
    const s = resolve(g, o._.slice(1).join(' '));
    return out(s, () => printStyle(s));
  }
  if (cmd === 'related') {
    const s = resolve(g, o._.slice(1).join(' '));
    const inbound = {};
    for (const x of g.styles) for (const r of REL) if ((x.relations?.[r] || []).includes(s.id)) (inbound[r] ||= []).push(x.id);
    const data = { id: s.id, outbound: s.relations, inbound };
    return out(data, () => {
      for (const r of REL) if (s.relations?.[r]?.length) console.log(`${r}: ${s.relations[r].join(', ')}`);
      for (const [r, list] of Object.entries(inbound)) console.log(`listed by others as ${r}: ${list.join(', ')}`);
    });
  }
  if (cmd === 'path') {
    const [a, b] = [resolve(g, o._[1] || ''), resolve(g, o._[2] || '')];
    const p = shortestPath(g, a.id, b.id);
    return out({ path: p }, () => console.log(p ? p.join(' → ') : `No chain of relations connects ${a.id} and ${b.id}.`));
  }
  if (cmd === 'blend') {
    if (o._.length < 3) throw new GraphError('STYLE_E_USAGE', 'Name two or three styles to blend.', 'Example: style-graph blend japandi wabi-sabi');
    const r = blend(g, o._.slice(1));
    return out(r, () => {
      for (const p of r.pairs) {
        console.log(`${p.a} + ${p.b}: ${p.score}/100${p.listed ? ' (listed as a good blend)' : ''}`);
        console.log(`  shared: ${p.shared.join(', ') || 'none'}   clashing: ${p.clashing.join(', ') || 'none'}`);
        console.log(`  path: ${p.path ? p.path.join(' → ') : 'not connected in the graph'}`);
        if (p.note) console.log(`  treatment (from ${p.note.from}): ${p.note.treatment}\n  ${p.note.from} supplies: ${p.note.this_supplies}\n  the other supplies: ${p.note.other_supplies}\n  ratio: ${p.note.ratio}`);
      }
      console.log(`Structure from: ${r.split.structure}   surface from: ${r.split.surface.join(', ')}`);
      console.log(`Anchor recipe (${r.anchor.id}):`);
      r.anchor.recipe.forEach((x, i) => console.log(`  ${i + 1}. ${x}`));
      for (const b of r.borrow) console.log(`Borrow from ${b.id}: ${b.signature_moves.join('; ')}\n  but keep out: ${b.keep_out.join('; ')}`);
      for (const a of r.advice) console.log(`- ${a}`);
    });
  }
  if (cmd === 'suggest') {
    const r = suggest(g, { forText: o.for || '', mood: (o.mood || '').split(',').filter(Boolean), axes: parseAxes(o.axes), avoid: (o.avoid || '').split(',').filter(Boolean), limit: +(o.limit || 10) });
    return out(r, () => r.forEach((x) => console.log(clean(`${String(x.score).padStart(3)}  ${x.id.padEnd(34)}${x.name}  (${x.family})`))));
  }
  if (cmd === 'validate') {
    const r = validate(g);
    out(r, () => {
      for (const p of r.problems) console.log(`error   ${p}`);
      for (const w of r.warn) console.log(`warning ${w}`);
      console.log(`${g.styles.length} styles, ${r.problems.length} error(s), ${r.warn.length} warning(s)`);
    });
    if (r.problems.length) process.exitCode = 1;
    return;
  }
  throw new GraphError('STYLE_E_USAGE', `Unknown command "${cmd}".`, 'Run style-graph help.');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('style-graph.mjs')) {
  try {
    main();
  } catch (err) {
    if (!(err instanceof GraphError)) throw err;
    console.error(`error ${err.code}: ${err.message}${err.detail ? `\n  ${err.detail}` : ''}`);
    process.exitCode = err.code === 'STYLE_E_USAGE' ? 2 : 1;
  }
}
