#!/usr/bin/env node
// ds: plan, generate, document and audit a design system from a brief, a product context, a design style and a brand.
// Tool-agnostic: tokens come out as Design Tokens (DTCG), CSS custom properties, a Tailwind theme or Figma variables;
// specs and docs come out as Markdown. Read-only: no network, no dependencies, writes only to stdout.
// Uses the sibling Kosha skills when installed beside it: design-styles (style axes), color-palette (colour roles),
// type-pairing (faces and scale) and motion-design (motion bundles, which this file mirrors).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DATA = (f) => path.join(HERE, '..', 'data', f);
const SIB = (skill, ...p) => path.join(HERE, '..', '..', skill, ...p);

export class DSError extends Error {
  constructor(code, message, detail) { super(message); this.code = code; this.detail = detail; }
}

const readJSON = (file, code, what) => {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (err) { throw new DSError(code, `Could not read ${what}.`, `${file}: ${err.code === 'ENOENT' ? 'not found' : err.message}`); }
};
export const contexts = () => readJSON(DATA('contexts.json'), 'DS_E_DATA', 'the product contexts');
export const components = () => readJSON(DATA('components.json'), 'DS_E_DATA', 'the component catalogue');

async function sibling(skill, file) {
  const p = SIB(skill, 'scripts', file);
  if (!fs.existsSync(p)) return null;
  try { return await import(pathToFileURL(p).href); } catch { return null; }
}

// ---------- inputs ----------

const words = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);

export function pickContext(id, brief) {
  const all = contexts();
  if (id) {
    const c = all.find((x) => x.id === id);
    if (!c) throw new DSError('DS_E_CONTEXT', `No product context called "${id}".`, `Choose one of: ${all.map((x) => x.id).join(', ')}`);
    return { context: c, why: 'given' };
  }
  const w = new Set(words(brief));
  const text = ` ${words(brief).join(' ')} `;
  // Generic words (app, tool, site, service) count for little, so "mobile banking app" lands on finance, not SaaS.
  const GENERIC = new Set(['app', 'tool', 'site', 'website', 'service', 'product', 'data', 'admin']);
  const hit = (k) => (k.includes(' ') ? text.includes(` ${k} `) : w.has(k));
  const scored = all.map((c, i) => ({ c, i, n: c.words.filter(hit).reduce((t, k) => t + (GENERIC.has(k) ? 0.25 : 1), 0) })).sort((a, b) => b.n - a.n || a.i - b.i);
  if (!scored[0].n) return { context: all.find((x) => x.id === 'saas-app'), why: 'no context words in the brief, so the general product default; pass --context to choose' };
  const tie = scored.filter((x) => x.n === scored[0].n).map((x) => x.c.id);
  return { context: scored[0].c, why: `the brief mentions ${scored[0].c.words.filter(hit).join(', ')}${tie.length > 1 ? `; it fits ${tie.join(' and ')} equally, so pass --context to choose` : ''}` };
}

