#!/usr/bin/env node
// Writes the readable atlas (references/atlas/*.md) from data/styles.json.
//   node scripts/build-atlas.mjs           write the pages
//   node scripts/build-atlas.mjs --check   change nothing; exit 1 if a page is out of date
// Writes only inside references/atlas/. No dependencies, no network.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load, validate } from './style-graph.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'references', 'atlas');
const FAMILIES = {
  'historic': 'Historic styles',
  'modern-movements': 'Modern movements (1850–1945)',
  'postwar-postmodern': 'Postwar and postmodern',
  'digital-ui': 'Digital and interface styles',
  'lifestyle-aesthetics': 'Lifestyle and internet aesthetics',
  'indian-roots': 'Indian roots',
  'world-traditions': 'World traditions',
  'techniques-type': 'Techniques, media and type',
};
const AXES = ['ornament', 'geometry', 'temperature', 'time', 'hand', 'volume', 'density'];
const md = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const era = (e) => {
  if (!e) return '';
  const y = (n) => (n == null ? 'now' : n < 0 ? `${-n} BCE` : String(n));
  return `${y(e.start)} – ${y(e.end)}${e.note ? ` (${e.note})` : ''}`;
};

function entry(s, byId) {
  const L = [];
  const link = (id) => (byId.has(id) ? `[${byId.get(id).name}](${byId.get(id).family}.md#${id})` : id);
  L.push(`<a id="${s.id}"></a>`, `### ${s.name}`, '');
  L.push(`\`${s.id}\` · ${s.kind} · ${era(s.era)}${s.aka?.length ? ` · also ${s.aka.join(', ')}` : ''}`, '');
  L.push(s.summary, '');
  const o = s.origin || {};
  const origin = [o.places?.length && `**Places:** ${o.places.join('; ')}`, o.people?.length && `**People:** ${o.people.join('; ')}`, o.institutions?.length && `**Institutions:** ${o.institutions.join('; ')}`, o.works?.length && `**Works to study:** ${o.works.join('; ')}`].filter(Boolean);
  if (origin.length) L.push(origin.join('  \n'), '');
  L.push(`**Principles:** ${s.principles.join('; ')}.`, '');
  if (s.signature_moves?.length) L.push(`**Signature moves:** ${s.signature_moves.join('; ')}.`, '');
  if (s.recipe?.length) L.push('**How to make it**', '', ...s.recipe.map((x, i) => `${i + 1}. ${x}`), '');
  if (s.excludes?.length) L.push(`**It never:** ${s.excludes.join('; ')}.`, '');
  const val = s.values || {};
  if (val.colors?.length) L.push(`**Starting colours:** ${val.colors.map((c) => `\`${c.hex}\` ${c.role}${c.name ? ` (${c.name})` : ''}`).join(' · ')}  `);
  if (val.typefaces?.length) L.push(`**Typefaces:** ${val.typefaces.map((t) => `${t.name} for ${t.role}${t.free_alternative ? ` (free: ${t.free_alternative})` : ''}${t.note ? `, ${t.note}` : ''}`).join('; ')}  `);
  if (val.proportions?.length) L.push(`**Proportions and system:** ${val.proportions.join('; ')}`, '');
  const v = s.visual || {};
  L.push('| Palette | Type | Composition | Texture and material | Motifs | Motion |', '| --- | --- | --- | --- | --- | --- |');
  L.push(`| ${md((v.palette || []).join(', '))} | ${md((v.type || []).join(', '))} | ${md((v.composition || []).join(', '))} | ${md((v.texture_material || []).join(', '))} | ${md((v.motifs || []).join(', '))} | ${md(v.motion)} |`, '');
  L.push(`**Axes:** ${AXES.map((k) => `${k} ${s.axes[k]}`).join(' · ')}  `);
  L.push(`**Mood:** ${s.mood.join(', ')}  `);
  L.push(`**Best for:** ${s.best_for.join('; ')}  `);
  if (s.avoid_for?.length) L.push(`**Avoid for:** ${s.avoid_for.join('; ')}  `);
  L.push(`**Prompt terms:** ${s.prompt_terms.join(', ')}  `);
  L.push(`**Clichés to avoid:** ${s.cliches.join('; ')}  `);
  if (s.accessibility) L.push(`**Accessibility:** ${s.accessibility}  `);
  if (s.cultural_note && s.cultural_note !== 'none') L.push(`**Cultural note:** ${s.cultural_note}  `);
  const rel = s.relations || {};
  const rels = [['Influenced by', rel.influenced_by], ['Influenced', rel.influenced], ['Related', rel.related], ['Contrasts with', rel.contrasts], ['Blends well with', rel.blends_well]].filter(([, l]) => l?.length);
  if (rels.length) L.push('', rels.map(([k, l]) => `**${k}:** ${l.map(link).join(', ')}`).join('  \n'));
  const notes = Object.entries(s.blend_notes || {});
  if (notes.length) {
    L.push('', '**Blend treatments**', '', '| With | This style supplies | The other supplies | Treatment | Ratio |', '| --- | --- | --- | --- | --- |');
    for (const [t, n] of notes) L.push(`| ${link(t)} | ${md(n.this_supplies)} | ${md(n.other_supplies)} | ${md(n.treatment)} | ${md(n.ratio)} |`);
  }
  L.push('', `Sources: ${s.sources.map((x) => `[${md(x.title)}](${x.url})`).join(' · ')}`, '');
  return L.join('\n');
}

function pages(g) {
  const out = new Map();
  const byFamily = {};
  for (const s of g.styles) (byFamily[s.family] ||= []).push(s);
  const order = Object.keys(FAMILIES).filter((f) => byFamily[f]).concat(Object.keys(byFamily).filter((f) => !FAMILIES[f]));
  const idx = ['# Atlas of design styles', '', `${g.styles.length} styles in ${order.length} families. Generated from \`data/styles.json\` by \`scripts/build-atlas.mjs\`; edit the data, not these pages.`, ''];
  for (const f of order) {
    const list = byFamily[f].sort((a, b) => (a.era?.start ?? 0) - (b.era?.start ?? 0) || a.name.localeCompare(b.name));
    idx.push(`## [${FAMILIES[f] || f}](${f}.md)`, '', '| Style | Era | In one line |', '| --- | --- | --- |');
    for (const s of list) idx.push(`| [${md(s.name)}](${f}.md#${s.id}) | ${md(era(s.era))} | ${md(s.mood.slice(0, 3).join(', '))}; ${md(s.best_for[0])} |`);
    idx.push('');
    const page = [`# ${FAMILIES[f] || f}`, '', `${list.length} styles, oldest first. Generated from \`data/styles.json\`; edit the data, not this page. [Back to the index](index.md).`, ''];
    for (const s of list) page.push(entry(s, g.byId));
    out.set(`${f}.md`, page.join('\n'));
  }
  out.set('index.md', idx.join('\n'));
  return out;
}

const g = load();
const { problems } = validate(g);
if (problems.length) {
  for (const p of problems) console.error(`error ${p}`);
  process.exit(1);
}
const want = pages(g);
if (process.argv.includes('--check')) {
  const stale = [...want].filter(([f, c]) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), 'utf8') !== c).map(([f]) => f);
  const extra = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter((f) => !want.has(f)) : [];
  if (stale.length || extra.length) {
    console.error(`atlas out of date: ${[...stale, ...extra.map((f) => `${f} (no longer generated)`)].join(', ')}. Run node scripts/build-atlas.mjs.`);
    process.exit(1);
  }
  console.log(`atlas up to date: ${want.size} pages`);
} else {
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of fs.readdirSync(OUT)) if (!want.has(f)) fs.rmSync(path.join(OUT, f));
  for (const [f, c] of want) fs.writeFileSync(path.join(OUT, f), c);
  console.log(`wrote ${want.size} atlas pages for ${g.styles.length} styles`);
}
