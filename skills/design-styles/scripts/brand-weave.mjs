#!/usr/bin/env node
// brand-weave: connect a brand to the style atlas. It finds the styles a brand already sits closest to, and for a
// chosen style writes the weave: what the brand keeps (its colours and fonts, always), what the style brings (structure,
// layout, texture, motion, how colour and type are used), the full palette and type pairing, and the conflicts.
// Rule: the brand core wins; the style adapts. Read-only: no network, no dependencies, no writes.
// Works best with the sibling skills color-palette and type-pairing installed; degrades without them.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { load, resolve } from './style-graph.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SIB = (skill, file) => path.join(HERE, '..', '..', skill, 'scripts', file);

export class WeaveError extends Error {
  constructor(code, message, detail) { super(message); this.code = code; this.detail = detail; }
}

async function sibling(skill, file) {
  const p = SIB(skill, file);
  if (!fs.existsSync(p)) return null;
  try { return await import(pathToFileURL(p).href); } catch { return null; }
}

const SANS = ['humanist-sans', 'geometric-sans', 'grotesque-sans', 'neo-grotesque-sans', 'rounded-sans', 'condensed-sans'];
const SERIF = ['old-style-serif', 'transitional-serif', 'didone', 'slab', 'glyphic'];
const group = (cls) => (!cls ? null : SANS.includes(cls) ? 'sans' : SERIF.includes(cls) ? 'serif' : ['script', 'handwriting'].includes(cls) ? 'hand' : cls);
const FONT_AXES = { // rough positions a typeface class implies on the atlas axes (design judgement)
  'geometric-sans': { geometry: 8, hand: 1 }, 'neo-grotesque-sans': { geometry: 7, hand: 1 }, 'grotesque-sans': { geometry: 6, hand: 2 },
  'humanist-sans': { geometry: 5, hand: 4 }, 'rounded-sans': { geometry: 6, hand: 3 }, 'condensed-sans': { geometry: 7, hand: 2 },
  'old-style-serif': { geometry: 4, hand: 5, time: 2 }, 'transitional-serif': { geometry: 5, hand: 4, time: 3 }, didone: { geometry: 6, hand: 3, ornament: 5, time: 3 },
  slab: { geometry: 6, hand: 3 }, glyphic: { geometry: 4, hand: 5, ornament: 4 }, script: { geometry: 2, hand: 9, ornament: 6 },
  handwriting: { geometry: 2, hand: 9 }, blackletter: { geometry: 5, hand: 7, ornament: 8, time: 1 }, mono: { geometry: 8, hand: 1, time: 6 }, display: {},
};

const SHAPE = 'brand.json is {"colors": [{"hex", "name?", "role?"}], "fonts": [{"family", "role?"}], "mood": [...], "rules": [...]}; see references/brand-intake.md.';

/** A list field: a single string becomes a one-item list; numbers become strings; any other type is refused. */
function textList(b, key) {
  const v = b[key];
  if (v === undefined || v === null) return [];
  if (typeof v === 'string') return v.trim() ? [v] : [];
  if (!Array.isArray(v)) throw new WeaveError('WEAVE_E_BRAND', `brand.json "${key}" must be a list of words or sentences, not ${typeof v}.`, SHAPE);
  return v.filter((x) => typeof x === 'string' || typeof x === 'number').map(String);
}

/**
 * Check and normalise a brand: colours given as strings become {hex}, {value} becomes {hex}, and mood, rules, voice
 * and scripts given as one string become one-item lists. Anything that cannot be read is a WEAVE_E_BRAND.
 */