export function loadStyle(id) {
  if (!id) return null;
  const file = SIB('design-styles', 'data', 'styles.json');
  if (!fs.existsSync(file)) throw new DSError('DS_E_SIBLING', 'A style was named but design-styles is not installed beside this skill.', 'Install it with: npx kosha-skills add design-styles');
  const styles = readJSON(file, 'DS_E_DATA', 'the style atlas');
  const s = styles.find((x) => x.id === id || x.name.toLowerCase() === String(id).toLowerCase());
  if (!s) throw new DSError('DS_E_STYLE', `No style called "${id}".`, 'Find one with: node ../design-styles/scripts/style-graph.mjs suggest --for "<brief>"');
  return s;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const round = (v, step = 1) => Math.round(v / step) * step;

/**
 * Turn context + style axes into system parameters. Every parameter carries the reason it was chosen, so the
 * plan can show its working. Overrides (density, radius, ratio, motion) win over everything.
 */
export function parameters({ context, style, overrides = {} }) {
  const ax = style?.axes || { ornament: 3, geometry: 6, temperature: 5, time: 6, hand: 3, volume: 4, density: 5 };
  const why = {};
  // Density: the context sets the default; a style at either end of the density axis nudges it one step.
  const order = ['compact', 'comfortable', 'spacious'];
  let d = order.indexOf(context.density);
  why.density = `${context.name} defaults to ${context.density}`;
  if (style && ax.density >= 8 && d > 0) { d--; why.density += `; ${style.name} is dense (${ax.density}/10), one step tighter`; }
  if (style && ax.density <= 2 && d < 2) { d++; why.density += `; ${style.name} is sparse (${ax.density}/10), one step looser`; }
  const density = overrides.density || order[d];
  if (overrides.density) why.density = 'given';
  // Radius: geometric, machined styles go sharp; handmade, soft styles go round.
  const r = clamp(round(2 + ax.hand * 0.9 - (ax.geometry - 5) * 0.6), 0, 16);
  // A style that records its own radius wins over the axis estimate ("corner radius 24-40px" -> the low end, for controls).
  const said = style ? [...style.values.proportions, ...style.signature_moves, ...style.recipe].join(' | ') : '';
  const rm = said.match(/radius (?:at |of )?(\d+)(?:\s*(?:-|to)\s*(\d+))?\s*px/i) || said.match(/(?:border )?radius at zero|zero radius|no rounded corners/i);
  const fromStyle = rm ? (rm[1] !== undefined ? Math.min(+rm[1], 24) : 0) : null;
  const radiusBase = overrides.radius !== undefined ? +overrides.radius : fromStyle ?? r;
  why.radius = overrides.radius !== undefined ? 'given' : fromStyle !== null ? `${style.name} records "${rm[0]}"` : `hand ${ax.hand}/10 and geometry ${ax.geometry}/10 give a ${radiusBase}px control radius`;
  // Type scale: louder styles take a wider ratio; dense contexts cap it so tables do not shout.
  let ratio = +(1.125 + ax.volume * 0.025).toFixed(3);
  if (context.id === 'editorial' || context.id === 'marketing-site') ratio += 0.05;
  if (density === 'compact') ratio = Math.min(ratio, 1.2);
  ratio = +(overrides.ratio || clamp(ratio, 1.1, 1.414)).toFixed(3);
  why.ratio = overrides.ratio ? 'given' : `volume ${ax.volume}/10${context.id === 'editorial' || context.id === 'marketing-site' ? ', plus a display-led context' : ''}${density === 'compact' ? ', capped for compact density' : ''}`;
  // Elevation: flat, geometric, quiet styles use borders; others use soft tinted shadows.
  const hard = /zero blur|hard (offset )?(drop )?shadow/i.test(said);
  const elevation = overrides.elevation || (hard ? 'hard' : ax.geometry >= 7 && ax.ornament <= 3 && ax.volume <= 5 && !(/shadow/i.test(said) && !/no (drop )?shadows?/i.test(said)) ? 'borders' : /shadow/i.test(said) && /inner|inset|opposite/i.test(said) ? 'soft' : ax.hand >= 6 ? 'soft' : 'shadows');
  why.elevation = overrides.elevation ? 'given' : elevation === 'hard' ? `${style.name} uses hard offset shadows with no blur` : elevation === 'borders' ? 'a flat, geometric style separates surfaces with lines, not shadows' : elevation === 'soft' ? 'a handmade style takes wide, faint shadows' : 'standard shadows, tinted with the ink';
  // Motion: the context's bundle, adjusted by the style (motion-design's four bundles).
  let motion = context.motion;
  if (style) {
    if (ax.volume >= 8 && ax.time >= 6 && !['enterprise-data', 'fintech', 'government-service', 'health'].includes(context.id)) motion = 'expressive';
    else if (ax.volume <= 3 && motion === 'lively') motion = 'calm';
  }
  motion = overrides.motion || motion;
  why.motion = overrides.motion ? 'given' : `${context.name} suggests ${context.motion}${motion !== context.motion ? `; ${style.name} moves it to ${motion}` : ''}`;
  const baseFont = +(overrides.base || context.base_font);
  return { density, radiusBase, ratio, elevation, motion, baseFont, why };
}

// ---------- tokens ----------
//
// One Design Tokens Community Group (DTCG) tree, references rooted at the top ({color.palette.accent.600}).
// Every token carries $extensions["com.kosha"].tier: primitive (raw values), semantic (roles, references only) or
// component (one component's choices, references only). Modes live in $extensions["com.kosha"].modes:
// { dark: <value> } on colour roles and elevation, { compact, comfortable, spacious } on control sizes.
// $value always holds the default (light, the chosen density). `ds tokens --mode dark` resolves a dark file.

const MOTION = {
  precise: { instant: 80, fast: 120, base: 180, slow: 220, moment: 400, standard: [0.2, 0, 0, 1], enter: [0, 0, 0.2, 1], exit: [0.4, 0, 1, 1] },
  calm: { instant: 80, fast: 150, base: 260, slow: 320, moment: 600, standard: [0.2, 0, 0, 1], enter: [0.05, 0.7, 0.1, 1], exit: [0.3, 0, 0.8, 0.15] },
  lively: { instant: 80, fast: 150, base: 240, slow: 300, moment: 600, standard: [0.2, 0, 0, 1], enter: [0.05, 0.7, 0.1, 1], exit: [0.3, 0, 0.8, 0.15] },
  expressive: { instant: 80, fast: 180, base: 320, slow: 450, moment: 800, standard: [0.2, 0, 0, 1], enter: [0.05, 0.7, 0.1, 1], exit: [0.3, 0, 0.8, 0.15] },
};
const SPACE = [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128];
const CONTROL = { compact: { sm: 24, md: 32, lg: 40 }, comfortable: { sm: 32, md: 40, lg: 48 }, spacious: { sm: 40, md: 48, lg: 56 } };
const TOUCH_FLOOR = { sm: 36, md: 44, lg: 52 }; // touch-first contexts: 44px targets for the default control
const KOSHA = 'com.kosha';
const r4 = (n) => Math.round(n * 10000) / 10000;

function typeScale(base, ratio) {
  const steps = { xs: -2, sm: -1, md: 0, lg: 1, xl: 2, '2xl': 3, '3xl': 4, '4xl': 5, '5xl': 6 };
  const out = Object.fromEntries(Object.entries(steps).map(([k, n]) => [k, round(base * ratio ** n, 1)]));
  out.xs = Math.max(12, out.xs); // nothing below 12px, whatever the ratio
  out.sm = Math.max(out.xs + 1, out.sm);
  return out;
}

/** Value encoders for the DTCG version being written. 2025.10 is the first stable format; 'draft' is the older string form. */
function encoders(version) {
  const v25 = version !== 'draft';
  const hexToRgb = (hex) => [1, 3, 5].map((i) => r4(parseInt(hex.slice(i, i + 2), 16) / 255));
  return {
    color: (hex, alpha = 1) => (v25 ? { colorSpace: 'srgb', components: hexToRgb(hex), alpha, hex: hex.toUpperCase() } : alpha === 1 ? hex.toUpperCase() : `${hex.toUpperCase()}${Math.round(alpha * 255).toString(16).padStart(2, '0').toUpperCase()}`),
    dim: (n, unit = 'px') => (v25 ? { value: n, unit } : `${n}${unit}`),
    dur: (ms) => (v25 ? { value: ms, unit: 'ms' } : `${ms}ms`),
  };
}

const tok = (type, value, tier, extra = {}) => ({ $type: type, $value: value, $extensions: { [KOSHA]: { tier, ...extra } } });
const ref = (p) => `{${p}}`;
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'colour';

/** The whole token set. */
export async function tokens(input) {
  const { context, style, brand, overrides = {}, scripts = ['latin'], version = '2025.10' } = input;
  const p = parameters({ context, style, overrides });
  const enc = encoders(version);
  const notes = [];
  const P = await sibling('color-palette', 'palette.mjs');
  if (!P) throw new DSError('DS_E_SIBLING', 'design-system needs the color-palette skill installed beside it for colour tokens.', 'Install it with: npx kosha-skills add color-palette');
  let pal;
  if (brand) pal = P.fromBrand(brand);
  else if (overrides.colors?.length) pal = P.buildRoles(P.rolesFromColors(overrides.colors));
  else if (style) pal = P.fromStyle(style.id);
  else throw new DSError('DS_E_INPUT', 'Tokens need a source of colour: a --brand file, a --style or --colors.', 'For example: ds tokens --style swiss-international --context fintech');
  if (overrides.colors?.length && style) notes.push('--colors was given, so it sets the palette; the style still sets type, radius, elevation and motion.');
  notes.push(...pal.notes);

  // ---- type faces: brand first, then type-pairing (which leads with the style's own faces), then the style's list.
  let faces = { display: null, body: null, mono: null }, typeNote = '', suggestion = null, TPdb = null;
  for (const f of brand?.fonts || []) if (f.role && faces[f.role] === null) faces[f.role] = f.family;
  const TP = await sibling('type-pairing', 'type-pair.mjs');
  if (TP) {
    try {
      TPdb = TP.load();
      const anchor = faces.display || faces.body || undefined;
      const s = TP.suggest({ anchor, style: style?.id, scripts, free: !brand, brief: style ? undefined : `${context.name}: ${context.examples}`, roles: ['display', 'body', 'mono'] }, TPdb)?.[0];
      suggestion = s;
      const name = (x) => (typeof x === 'string' ? x : x?.family);
      if (s) for (const role of ['display', 'body', 'mono']) if (!faces[role] && name(s[role])) faces[role] = name(s[role]);
      if (s?.reasons?.length) typeNote = s.reasons.slice(0, 2).join('; ');
    } catch (err) { notes.push(`type-pairing could not suggest faces (${err.code || err.message}).`); }
  }
  if (style && !faces.body) faces.body = style.values.typefaces.find((t) => t.role === 'body')?.free_alternative || style.values.typefaces[0]?.free_alternative || null;
  if (style && !faces.display) faces.display = style.values.typefaces.find((t) => t.role === 'display')?.free_alternative || faces.body;
  if (!faces.body) { faces.body = 'system-ui'; notes.push('No body face from a brand, style or type-pairing, so the system stack is used. Install type-pairing for a real pairing.'); }
  faces.display ||= faces.body;
  faces.mono ||= TP ? 'JetBrains Mono' : 'ui-monospace';
  const tall = scripts.some((x) => /devanagari|bengali|tamil|telugu|kannada|malayalam|gujarati|gurmukhi|oriya|odia|sinhala|thai|lao|khmer|myanmar|tibetan|arabic/i.test(x));
  if (tall) notes.push(`Scripts ${scripts.join(', ')}: body line height raised by 0.15 for tall stacks and marks; test every text style in each script, and build layouts with CSS logical properties so right-to-left works.`);
  const familyList = (f, role) => {
    let stack = null;
    if (TP && TPdb && !/^(system-ui|ui-monospace)$/.test(f)) { try { stack = TP.cssStack(f, { scripts, partners: suggestion?.partners || [] }); } catch { stack = null; } }
    const parts = stack ? stack.split(',').map((x) => x.trim().replace(/^"|"$/g, '')) : [f, role === 'mono' ? 'monospace' : 'sans-serif'];
    return [...new Set(parts)];
  };

  const T = {}; // the tree
  const set = (path, token) => { const ks = path.split('.'); let n = T; for (const k of ks.slice(0, -1)) n = n[k] ||= {}; n[ks.at(-1)] = token; };

  // ---- colour primitives: brand colours exact, then ramps, then anything derived.
  const hexPath = new Map();
  const addColour = (path, hex, alpha = 1) => { set(path, tok('color', enc.color(hex, alpha), 'primitive')); if (alpha === 1 && !hexPath.has(hex.toUpperCase())) hexPath.set(hex.toUpperCase(), path); };
  for (const c of brand?.colors || []) addColour(`color.brand.${slug(c.name || c.hex)}`, P.hex(P.parse(c.hex)));
  if (!brand && style) for (const c of style.values.colors) addColour(`color.style.${slug(c.name)}`, c.hex);
  for (const [name, steps] of Object.entries(pal.ramps)) for (const st of steps) addColour(`color.palette.${name}.${st.step}`, st.hex);
  const colourRef = (hex, role, mode) => {
    const h = hex.toUpperCase();
    if (!hexPath.has(h)) addColour(`color.derived.${role}-${mode}`, h);
    return ref(hexPath.get(h));
  };
  const roleNames = Object.keys(pal.light);
  for (const role of roleNames) {
    const modes = pal.dark[role] ? { dark: colourRef(pal.dark[role], role, 'dark') } : {};
    set(`color.${role}`, tok('color', colourRef(pal.light[role], role, 'light'), 'semantic', { modes }));
  }
  // Scrim behind modals: the ink at half strength in light, black at 60% in dark.
  addColour('color.derived.scrim-light', pal.light.ink, 0.5);
  addColour('color.derived.scrim-dark', '#000000', 0.6);
  set('color.scrim', tok('color', ref('color.derived.scrim-light'), 'semantic', { modes: { dark: ref('color.derived.scrim-dark') } }));
  // Data visualisation: six categorical hues at equal lightness, spaced around the accent, and a sequential ramp.
  const [, aC, aH] = P.toOklch(P.parse(pal.light.accent));
  const catC = Math.min(0.15, Math.max(0.1, aC));
  for (let i = 0; i < 6; i++) {
    const h = (aH + i * 60) % 360;
    const lightHex = P.hex(P.fromOklch([0.58, catC, h]).rgb), darkHex = P.hex(P.fromOklch([0.74, catC, h]).rgb);
    addColour(`color.palette.dataviz.categorical-${i + 1}-light`, lightHex);
    addColour(`color.palette.dataviz.categorical-${i + 1}-dark`, darkHex);
    set(`color.dataviz.categorical-${i + 1}`, tok('color', ref(`color.palette.dataviz.categorical-${i + 1}-light`), 'semantic', { modes: { dark: ref(`color.palette.dataviz.categorical-${i + 1}-dark`) } }));
  }
  const seqSteps = [100, 300, 500, 700, 900];
  seqSteps.forEach((st, i) => set(`color.dataviz.sequential-${i + 1}`, tok('color', ref(`color.palette.accent.${st}`), 'semantic', { modes: { dark: ref(`color.palette.accent.${seqSteps[seqSteps.length - 1 - i]}`) } })));
  const cats = Object.fromEntries([...Array(6)].map((_, i) => [`categorical-${i + 1}`, P.hex(P.fromOklch([0.58, catC, (aH + i * 60) % 360]).rgb)]));
  const clash = P.cvdClashes(cats);
  if (clash.length) notes.push(`Chart colours: ${[...new Set(clash.map((c) => `${c.a} and ${c.b}`))].slice(0, 4).join('; ')} can look alike with some colour vision. Label series directly or vary marker shape.`);

  // ---- type
  const sizes = typeScale(p.baseFont, p.ratio);
  for (const role of ['display', 'body', 'mono']) set(`font.family.${role}`, tok('fontFamily', familyList(faces[role], role), 'primitive'));
  for (const [k, v] of Object.entries(sizes)) set(`font.size.${k}`, tok('dimension', enc.dim(v), 'primitive'));
  for (const [k, v] of Object.entries({ regular: 400, medium: 500, semibold: 600, bold: 700 })) set(`font.weight.${k}`, tok('fontWeight', v, 'primitive'));
  const normal = +((p.density === 'compact' ? 1.45 : context.id === 'editorial' ? 1.6 : 1.5) + (tall ? 0.15 : 0)).toFixed(2);
  for (const [k, v] of Object.entries({ tight: 1.15, snug: 1.3, normal })) set(`font.line-height.${k}`, tok('number', v, 'primitive'));
  set('font.letter-spacing.normal', tok('dimension', enc.dim(0), 'primitive'));
  set('font.letter-spacing.tight', tok('dimension', enc.dim(-0.02, 'rem'), 'primitive'));
  set('font.letter-spacing.wide', tok('dimension', enc.dim(0.04, 'rem'), 'primitive'));
  const text = (family, size, lh, weight, ls = 'normal') => tok('typography', { fontFamily: ref(`font.family.${family}`), fontSize: ref(`font.size.${size}`), fontWeight: ref(`font.weight.${weight}`), letterSpacing: ref(`font.letter-spacing.${ls}`), lineHeight: ref(`font.line-height.${lh}`) }, 'semantic');
  set('text.display', text('display', '5xl', 'tight', 'bold', 'tight'));
  set('text.heading-1', text('display', '4xl', 'tight', 'bold', 'tight'));
  set('text.heading-2', text('display', '3xl', 'snug', 'semibold'));
  set('text.heading-3', text('body', 'xl', 'snug', 'semibold'));
  set('text.body', text('body', 'md', 'normal', 'regular'));
  set('text.body-sm', text('body', 'sm', 'normal', 'regular'));
  set('text.label', text('body', 'sm', 'snug', 'medium'));
  set('text.caption', text('body', 'xs', 'snug', 'regular'));
  set('text.code', text('mono', 'sm', 'normal', 'regular'));

  // ---- space, radius, borders, sizes
  SPACE.forEach((v, i) => set(`space.${i}`, tok('dimension', enc.dim(v), 'primitive')));
  const sIdx = (px) => SPACE.indexOf(px);
  const semSpace = { 'inset-control': p.density === 'compact' ? 12 : 16, 'inset-card': p.density === 'compact' ? 16 : p.density === 'comfortable' ? 24 : 32, 'stack-sm': 8, 'stack-md': 16, 'stack-lg': 32, section: p.density === 'spacious' ? 96 : 64, gutter: { compact: 16, comfortable: 24, spacious: 32 }[p.density] };
  for (const [k, px] of Object.entries(semSpace)) set(`space.${k}`, tok('dimension', ref(`space.${sIdx(px)}`), 'semantic'));
  const rb = p.radiusBase;
  for (const [k, v] of Object.entries({ none: 0, sm: Math.round(rb / 2), md: rb, lg: rb * 2, full: 9999 })) set(`radius.${k}`, tok('dimension', enc.dim(v), 'primitive'));
  for (const [k, target] of Object.entries({ control: 'md', card: rb === 0 ? 'none' : 'lg', overlay: 'lg', small: 'sm', media: 'md', round: 'full' })) set(`radius.${k}`, tok('dimension', ref(`radius.${target}`), 'semantic'));
  set('border.width.thin', tok('dimension', enc.dim(1), 'primitive'));
  set('border.width.thick', tok('dimension', enc.dim(2), 'primitive'));
  const touch = Boolean(context.touch);
  for (const [dens, sz] of Object.entries(CONTROL)) for (const [k, v] of Object.entries(sz)) set(`size.control.${dens}.${k}`, tok('dimension', enc.dim(touch ? Math.max(v, TOUCH_FLOOR[k]) : v), 'primitive'));
  if (touch) notes.push(`${context.name} is touch-first, so controls are at least 44px at the default size (WCAG 2.5.8 sets 24px as the minimum target).`);
  for (const k of ['sm', 'md', 'lg']) set(`size.control-${k}`, tok('dimension', ref(`size.control.${p.density}.${k}`), 'semantic', { modes: Object.fromEntries(Object.keys(CONTROL).map((d) => [d, ref(`size.control.${d}.${k}`)])) }));

  // ---- motion
  const m = MOTION[p.motion];
  for (const k of ['instant', 'fast', 'base', 'slow', 'moment']) set(`duration.${k}`, tok('duration', enc.dur(m[k]), 'primitive'));
  for (const k of ['standard', 'enter', 'exit']) set(`easing.${k}`, tok('cubicBezier', m[k], 'primitive'));
  for (const [k, target] of Object.entries({ feedback: 'duration.instant', hover: 'duration.fast', change: 'duration.base', overlay: 'duration.slow', moment: 'duration.moment' })) set(`motion.${k}`, tok('duration', ref(target), 'semantic'));
  set('motion.easing-standard', tok('cubicBezier', ref('easing.standard'), 'semantic'));
  set('motion.easing-enter', tok('cubicBezier', ref('easing.enter'), 'semantic'));
  set('motion.easing-exit', tok('cubicBezier', ref('easing.exit'), 'semantic'));

  // ---- elevation: shadows per mode as primitives; semantic tokens reference them.
  const inkHex = pal.light.ink;
  const shadowFor = (y, blur, a, mode) => {
    const colour = mode === 'dark' ? enc.color('#000000', Math.min(1, a * 3)) : enc.color(inkHex, a);
    if (p.elevation === 'borders') return { color: enc.color('#000000', 0), offsetX: enc.dim(0), offsetY: enc.dim(0), blur: enc.dim(0), spread: enc.dim(0) };
    if (p.elevation === 'hard') { const o = Math.max(2, y / 2); return { color: mode === 'dark' ? enc.color(pal.dark.ink, 1) : enc.color(inkHex, 1), offsetX: enc.dim(o), offsetY: enc.dim(o), blur: enc.dim(0), spread: enc.dim(0) }; }
    const k = p.elevation === 'soft' ? 1.5 : 1;
    return { color: colour, offsetX: enc.dim(0), offsetY: enc.dim(y), blur: enc.dim(Math.round(blur * k)), spread: enc.dim(0) };
  };
  for (const [name, [y, blur, a]] of Object.entries({ raised: [1, 3, 0.1], overlay: [8, 24, 0.14], modal: [16, 48, 0.2] })) {
    for (const mode of ['light', 'dark']) set(`shadow.${name}-${mode}`, tok('shadow', shadowFor(y, blur, a, mode), 'primitive'));
    set(`elevation.${name}`, tok('shadow', ref(`shadow.${name}-light`), 'semantic', { modes: { dark: ref(`shadow.${name}-dark`) } }));
  }
  // Surfaces always carry an edge in dark mode and in borders-elevation systems.
  set('elevation.edge', tok('color', ref(p.elevation === 'borders' ? 'color.muted' : 'color.line'), 'semantic'));

  // ---- focus
  set('focus.width', tok('dimension', ref('border.width.thick'), 'semantic'));
  set('focus.offset', tok('dimension', ref('space.1'), 'semantic'));
  set('focus.color', tok('color', ref('color.accent-ui'), 'semantic'));

  // ---- components (references only, mode-neutral)
  const C = (path, type, target) => set(path, tok(type, ref(target), 'component'));
  for (const k of ['sm', 'md', 'lg']) C(`button.height-${k}`, 'dimension', `size.control-${k}`);
  C('button.radius', 'dimension', 'radius.control');
  C('button.padding-x', 'dimension', p.density === 'compact' ? 'space.4' : 'space.5');
  C('button.label', 'typography', 'text.label');
  C('button.primary.background', 'color', 'color.accent-button'); C('button.primary.foreground', 'color', 'color.on-accent');
  C('button.secondary.background', 'color', 'color.surface'); C('button.secondary.foreground', 'color', 'color.ink'); C('button.secondary.border', 'color', 'color.muted');
  C('button.tertiary.foreground', 'color', 'color.accent-ink');
  C('button.destructive.background', 'color', 'color.danger-button'); C('button.destructive.foreground', 'color', 'color.on-danger');
  C('input.height', 'dimension', 'size.control-md'); C('input.radius', 'dimension', 'radius.control');
  C('input.background', 'color', 'color.surface'); C('input.border', 'color', 'color.muted'); C('input.border-error', 'color', 'color.danger'); C('input.text', 'typography', 'text.body');
  C('card.radius', 'dimension', 'radius.card'); C('card.padding', 'dimension', 'space.inset-card'); C('card.background', 'color', 'color.surface'); C('card.border', 'color', 'elevation.edge'); C('card.shadow', 'shadow', 'elevation.raised');
  C('dialog.radius', 'dimension', 'radius.overlay'); C('dialog.shadow', 'shadow', 'elevation.modal'); C('dialog.background', 'color', 'color.surface'); C('dialog.border', 'color', 'elevation.edge'); C('dialog.scrim', 'color', 'color.scrim'); C('dialog.duration', 'duration', 'motion.overlay');
  C('toast.background', 'color', 'color.surface-inverse'); C('toast.foreground', 'color', 'color.on-inverse'); C('toast.shadow', 'shadow', 'elevation.overlay');
  C('tooltip.background', 'color', 'color.surface-inverse'); C('tooltip.foreground', 'color', 'color.on-inverse'); C('tooltip.radius', 'dimension', 'radius.small');
  for (const s of ['success', 'warning', 'danger', 'info']) { C(`badge.${s}.background`, 'color', `color.${s}-tint`); C(`badge.${s}.foreground`, 'color', 'color.ink'); C(`banner.${s}.background`, 'color', `color.${s}-tint`); C(`banner.${s}.icon`, 'color', `color.${s}`); }
  if (p.elevation === 'borders') notes.push('Elevation uses lines, not shadows: cards and dialogs take elevation.edge (muted, 3:1 or more), and shadow tokens are transparent.');
  return {
    $description: `Design tokens for ${brand?.name || style?.name || 'a new system'} in a ${context.name} context. DTCG ${version === 'draft' ? 'draft (string values)' : '2025.10'}; primitives hold values, semantic and component tokens only reference them.`,
    meta: { context: context.id, style: style?.id || null, brand: brand?.name || null, version, parameters: p, faces, typeNote, notes },
    tree: T,
  };
}

// ---------- reading a tree ----------

const isToken = (n) => n && typeof n === 'object' && '$value' in n;
/** [path, token] for every token; non-token leaves are reported, not walked. */
export function walk(tree, prefix = [], out = { tokens: [], stray: [] }) {
  for (const [k, v] of Object.entries(tree || {})) {
    if (k.startsWith('$')) continue;
    if (isToken(v)) out.tokens.push([[...prefix, k].join('.'), v]);
    else if (v && typeof v === 'object' && !Array.isArray(v)) walk(v, [...prefix, k], out);
    else out.stray.push([...prefix, k].join('.'));
  }
  return out;
}
const REF = /\{([A-Za-z0-9_.-]+)\}/g;
const refsIn = (v) => [...(typeof v === 'string' ? v : JSON.stringify(v ?? '')).matchAll(REF)].map((m) => m[1]);
const isRef = (v) => typeof v === 'string' && /^\{[A-Za-z0-9_.-]+\}$/.test(v);
const tierOf = (path, t) => t.$extensions?.[KOSHA]?.tier || (['primitive', 'semantic', 'component'].includes(path.split('.')[0]) ? path.split('.')[0] : null);

/** Resolve a value (following references) to a raw value, for a given mode. */
function resolver(tree, mode) {
  const map = new Map(walk(tree).tokens);
  const val = (t) => (mode && t.$extensions?.[KOSHA]?.modes?.[mode] !== undefined ? t.$extensions[KOSHA].modes[mode] : t.$value);
  const res = (v, seen = new Set()) => {
    if (isRef(v)) {
      const p = v.slice(1, -1);
      if (seen.has(p) || !map.has(p)) return undefined;
      seen.add(p);
      return res(val(map.get(p)), seen);
    }
    if (v && typeof v === 'object' && !Array.isArray(v) && !('colorSpace' in v) && !('unit' in v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, res(x, new Set(seen))]));
    return v;
  };
  const typeOf = (p, seen = new Set()) => { const t = map.get(p); if (!t || seen.has(p)) return undefined; seen.add(p); return t.$type || (isRef(t.$value) ? typeOf(t.$value.slice(1, -1), seen) : undefined); };
  return { map, val, res, typeOf };
}
const hexOf = (c) => (typeof c === 'string' ? c : c?.hex);

// ---------- exports ----------

/** DTCG: the tree. With mode, mode values replace defaults (dark, or a density). */
export function toDTCG(t, { mode } = {}) {
  const tree = JSON.parse(JSON.stringify(t.tree));
  if (mode) for (const [, tk] of walk(tree).tokens) { const mv = tk.$extensions?.[KOSHA]?.modes?.[mode]; if (mv !== undefined) tk.$value = mv; }
  return { $description: t.$description + (mode ? ` Resolved for mode "${mode}".` : ''), ...tree };
}

const cssName = (path) => '--' + path.replace(/\./g, '-');
const cssDim = (d) => (typeof d === 'object' && d ? `${d.value}${d.unit}` : d);
const cssColor = (c) => {
  if (typeof c === 'string') return c;
  if (!c || !c.components) return c;
  if ((c.alpha ?? 1) === 1) return c.hex;
  return `rgb(${c.components.map((x) => Math.round(x * 255)).join(' ')} / ${r4(c.alpha)})`;
};
function cssValue(type, v) {
  if (isRef(v)) return `var(${cssName(v.slice(1, -1))})`;
  switch (type) {
    case 'color': return cssColor(v);
    case 'dimension': return cssDim(v);
    case 'duration': return cssDim(v);
    case 'cubicBezier': return Array.isArray(v) ? `cubic-bezier(${v.join(', ')})` : v;
    case 'fontFamily': return (Array.isArray(v) ? v : [v]).map((f) => (/^[a-z-]+$/i.test(f) && !/\s/.test(f) ? f : `"${f}"`)).join(', ');
    case 'shadow': { const s = Array.isArray(v) ? v : [v]; return s.map((x) => (isRef(x) ? `var(${cssName(x.slice(1, -1))})` : `${cssDim(x.offsetX)} ${cssDim(x.offsetY)} ${cssDim(x.blur)} ${cssDim(x.spread)} ${cssColor(x.color)}`)).join(', '); }
    default: return String(v);
  }
}
const TYPO_PARTS = ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight'];
const kebab = (x) => x.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