export function normaliseBrand(b) {
  if (!b || typeof b !== 'object' || Array.isArray(b)) throw new WeaveError('WEAVE_E_BRAND', 'brand.json must hold one object.', SHAPE);
  if (!Array.isArray(b.colors) || !b.colors.length) throw new WeaveError('WEAVE_E_BRAND', 'brand.json has no colours.', 'Run brand-read on the brand files, or add a "colors" array of {hex, name?, role?}.');
  const colors = b.colors.map((c, i) => {
    if (typeof c === 'string') return { hex: c };
    if (c && typeof c === 'object' && typeof (c.hex ?? c.value) === 'string') {
      const out = { ...c, hex: c.hex ?? c.value };
      if (out.name !== undefined && typeof out.name !== 'string') out.name = String(out.name);
      if (out.role !== undefined && typeof out.role !== 'string') delete out.role;
      return out;
    }
    throw new WeaveError('WEAVE_E_BRAND', `brand.json colour ${i + 1} has no hex value.`, SHAPE);
  });
  if (b.fonts !== undefined && b.fonts !== null && !Array.isArray(b.fonts)) throw new WeaveError('WEAVE_E_BRAND', `brand.json "fonts" must be a list, not ${typeof b.fonts}.`, SHAPE);
  const fonts = (b.fonts || []).map((f, i) => {
    if (typeof f === 'string' && f.trim()) return { family: f.trim() };
    if (f && typeof f === 'object' && typeof f.family === 'string' && f.family.trim()) return { ...f, ...(f.role !== undefined && typeof f.role !== 'string' ? { role: undefined } : {}) };
    throw new WeaveError('WEAVE_E_BRAND', `brand.json font ${i + 1} has no family name.`, SHAPE);
  });
  const scripts = textList(b, 'scripts');
  return { ...b, name: typeof b.name === 'string' ? b.name : b.name === undefined || b.name === null ? '' : String(b.name), colors, fonts, mood: textList(b, 'mood'), rules: textList(b, 'rules'), voice: textList(b, 'voice'), ...(scripts.length ? { scripts } : { scripts: undefined }) };
}