export function toCSS(t) {
  const { tokens: all } = walk(t.tree);
  const { typeOf } = resolver(t.tree);
  const line = (path, type, v) => {
    if (type === 'typography') {
      if (isRef(v)) return TYPO_PARTS.map((part) => `  ${cssName(path)}-${kebab(part)}: var(${cssName(v.slice(1, -1))}-${kebab(part)});`);
      return TYPO_PARTS.map((part) => `  ${cssName(path)}-${kebab(part)}: ${cssValue(part === 'fontFamily' ? 'fontFamily' : part === 'fontWeight' || part === 'lineHeight' ? 'number' : 'dimension', v[part])};`);
    }
    return [`  ${cssName(path)}: ${cssValue(type || typeOf(path), v)};`];
  };
  const out = ['/* Generated by Kosha design-system from DTCG tokens. Primitives hold values; semantic and component tokens reference them. */', ':root {'];
  for (const [path, tk] of all) out.push(...line(path, tk.$type, tk.$value));
  out.push('}');
  // Custom properties resolve where they are declared, so a mode block set on a nested element must also re-declare
  // every token that depends on a changed one, or components keep the :root values.
  const deps = new Map();
  for (const [path, tk] of all) for (const r of refsIn(tk.$value)) deps.set(r, [...(deps.get(r) || []), path]);
  const byPath = new Map(all);
  const modal = (mode) => {
    const changed = all.filter(([, tk]) => tk.$extensions?.[KOSHA]?.modes?.[mode] !== undefined);
    const lines = changed.flatMap(([path, tk]) => line(path, tk.$type, tk.$extensions[KOSHA].modes[mode]));
    const seen = new Set(changed.map(([p]) => p));
    const queue = changed.map(([p]) => p);
    while (queue.length) for (const d of deps.get(queue.shift()) || []) if (!seen.has(d)) { seen.add(d); queue.push(d); const tk = byPath.get(d); lines.push(...line(d, tk.$type, tk.$value)); }
    return lines;
  };
  const dark = modal('dark');
  out.push('@media (prefers-color-scheme: dark) {', '  :root:not([data-theme="light"]) {', ...dark.map((l) => '  ' + l), '    color-scheme: dark;', '  }', '}', ':root[data-theme="dark"] {', ...dark, '  color-scheme: dark;', '}');
  for (const d of Object.keys(CONTROL)) out.push(`[data-density="${d}"] {`, ...modal(d), '}');
  const durations = all.filter(([, tk]) => tk.$type === 'duration' && tierOf('', tk) === 'primitive').map(([path]) => `    ${cssName(path)}: 0.01ms;`);
  out.push('@media (prefers-reduced-motion: reduce) {', '  :root {', ...durations, '  }', '}');
  return out.join('\n');
}

/** A Tailwind v3 theme extension (also usable from v4 through @config) pointing at the CSS custom properties. */
export function toTailwind(t) {
  const roles = Object.keys(t.tree.color).filter((k) => isToken(t.tree.color[k]));
  const colors = Object.fromEntries(roles.map((k) => [k, `var(--color-${k})`]));
  const fontSize = Object.fromEntries(Object.keys(t.tree.font.size).map((k) => [k, `var(--font-size-${k})`]));
  const borderRadius = Object.fromEntries(Object.keys(t.tree.radius).filter((k) => tierOf('', t.tree.radius[k]) === 'semantic').map((k) => [k, `var(--radius-${k})`]));
  const theme = { colors, fontSize, borderRadius, fontFamily: { display: 'var(--font-family-display)', body: 'var(--font-family-body)', mono: 'var(--font-family-mono)' }, transitionDuration: { fast: 'var(--duration-fast)', base: 'var(--duration-base)', slow: 'var(--duration-slow)' }, boxShadow: { raised: 'var(--elevation-raised)', overlay: 'var(--elevation-overlay)', modal: 'var(--elevation-modal)' } };
  return `// tailwind.config.js, theme.extend. Load the CSS from \`ds tokens --format css\` first; Tailwind v4 can use this file through @config.\nexport default {\n  theme: {\n    extend: ${JSON.stringify(theme, null, 6).replace(/\n/g, '\n    ')},\n  },\n};`;
}

/**
 * Figma variables. Collections: Primitives; Colour roles (Light, Dark); Density (Compact, Comfortable, Spacious);
 * Semantic; Component. Aliases name the target variable; every variable's type is the resolved type of its target.
 * Typography becomes text styles and shadows become effect styles, which Figma keeps outside variables.
 */