export function readBrand(file) {
  let b;
  try { b = JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (err) { throw new WeaveError('WEAVE_E_BRAND', `Could not read ${file} as JSON.`, err.code === 'ENOENT' ? 'File not found.' : err.message); }
  return normaliseBrand(b);
}

/** Everything the brand tells us, measured. */
export async function profile(brand) {
  const P = await sibling('color-palette', 'palette.mjs');
  const T = await sibling('type-pairing', 'type-pair.mjs');
  if (!P) throw new WeaveError('WEAVE_E_SIBLING', 'brand-weave needs the color-palette skill installed beside design-styles.', 'Install it with: npx kosha-skills add color-palette');
  const colors = brand.colors.map((c, i) => {
    let rgb;
    try { rgb = P.parse(c.hex); } catch (err) { throw new WeaveError('WEAVE_E_BRAND', `brand.json colour ${i + 1}, "${String(c.hex).slice(0, 60)}", is not a colour the palette tool reads.`, err.detail || err.message); }
    const [L, C, h] = P.toOklch(rgb);
    return { ...c, hex: P.hex(rgb), L, C, h };
  });
  let tdb = null;
  try { tdb = T ? T.load() : null; } catch { tdb = null; }
  const classify = (name) => { if (!T || !tdb) return null; try { const r = T.classify(name, tdb); return r?.class || r?.record?.class || null; } catch { return null; } };
  const fonts = brand.fonts.map((f) => ({ ...f, class: classify(f.family) }));
  // Estimated axes, only where the brand gives evidence.
  const chromatic = colors.filter((c) => c.C > 0.04);
  const axes = {};
  if (chromatic.length) {
    const warm = chromatic.reduce((s, c) => s + ((c.h < 100 || c.h > 330) ? 1 : c.h > 190 && c.h < 300 ? -1 : 0) * c.C, 0) / chromatic.reduce((s, c) => s + c.C, 0);
    axes.temperature = Math.round(5 + warm * 4);
    axes.volume = Math.round(Math.min(10, 1 + (chromatic.reduce((s, c) => s + c.C, 0) / chromatic.length) * 36));
  } else { axes.temperature = 5; axes.volume = 2; }
  for (const f of fonts) for (const [k, v] of Object.entries(FONT_AXES[f.class] || {})) axes[k] = axes[k] === undefined ? v : Math.round((axes[k] + v) / 2);
  return { P, T, tdb, colors, fonts, axes, classify };
}

/** Rank styles by how close the brand already sits to them: colour 50%, type 30%, mood 20% (renormalised over what is known). */
export async function match(brand, { limit = 8 } = {}) {
  brand = normaliseBrand(brand);
  limit = checkLimit(limit);
  const g = load();
  const pr = await profile(brand);
  const { P } = pr;
  const moods = new Set((brand.mood || []).map((m) => String(m).toLowerCase().slice(0, 5)));
  const res = g.styles.map((s) => {
    const sc = s.values.colors.map((c) => c.hex);
    const nearest = pr.colors.map((bc) => { let best = null; for (const h of sc) { const d = P.deltaE(bc.hex, h); if (!best || d < best.d) best = { d, h, name: s.values.colors.find((x) => x.hex === h)?.name }; } return { brand: bc.hex, ...best }; });
    const colourFit = nearest.reduce((t, n) => t + Math.max(0, 1 - n.d / 0.22), 0) / nearest.length;
    let typeFit = null;
    const brandGroups = pr.fonts.map((f) => group(f.class)).filter(Boolean);
    if (brandGroups.length) {
      const styleClasses = s.values.typefaces.map((t) => pr.classify(t.name) || pr.classify(t.free_alternative)).filter(Boolean);
      const styleGroups = new Set(styleClasses.map(group));
      typeFit = styleClasses.length ? brandGroups.filter((x) => styleGroups.has(x)).length / brandGroups.length : null;
    }
    const moodFit = moods.size ? (s.mood || []).filter((m) => moods.has(m.toLowerCase().slice(0, 5))).length / Math.min(moods.size, 3) : null;
    const parts = [[colourFit, 0.5], [typeFit, 0.3], [moodFit, 0.2]].filter(([v]) => v !== null);
    const score = parts.reduce((t, [v, w]) => t + v * w, 0) / parts.reduce((t, [, w]) => t + w, 0);
    return { id: s.id, name: s.name, family: s.family, score: Math.round(score * 100), colourFit: +colourFit.toFixed(2), typeFit: typeFit === null ? null : +typeFit.toFixed(2), moodFit: moodFit === null ? null : +Math.min(1, moodFit).toFixed(2), nearest: nearest.filter((n) => n.d < 0.12).map((n) => `${n.brand} ≈ ${n.name} ${n.h}`) };
  }).sort((a, b) => b.score - a.score);
  return { profile: { axes: pr.axes, fonts: pr.fonts.map((f) => `${f.family}${f.class ? ` (${f.class})` : ''}`), typePairing: Boolean(pr.T) }, matches: res.slice(0, limit) };
}

/** The weave for one style: brand core kept, the style's way of deciding applied around it. */
export async function weave(brand, styleId) {
  brand = normaliseBrand(brand);
  const g = load();
  const s = resolve(g, styleId);
  const pr = await profile(brand);
  const { P, T } = pr;
  let palette;
  try { palette = P.fromBrand(brand); }
  catch (err) { throw new WeaveError('WEAVE_E_BRAND', 'The palette tool could not build a palette from this brand.', `${err.code || err.name}: ${err.message}`); }
  // How the style spends colour: its roles mapped onto the brand's nearest colours. The brand supplies every hex.
  const colourUse = s.values.colors.map((c) => {
    let best = null;
    for (const bc of pr.colors) { const d = P.deltaE(bc.hex, c.hex); if (!best || d < best.d) best = { d, hex: bc.hex, name: bc.name }; }
    return { styleRole: c.role, styleColour: `${c.name} ${c.hex}`, brandColour: best.hex + (best.name ? ` (${best.name})` : ''), close: best.d < 0.1 };
  });
  const missing = colourUse.filter((u) => !u.close && ['accent', 'secondary', 'signal'].includes(u.styleRole));
  // Type: brand fonts stay in their roles; empty roles are filled from the style's candidates through type-pairing.
  const kept = pr.fonts.map((f) => ({ family: f.family, role: f.role || 'unassigned', class: f.class }));
  const roles = new Set(kept.map((f) => f.role));
  const type = { kept, added: [], warnings: [] };
  if (T && pr.tdb) {
    try {
      const anchor = kept.find((f) => f.role === 'display' || f.role === 'body') || kept[0];
      const sugg = T.suggest({ anchor: anchor?.family, style: s.id, scripts: brand.scripts || ['latin'] }, pr.tdb) || [];
      const top = sugg[0];
      if (top) {
        for (const role of ['display', 'body', 'mono']) if (!roles.has(role) && top[role]) type.added.push({ role, family: typeof top[role] === 'string' ? top[role] : top[role].family, why: (top.reasons || []).slice(0, 2).join('; ') });
        type.warnings.push(...(top.warnings || []));
      }
    } catch (err) { type.warnings.push(`type-pairing could not suggest companions (${err.code || err.message}).`); }
  } else type.warnings.push('type-pairing is not installed beside design-styles, so no companion faces were suggested. Install it with: npx kosha-skills add type-pairing');
  const styleGroups = new Set(s.values.typefaces.map((t) => group(pr.classify(t.name) || pr.classify(t.free_alternative))).filter(Boolean));
  for (const f of kept) if (f.class && styleGroups.size && !styleGroups.has(group(f.class))) type.warnings.push(`${f.family} is ${group(f.class)}, while ${s.name} usually speaks through ${[...styleGroups].join(' and ')}. Keep ${f.family}; carry the style through layout, scale, texture and a companion face used sparingly for display, not by replacing the brand face.`);
  // Conflicts on the axes the brand gives evidence for.
  const conflicts = Object.entries(pr.axes).map(([k, v]) => ({ axis: k, brand: v, style: s.axes[k], gap: Math.abs(v - s.axes[k]) })).filter((c) => c.gap >= 4)
    .map((c) => ({ ...c, resolve: `The brand sits at ${c.brand} on ${c.axis} and ${s.name} at ${c.style}. Keep the brand's position in colour and type; express the style's ${c.axis} through ${c.axis === 'temperature' ? 'imagery, texture and the proportion of warm to cool areas' : c.axis === 'volume' ? 'scale contrast and how much area the accent covers' : c.axis === 'geometry' || c.axis === 'hand' ? 'layout, shapes, illustration and edges' : 'pattern, framing and detail'}, not by changing brand colours or fonts.` }));
  return {
    brand: brand.name || 'unnamed brand', style: { id: s.id, name: s.name, summary: s.summary },
    keep: { colours: pr.colors.map((c) => c.hex + (c.name ? ` ${c.name}` : '')), fonts: kept.map((f) => f.family), rules: brand.rules || [] },
    styleBrings: { principles: s.principles, signatureMoves: s.signature_moves, recipe: s.recipe, composition: s.visual.composition, texture: s.visual.texture_material, motion: s.visual.motion, proportions: s.values.proportions, leaveOut: [...(s.excludes || []), ...(s.cliches || [])] },
    colourUse, missingInBrand: missing.map((m) => `${s.name} leans on a ${m.styleRole} (${m.styleColour}) the brand does not have. Use the brand colour nearest in role (${m.brandColour}) or a tint from its ramp; add a new hue only with the brand owner's approval.`),
    palette: { light: palette.light, dark: palette.dark, notes: palette.notes },
    type, conflicts, culturalNote: s.cultural_note, accessibility: s.accessibility,
  };
}

function render(w) {
  const L = [`# ${w.brand} woven with ${w.style.name}`, '', w.style.summary, '', '## The brand keeps', `- Colours: ${w.keep.colours.join(', ')}`, `- Fonts: ${w.keep.fonts.join(', ') || 'none given'}`, ...w.keep.rules.map((r) => `- Rule: ${r}`),
    '', `## What ${w.style.name} brings`, ...w.styleBrings.signatureMoves.map((m) => `- ${m}`), `- Composition: ${w.styleBrings.composition.join('; ')}`, `- Texture: ${w.styleBrings.texture.join('; ')}`, `- Motion: ${w.styleBrings.motion}`, `- Proportions: ${w.styleBrings.proportions.join('; ')}`,
    '', '## How colour is used (style role → brand colour)', ...w.colourUse.map((u) => `- ${u.styleRole}: the style's ${u.styleColour} → ${u.brandColour}${u.close ? '' : ' (nearest, not close)'}`), ...w.missingInBrand.map((m) => `- ${m}`),
    '', '## Palette (brand core kept, rest derived)', ...Object.entries(w.palette.light).map(([k, v]) => `- ${k}: ${v} / dark ${w.palette.dark[k]}`), ...w.palette.notes.map((n) => `- Note: ${n}`),
    '', '## Type', ...w.type.kept.map((f) => `- Keep ${f.family} (${f.role}${f.class ? `, ${f.class}` : ''})`), ...w.type.added.map((f) => `- Add ${f.family} for ${f.role}${f.why ? `: ${f.why}` : ''}`), ...w.type.warnings.map((x) => `- Note: ${x}`),
    '', '## Conflicts and how to settle them', ...(w.conflicts.length ? w.conflicts.map((c) => `- ${c.resolve}`) : ['- None on the axes the brand gives evidence for.']),
    '', '## Leave out', ...w.styleBrings.leaveOut.map((x) => `- ${x}`), '', `Accessibility: ${w.accessibility}`, `Cultural note: ${w.culturalNote}`];
  return L.join('\n');
}

export const MAX_LIMIT = 50;
/** --limit is a whole number from 1 to MAX_LIMIT; anything else is refused rather than silently changed. */
function checkLimit(v) {
  const n = typeof v === 'string' && /^\s*\d+\s*$/.test(v) ? Number(v) : v;
  if (!Number.isInteger(n) || n < 1 || n > MAX_LIMIT) throw new WeaveError('WEAVE_E_ARG', `--limit must be a whole number from 1 to ${MAX_LIMIT}; got "${String(v).slice(0, 40)}".`, 'For example: brand-weave match brand.json --limit 5');
  return n;
}

const HELP = `brand-weave: connect a brand to the style atlas. The brand core wins; the style adapts.

  brand-weave match <brand.json> [--limit 8]      styles the brand already sits closest to, and why
  brand-weave weave <brand.json> <style-id>        the full weave for one style
  Add --json for machine output.
Make brand.json with: brand-read <files...> > brand.json  (or by hand; see references/brand-intake.md)`;

export async function run(argv) {
  const json = argv.includes('--json');
  const li = argv.indexOf('--limit');
  const pos = argv.filter((a, i) => !(li > -1 && i === li + 1) && !a.startsWith('--'));
  const [cmd, file, style] = pos;
  if (!cmd || cmd === 'help') return HELP;
  if (!file) throw new WeaveError('WEAVE_E_ARG', `${cmd} needs a brand.json file.`, HELP);
  const brand = readBrand(file);
  if (cmd === 'match') {
    const m = await match(brand, { limit: li > -1 ? checkLimit(argv[li + 1] ?? '') : 8 });
    if (json) return JSON.stringify(m, null, 2);
    return [`Brand reading: ${Object.entries(m.profile.axes).map(([k, v]) => `${k} ${v}`).join(', ')}; fonts ${m.profile.fonts.join(', ') || 'none'}${m.profile.typePairing ? '' : ' (install type-pairing for type matching)'}`, '',
      ...m.matches.map((x) => `${String(x.score).padStart(3)}  ${x.id.padEnd(32)} colour ${x.colourFit}${x.typeFit === null ? '' : `  type ${x.typeFit}`}${x.moodFit === null ? '' : `  mood ${x.moodFit}`}${x.nearest.length ? `\n     ${x.nearest.slice(0, 3).join('; ')}` : ''}`),
      '', 'Next: brand-weave weave <brand.json> <style-id>'].join('\n');
  }
  if (cmd === 'weave') {
    if (!style) throw new WeaveError('WEAVE_E_ARG', 'weave needs a style id after the brand file.', 'Find candidates with: brand-weave match <brand.json>');
    const w = await weave(brand, style);
    return json ? JSON.stringify(w, null, 2) : render(w);
  }
  throw new WeaveError('WEAVE_E_ARG', `Unknown command "${cmd}".`, HELP);
}

// Run as a CLI only when this file is the entry point. Compare real paths: skills folders are often symlinks
// (and macOS temp folders sit behind /var -> /private/var), so plain path comparison would silently skip the CLI.
const isEntry = () => { try { return Boolean(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } };
if (isEntry()) {
  run(process.argv.slice(2)).then((o) => process.stdout.write(o + '\n')).catch((err) => {
    // Every failure leaves with a stable code; an unexpected one is WEAVE_E_INTERNAL, never a raw stack trace.
    const e = typeof err?.code === 'string' && /_E_/.test(err.code) ? err : new WeaveError('WEAVE_E_INTERNAL', 'brand-weave failed unexpectedly.', `${err?.name || 'Error'}: ${err?.message || err}`);
    process.stderr.write(`error ${e.code}: ${e.message}\n  ${e.detail || ''}\n`);
    process.exit(2);
  });
}