export function toFigma(t) {
  const { tokens: all } = walk(t.tree);
  const R = resolver(t.tree);
  const vname = (p) => p.replace(/\./g, '/');
  const FT = { color: 'COLOR', dimension: 'FLOAT', number: 'FLOAT', fontWeight: 'FLOAT', duration: 'FLOAT', fontFamily: 'STRING', cubicBezier: 'STRING' };
  const raw = (type, v) => {
    if (isRef(v)) return { alias: vname(v.slice(1, -1)) };
    if (type === 'color') { const c = typeof v === 'string' ? null : v; return c ? { r: c.components[0], g: c.components[1], b: c.components[2], a: c.alpha ?? 1 } : v; }
    if (type === 'dimension' || type === 'duration') return typeof v === 'object' ? (v.unit === 'rem' ? v.value * 16 : v.value) : parseFloat(v);
    if (type === 'fontFamily') return Array.isArray(v) ? v[0] : String(v).split(',')[0].replace(/"/g, '').trim();
    if (type === 'cubicBezier') return Array.isArray(v) ? v.join(', ') : v;
    return v;
  };
  const coll = { Primitives: [], 'Colour roles': [], Density: [], Semantic: [], Component: [] };
  for (const [path, tk] of all) {
    const type = tk.$type || R.typeOf(path);
    if (type === 'typography' || type === 'shadow' || !FT[type]) continue;
    const tier = tierOf(path, tk);
    const modes = tk.$extensions?.[KOSHA]?.modes || {};
    const v = { name: vname(path), type: FT[type] };
    if (tier === 'primitive') { v.values = { Value: raw(type, tk.$value) }; coll.Primitives.push(v); }
    else if (modes.dark !== undefined) { v.values = { Light: raw(type, tk.$value), Dark: raw(type, modes.dark) }; coll['Colour roles'].push(v); }
    else if (modes.compact !== undefined) { v.values = { Compact: raw(type, modes.compact), Comfortable: raw(type, modes.comfortable), Spacious: raw(type, modes.spacious) }; coll.Density.push(v); }
    else { v.values = { Value: raw(type, tk.$value) }; (tier === 'component' ? coll.Component : coll.Semantic).push(v); }
  }
  const textStyles = all.filter(([p, tk]) => tk.$type === 'typography' && tierOf(p, tk) === 'semantic').map(([p, tk]) => {
    const r = R.res(tk.$value);
    return { name: p.replace(/^text\./, ''), fontFamily: Array.isArray(r.fontFamily) ? r.fontFamily[0] : r.fontFamily, fontWeight: r.fontWeight, fontSize: r.fontSize?.unit === 'rem' ? r.fontSize.value * 16 : r.fontSize?.value ?? parseFloat(r.fontSize), lineHeightPercent: Math.round((r.lineHeight || 1.4) * 100), letterSpacingPx: r.letterSpacing?.unit === 'rem' ? r4(r.letterSpacing.value * 16) : r.letterSpacing?.value ?? 0, binds: tk.$value };
  });
  const effectStyles = all.filter(([p, tk]) => tk.$type === 'shadow' && tierOf(p, tk) === 'semantic').map(([p, tk]) => {
    const s = R.res(tk.$value);
    return { name: p.replace(/^elevation\./, ''), shadow: s && s.color ? { r: s.color.components?.[0] ?? 0, g: s.color.components?.[1] ?? 0, b: s.color.components?.[2] ?? 0, a: s.color.alpha ?? 0, x: s.offsetX?.value ?? 0, y: s.offsetY?.value ?? 0, blur: s.blur?.value ?? 0, spread: s.spread?.value ?? 0 } : null };
  });
  return {
    $description: 'Figma variables, text styles and effect styles from Kosha tokens. Apply with templates/figma/variables.js through the Figma connector (use_figma) or as a development plugin; see references/build-figma.md.',
    collections: [
      { name: 'Primitives', modes: ['Value'], variables: coll.Primitives },
      { name: 'Colour roles', modes: ['Light', 'Dark'], variables: coll['Colour roles'] },
      { name: 'Density', modes: ['Compact', 'Comfortable', 'Spacious'], variables: coll.Density },
      { name: 'Semantic', modes: ['Value'], variables: coll.Semantic },
      { name: 'Component', modes: ['Value'], variables: coll.Component },
    ],
    textStyles, effectStyles,
  };
}

// ---------- plan, spec, audit ----------

export async function plan(input) {
  const { context, why } = input.contextPick;
  const cat = Object.fromEntries(components().map((c) => [c.id, c]));
  const inv = (ids) => ids.map((id) => ({ id, name: cat[id]?.name || id, category: cat[id]?.category }));
  const base = { context: { id: context.id, name: context.name, why }, style: input.style ? { id: input.style.id, name: input.style.name } : null, brand: input.brand?.name || null, emphasis: context.emphasis,
    inventory: { core: inv([...BASELINE, ...context.core].filter((x, i, a) => a.indexOf(x) === i)), next: inv(context.next), later: inv(context.later) } };
  if (!input.brand && !input.style && !input.overrides?.colors?.length) {
    const p = parameters({ context, style: null, overrides: input.overrides });
    return { ...base, parameters: p, faces: null, palette: null, notes: ['No style, brand or colours yet, so the palette and faces are pending. Choose a style (design-styles suggest) or pass --brand or --colors.'] };
  }
  const t = await tokens(input);
  const R = resolver(t.tree);
  const palette = Object.fromEntries(Object.entries(t.tree.color).filter(([, v]) => isToken(v)).map(([k, v]) => [k, hexOf(R.res(v.$value))]));
  return { ...base, parameters: t.meta.parameters, faces: t.meta.faces, notes: t.meta.notes, palette: { light: palette } };
}

/** Components every product needs, whatever the context. */
export const BASELINE = ['button', 'link', 'text-field', 'textarea', 'checkbox', 'radio-group', 'select', 'skip-link', 'error-summary', 'modal-dialog', 'toast'];

export function spec(id, t) {
  const c = components().find((x) => x.id === id || x.name.toLowerCase() === String(id).toLowerCase() || x.aka.some((a) => a.toLowerCase() === String(id).toLowerCase()));
  if (!c) {
    const near = components().filter((x) => x.id.includes(String(id).toLowerCase().split(' ')[0])).map((x) => x.id).slice(0, 5);
    throw new DSError('DS_E_COMPONENT', `No component called "${id}".`, near.length ? `Did you mean ${near.join(', ')}?` : 'List them with: ds components');
  }
  const L = [`# ${c.name}`, '', c.purpose, ''];
  if (c.aka.length) L.push(`Also called: ${c.aka.join(', ')}.`, '');
  L.push('## When to use it', ...c.do.map((x) => `- Do: ${x}`), ...c.dont.map((x) => `- Don't: ${x}`), '');
  L.push('## Anatomy', ...c.anatomy.map((x, i) => `${i + 1}. ${x}`), '');
  if (c.variants.length) L.push('## Variants', ...c.variants.map((x) => `- ${x}`), '');
  L.push('## States', ...c.states.map((x) => `- ${x}`), '');
  let focusLine = '- Focus is always visible: a focus.width ring at focus.offset, in focus.color.';
  if (t) {
    const R = resolver(t.tree);
    const P = (path) => hexOf(R.res(ref(path)));
    focusLine += ` In this system that is ${cssDim(R.res(ref('focus.width')))} in ${P('focus.color')}.`;
  }
  L.push('## Accessibility', `- Role: ${c.a11y.role || 'native element'}`, ...c.a11y.keyboard.map((k) => `- Keyboard: ${k}`), ...(c.a11y.pattern ? [`- Pattern: ${c.a11y.pattern}`] : []), focusLine, '');
  if (c.content.length) L.push('## Content', ...c.content.map((x) => `- ${x}`), '');
  L.push('## Tokens', ...c.tokens.map((x) => `- \`${x}\``));
  const group = { 'text-field': 'input', 'modal-dialog': 'dialog', textarea: 'input', select: 'input', combobox: 'input' }[c.id] || c.id;
  if (t && t.tree[group] && !isToken(t.tree[group])) {
    const R = resolver(t.tree);
    const show = (v) => { const r = R.res(v); return typeof r === 'object' && r ? (r.hex || cssDim(r) || JSON.stringify(r)) : r; };
    L.push('', 'Bound in this system:', ...walk(t.tree[group], [group]).tokens.map(([p, tk]) => `- \`${p}\` → \`${tk.$value}\`${tk.$type === 'typography' ? '' : ` = ${show(tk.$value)}`}`));
  }
  L.push('', '## Related', c.related.map((r) => `\`${r}\``).join(', ') || 'none', '', '## Build notes', '- Figma: one component set, variants as properties, states as a property or interactive components; bind every fill, stroke, radius and spacing to variables.', '- Code: one component, props for variants, native element first, ARIA only where the native element cannot carry it; a story for every state.', '- Framer: a code component with property controls for variants and colours read from the CSS custom properties, or a canvas component bound to colour and text styles.');
  return L.join('\n');
}

/** Check any DTCG token file: shape, rooted references, cycles, tiers, mode locking, contrast, focus, motion, dark mode, sprawl. */
export async function audit(tree) {
  const issues = [];
  const add = (level, code, msg) => issues.push({ level, code, msg });
  const { tokens: all, stray } = walk(tree);
  if (!all.length) { add('high', 'DS_A_EMPTY', 'No tokens found: every token needs a $value.'); return { issues, summary: summary(issues) }; }
  for (const s of stray.slice(0, 20)) add('high', 'DS_A_SHAPE', `${s} is a bare value, not a token: wrap it as { "$type": ..., "$value": ... }.`);
  const map = new Map(all);
  const tiers = new Set(all.map(([p, tk]) => tierOf(p, tk)).filter(Boolean));
  for (const tier of ['primitive', 'semantic', 'component']) if (!tiers.has(tier)) add('medium', 'DS_A_TIER', `No ${tier} tokens. Without all three tiers a rebrand or theme means editing components.`);
  // references and cycles
  const edges = new Map();
  for (const [p, tk] of all) {
    const vals = [tk.$value, ...Object.values(tk.$extensions?.[KOSHA]?.modes || {})];
    const rs = vals.flatMap(refsIn);
    edges.set(p, rs);
    for (const r of rs) if (!map.has(r)) add('high', 'DS_A_REF', `${p} points at {${r}}, which does not exist (references are read from the root of the file).`);
    for (const r of rs) if (/(^|\.)(light|dark)(\.|$)/.test(r) && !/^(color\.derived|shadow|color\.palette)/.test(r)) add('medium', 'DS_A_MODE', `${p} points at {${r}}, which is locked to one mode; point at a mode-neutral role instead.`);
  }
  const state = new Map();
  const visit = (p, trail) => {
    if (state.get(p) === 2) return;
    if (state.get(p) === 1) { add('high', 'DS_A_CYCLE', `Reference cycle: ${[...trail, p].join(' → ')}.`); return; }
    state.set(p, 1);
    for (const r of edges.get(p) || []) if (map.has(r)) visit(r, [...trail, p]);
    state.set(p, 2);
  };
  for (const [p] of all) visit(p, []);
  // raw values above the primitive tier
  for (const [p, tk] of all) {
    const tier = tierOf(p, tk);
    if ((tier === 'semantic' || tier === 'component') && !refsIn(tk.$value).length) add('medium', 'DS_A_RAW', `${tier} token ${p} holds a raw value; reference a primitive so a rebrand flows through.`);
    if (!/^[a-z0-9-]+$/.test(p.split('.').at(-1))) add('low', 'DS_A_NAME', `${p}: use lowercase kebab-case names.`);
  }
  // contrast, per mode
  const P = await sibling('color-palette', 'palette.mjs');
  const roles = (name) => map.get(`color.${name}`) || map.get(`semantic.color.light.${name}`);
  if (P && roles('ink') && roles('ground')) {
    const modes = ['light', ...(all.some(([, tk]) => tk.$extensions?.[KOSHA]?.modes?.dark !== undefined) ? ['dark'] : [])];
    for (const mode of modes) {
      const R = resolver(tree, mode === 'light' ? null : mode);
      const c = (k) => { const t = roles(k); if (!t) return null; const h = hexOf(R.res(R.val(t))); return /^#[0-9A-F]{6}$/i.test(h || '') ? h : null; };
      const pairs = [['ink', 'ground', 4.5], ['ink', 'surface', 4.5], ['muted', 'ground', 4.5], ['muted', 'surface', 4.5], ['accent-ink', 'ground', 4.5], ['accent-ink', 'surface', 4.5], ['on-accent', 'accent-button', 4.5], ['on-danger', 'danger-button', 4.5], ['on-inverse', 'surface-inverse', 4.5], ['accent-ui', 'ground', 3], ['accent-ui', 'surface', 3]];
      for (const s of ['success', 'warning', 'danger', 'info']) pairs.push([s, 'ground', 4.5], ['ink', `${s}-tint`, 4.5]);
      for (const [fg, bg, need] of pairs) { const a = c(fg), b = c(bg); if (a && b) { const r = P.contrast(a, b); if (r < need) add('high', 'DS_A_CONTRAST', `${mode}: ${fg} on ${bg} is ${r.toFixed(2)}:1, under ${need}:1.`); } }
    }
  }
  if (!all.some(([p]) => /^focus\.|(^|\.)focus/.test(p))) add('high', 'DS_A_FOCUS', 'No focus tokens. Every interactive component needs a visible focus style (WCAG 2.4.7).');
  if (!all.some(([, tk]) => tk.$type === 'duration')) add('medium', 'DS_A_MOTION', 'No duration tokens. Motion belongs in the system so reduced motion is handled once.');
  if (!all.some(([, tk]) => tk.$extensions?.[KOSHA]?.modes?.dark !== undefined) && !all.some(([p]) => /\.dark(\.|$)/.test(p))) add('medium', 'DS_A_DARK', 'No dark mode. Add one, or record the decision not to.');
  const seen = new Map();
  for (const [p, tk] of all) if (tierOf(p, tk) === 'primitive' && tk.$type !== 'color' && tk.$type !== 'shadow') { const k = `${p.split('.').slice(0, -1).join('.')}:${tk.$type}:${JSON.stringify(tk.$value)}`; seen.set(k, [...(seen.get(k) || []), p]); }
  for (const [k, ps] of seen) if (ps.length > 2) add('low', 'DS_A_SPRAWL', `${ps.length} primitives in ${k.split(':')[0]} share ${k.split(':').slice(2).join(':')} (${ps.slice(0, 4).join(', ')}): merge them or say why they differ.`);
  return { issues, summary: summary(issues) };
}
const summary = (issues) => `${issues.length} issue(s): ${issues.filter((i) => i.level === 'high').length} high, ${issues.filter((i) => i.level === 'medium').length} medium, ${issues.filter((i) => i.level === 'low').length} low`;

// ---------- CLI ----------

const BOOL = new Set(['json']);
function parseArgs(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) { const k = a.slice(2); const nx = argv[i + 1]; if (!BOOL.has(k) && nx !== undefined && !nx.startsWith('--')) { o[k] = nx; i++; } else o[k] = true; }
    else o._.push(a);
  }
  return o;
}

async function inputs(o) {
  const brand = o.brand ? readJSON(o.brand, 'DS_E_BRAND', 'the brand file') : null;
  if (brand && !Array.isArray(brand.colors)) throw new DSError('DS_E_BRAND', 'The brand file has no "colors" array.', 'Make it with design-styles/scripts/brand-read.mjs (references/brand-intake.md).');
  const style = loadStyle(o.style);
  const contextPick = pickContext(o.context, o.brief || '');
  const overrides = {};
  for (const k of ['density', 'radius', 'ratio', 'motion', 'elevation', 'base']) if (o[k] !== undefined && o[k] !== true) overrides[k] = o[k];
  if (overrides.density && !['compact', 'comfortable', 'spacious'].includes(overrides.density)) throw new DSError('DS_E_ARG', `Unknown density "${overrides.density}".`, 'Use compact, comfortable or spacious.');
  if (overrides.elevation && !['borders', 'shadows', 'soft', 'hard'].includes(overrides.elevation)) throw new DSError('DS_E_ARG', `Unknown elevation "${overrides.elevation}".`, 'Use borders, shadows, soft or hard.');
  if (overrides.motion && !MOTION[overrides.motion]) throw new DSError('DS_E_ARG', `Unknown motion bundle "${overrides.motion}".`, 'Use precise, calm, lively or expressive.');
  for (const [k, lo, hi, what] of [['radius', 0, 48, 'a control radius in px'], ['ratio', 1.05, 1.6, 'a type-scale ratio'], ['base', 12, 24, 'a base font size in px']]) {
    if (overrides[k] === undefined) continue;
    const n = Number(overrides[k]);
    if (!Number.isFinite(n) || n < lo || n > hi) throw new DSError('DS_E_ARG', `--${k} must be ${what} between ${lo} and ${hi}, not "${overrides[k]}".`, `For example: --${k} ${k === 'ratio' ? 1.25 : k === 'base' ? 16 : 8}`);
    overrides[k] = n;
  }
  if (typeof o.colors === 'string') overrides.colors = o.colors.split(',').map((s) => s.trim());
  if (o.version && !['2025.10', 'draft'].includes(o.version)) throw new DSError('DS_E_ARG', `Unknown DTCG version "${o.version}".`, 'Use 2025.10 (default) or draft (older string values, for tools that do not read 2025.10 yet).');
  return { brand, style, context: contextPick.context, contextPick, overrides, version: o.version || '2025.10', scripts: typeof o.scripts === 'string' ? o.scripts.split(',') : ['latin'] };
}

const HELP = `ds: plan, generate, document and audit a design system. Read-only; prints to stdout.

  ds plan --brief "<what it is for>" [--context <id>] [--style <id>] [--brand brand.json]
  ds tokens [same inputs] [--format dtcg|css|tailwind|figma|meta] [--mode dark|compact|comfortable|spacious]
            [--version 2025.10|draft] [--density compact|comfortable|spacious] [--radius <px>] [--ratio <n>]
            [--base <px>] [--elevation borders|shadows|soft|hard] [--motion precise|calm|lively|expressive]
            [--scripts latin,devanagari] [--colors "#hex,#hex,#hex"]
  ds spec <component> [same inputs]      a documentation page for one component, bound to the tokens
  ds components [--context <id>]         the catalogue, or one context's inventory
  ds contexts                            the product contexts and their defaults
  ds audit <tokens.json>                 any DTCG file: shape, rooted references, cycles, tiers, modes, contrast, focus, motion, sprawl

Inputs: a style from design-styles, a brand.json from brand-read, or --colors "#hex,#hex,#hex". Add --json for machine output.`;

export async function run(argv) {
  const o = parseArgs(argv);
  const [cmd, arg] = o._;
  switch (cmd) {
    case 'contexts': { const c = contexts(); return o.json ? JSON.stringify(c, null, 2) : c.map((x) => `${x.id.padEnd(20)} ${x.name}: ${x.density}, ${x.base_font}px base, ${x.motion} motion. ${x.examples}.`).join('\n'); }
    case 'components': {
      const cat = components();
      if (o.context) { const { context } = pickContext(o.context); const f = (ids) => ids.map((id) => cat.find((c) => c.id === id)?.name || id).join(', '); return `${context.name}\n  baseline (every product): ${f(BASELINE)}\n  core: ${f(context.core)}\n  next: ${f(context.next)}\n  later: ${f(context.later)}`; }
      return o.json ? JSON.stringify(cat, null, 2) : cat.map((c) => `${c.id.padEnd(20)} ${c.category.padEnd(11)} ${c.purpose}`).join('\n');
    }
    case 'plan': {
      const pl = await plan(await inputs(o));
      if (o.json) return JSON.stringify(pl, null, 2);
      const p = pl.parameters;
      return [`Design system plan: ${pl.brand || pl.style?.name || 'new system'} for ${pl.context.name} (${pl.context.why})`, '',
        'Decisions', `- Density: ${p.density} (${p.why.density})`, `- Base type ${p.baseFont}px, scale ratio ${p.ratio} (${p.why.ratio})`, `- Control radius ${p.radiusBase}px (${p.why.radius})`, `- Elevation: ${p.elevation} (${p.why.elevation})`, `- Motion: ${p.motion} (${p.why.motion})`,
        pl.faces ? `- Faces: display ${pl.faces.display}, body ${pl.faces.body}, mono ${pl.faces.mono}` : '- Faces: pending a style or brand', pl.palette ? `- Palette (light): ${Object.entries(pl.palette.light).map(([k, v]) => `${k} ${v}`).join(', ')}` : '- Palette: pending a style, brand or --colors', '',
        `What this context needs most: ${pl.emphasis.join('; ')}`, '', `Components, core (${pl.inventory.core.length}): ${pl.inventory.core.map((c) => c.name).join(', ')}`, `Next: ${pl.inventory.next.map((c) => c.name).join(', ')}`, `Later: ${pl.inventory.later.map((c) => c.name).join(', ')}`,
        ...(pl.notes.length ? ['', 'Notes', ...pl.notes.map((n) => `- ${n}`)] : []), '', 'Next: ds tokens --format dtcg|css|figma, then ds spec <component> for each core component.'].join('\n');
    }
    case 'tokens': {
      const t = await tokens(await inputs(o));
      const f = o.format || 'dtcg';
      if (o.mode && !['dark', 'compact', 'comfortable', 'spacious'].includes(o.mode)) throw new DSError('DS_E_ARG', `Unknown mode "${o.mode}".`, 'Use dark, compact, comfortable or spacious.');
      if (f === 'dtcg') return JSON.stringify(toDTCG(t, { mode: o.mode }), null, 2);
      if (o.json && f === 'meta') return JSON.stringify(t.meta, null, 2);
      if (f === 'css') return toCSS(t);
      if (f === 'tailwind') return toTailwind(t);
      if (f === 'figma') return JSON.stringify(toFigma(t), null, 2);
      throw new DSError('DS_E_ARG', `Unknown format "${f}".`, 'Use dtcg, css, tailwind, figma or meta.');
    }
    case 'spec': {
      if (!arg) throw new DSError('DS_E_ARG', 'spec needs a component.', 'For example: ds spec button --style swiss-international');
      let t = null;
      if (o.style || o.brand || o.colors) t = await tokens(await inputs(o));
      return spec(arg, t);
    }
    case 'audit': {
      if (!arg) throw new DSError('DS_E_ARG', 'audit needs a tokens file.', 'For example: ds tokens --style japandi > tokens.json; ds audit tokens.json');
      const r = await audit(readJSON(arg, 'DS_E_TOKENS', 'the tokens file'));
      return o.json ? JSON.stringify(r, null, 2) : [r.summary, ...r.issues.map((i) => `  ${i.level.padEnd(6)} ${i.code}  ${i.msg}`)].join('\n');
    }
    case undefined: case 'help': return HELP;
    default: throw new DSError('DS_E_ARG', `Unknown command "${cmd}".`, HELP);
  }
}

// Run as a CLI only when this file is the entry point. Compare real paths: skills folders are often symlinks
// (and macOS temp folders sit behind /var -> /private/var), so plain path comparison would silently skip the CLI.
const isEntry = () => { try { return Boolean(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } };
if (isEntry()) {
  run(process.argv.slice(2)).then((out) => process.stdout.write(out + '\n')).catch((err) => {
    if (err.code && /_E_/.test(err.code)) {
      process.stderr.write(process.argv.includes('--json') ? JSON.stringify({ error: { code: err.code, message: err.message, detail: err.detail } }) + '\n' : `error ${err.code}: ${err.message}\n  ${err.detail || ''}\n`);
      process.exit(2);
    }
    throw err;
  });
}
