import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as DS from '../scripts/ds.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.join(HERE, '..', 'scripts', 'ds.mjs');
const HAVE = fs.existsSync(path.join(HERE, '..', '..', 'design-styles', 'data', 'styles.json')) && fs.existsSync(path.join(HERE, '..', '..', 'color-palette', 'scripts', 'palette.mjs'));
const ctx = (id) => DS.contexts().find((c) => c.id === id);
const build = (style, context = 'saas-app', extra = {}) => DS.tokens({ context: ctx(context), style: DS.loadStyle(style), ...extra });
const isRef = (v) => typeof v === 'string' && /^\{[^{}]+\}$/.test(v);

test('every component a context names exists in the catalogue, with a complete spec', () => {
  const cat = DS.components();
  const ids = new Set(cat.map((c) => c.id));
  for (const id of DS.BASELINE) assert.ok(ids.has(id), `baseline names unknown ${id}`);
  for (const c of DS.contexts()) for (const tier of ['core', 'next', 'later']) for (const id of c[tier]) assert.ok(ids.has(id), `${c.id}.${tier} names unknown component ${id}`);
  for (const c of cat) {
    assert.ok(c.purpose && c.category && c.anatomy.length && c.states.length, `${c.id} is incomplete`);
    for (const r of c.related) assert.ok(ids.has(r), `${c.id} relates to unknown ${r}`);
    if (c.a11y.pattern) assert.match(c.a11y.pattern, /^https:\/\/www\.w3\.org\/WAI\/ARIA\/apg\/patterns\/[a-z-]+\/$/);
  }
});

test('every token the catalogue names exists in generated output', { skip: !HAVE }, async () => {
  const t = await build('japandi');
  const paths = DS.walk(t.tree).tokens.map(([p]) => p);
  for (const c of DS.components()) for (const tk of c.tokens) {
    const ok = tk.endsWith('*') ? paths.some((p) => p.startsWith(tk.slice(0, -1))) : paths.includes(tk);
    assert.ok(ok, `${c.id} names ${tk}, which the generator never emits`);
  }
});

test('the brief picks a context, generic words count for little, and an unknown context is a coded error', () => {
  assert.equal(DS.pickContext(null, 'fintech app for first-time investors').context.id, 'fintech');
  assert.equal(DS.pickContext(null, 'a museum exhibition website').context.id, 'editorial');
  assert.equal(DS.pickContext(null, 'a meditation app for iOS').context.id !== 'saas-app', true);
  assert.match(DS.pickContext(null, 'mobile banking app').why, /pass --context|banking/);
  assert.equal(DS.pickContext(null, 'something vague').context.id, 'saas-app');
  assert.throws(() => DS.pickContext('spaceship'), (e) => e.code === 'DS_E_CONTEXT');
});

test('style axes and recorded proportions drive radius, elevation and density', { skip: !HAVE }, () => {
  const p = (id, c = 'saas-app') => DS.parameters({ context: ctx(c), style: DS.loadStyle(id) });
  assert.equal(p('swiss-international').radiusBase, 0);
  assert.equal(p('swiss-international').elevation, 'borders');
  assert.equal(p('neo-brutalism').elevation, 'hard');
  assert.ok(p('claymorphism').radiusBase >= 20);
  assert.equal(p('neumorphism').elevation, 'soft');
  assert.equal(DS.parameters({ context: ctx('enterprise-data'), style: null }).density, 'compact');
  assert.equal(DS.parameters({ context: ctx('saas-app'), style: null, overrides: { density: 'spacious' } }).density, 'spacious');
});

test('the DTCG tree is strict 2025.10: every token typed, every reference rooted, raw values shaped', { skip: !HAVE }, async () => {
  for (const [style, context] of [['japandi', 'health'], ['swiss-international', 'saas-app'], ['memphis', 'marketing-site'], ['nid-indian-graphic-design', 'fintech'], ['neo-brutalism', 'developer-tool']]) {
    const t = await build(style, context);
    const { tokens, stray } = DS.walk(t.tree);
    assert.deepEqual(stray, [], `${style}: bare values`);
    const map = new Map(tokens);
    for (const [p, tk] of tokens) {
      assert.ok(tk.$type, `${p} has no $type`);
      const vals = [tk.$value, ...Object.values(tk.$extensions?.['com.kosha']?.modes || {})];
      for (const v of vals) {
        for (const m of JSON.stringify(v).matchAll(/"\{([A-Za-z0-9_.-]+)\}"/g)) assert.ok(map.has(m[1]), `${style} ${p} -> {${m[1]}} does not resolve from the root`);
        if (isRef(v)) continue;
        if (tk.$type === 'dimension' || tk.$type === 'duration') assert.ok(typeof v.value === 'number' && typeof v.unit === 'string', `${p} dimension shape`);
        if (tk.$type === 'color') assert.ok(v.colorSpace === 'srgb' && v.components.length === 3, `${p} colour shape`);
        if (tk.$type === 'cubicBezier') assert.ok(Array.isArray(v) && v.length === 4, `${p} bezier shape`);
        if (tk.$type === 'typography') for (const k of ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight']) assert.ok(k in v, `${p} lacks ${k}`);
      }
      const tier = tk.$extensions?.['com.kosha']?.tier;
      if (tier === 'semantic' || tier === 'component') assert.ok(/\{/.test(JSON.stringify(tk.$value)), `${p} is ${tier} but holds a raw value`);
      for (const v of vals) for (const m of JSON.stringify(v).matchAll(/\{([A-Za-z0-9_.-]+)\}/g)) if (tier === 'component') assert.doesNotMatch(m[1], /\.(light|dark)\./, `${p} is locked to one mode`);
    }
    const r = await DS.audit(t.tree);
    assert.equal(r.issues.filter((i) => i.level !== 'low').length, 0, `${style}: ${JSON.stringify(r.issues)}`);
  }
});

test('no CSS custom property refers to itself, and CSS carries dark, density and reduced-motion blocks', { skip: !HAVE }, async () => {
  const css = DS.toCSS(await build('neo-brutalism', 'developer-tool'));
  for (const m of css.matchAll(/^\s*(--[a-z0-9-]+): var\((--[a-z0-9-]+)\)/gm)) assert.notEqual(m[1], m[2], `${m[1]} refers to itself`);
  assert.doesNotMatch(css, /NaN|undefined|\{[a-z]/);
  assert.match(css, /:root\[data-theme="dark"\][\s\S]*--elevation-modal: var\(--shadow-modal-dark\)/);
  assert.match(css, /\[data-density="compact"\][\s\S]*--button-height-md: var\(--size-control-md\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*--duration-base: 0\.01ms/);
  assert.match(css, /--button-label-font-size: var\(--text-label-font-size\)/);
});

test('Figma output: every alias targets a variable of the same type, modes are complete, styles are buildable', { skip: !HAVE }, async () => {
  const f = DS.toFigma(await build('japandi'));
  const all = new Map(f.collections.flatMap((c) => c.variables.map((v) => [v.name, v])));
  assert.deepEqual(f.collections.map((c) => c.name), ['Primitives', 'Colour roles', 'Density', 'Semantic', 'Component']);
  for (const c of f.collections) for (const v of c.variables) for (const m of c.modes) {
    const val = v.values[m];
    assert.ok(val !== undefined, `${v.name} has no value for mode ${m}`);
    if (val && typeof val === 'object' && 'alias' in val) { const target = all.get(val.alias); assert.ok(target, `${v.name} aliases missing ${val.alias}`); assert.equal(target.type, v.type, `${v.name} (${v.type}) aliases ${val.alias} (${target.type})`); }
    if (v.type === 'FLOAT' && typeof val === 'number') assert.ok(Number.isFinite(val));
  }
  assert.ok(f.textStyles.length >= 8 && f.textStyles.every((s) => s.fontFamily && !s.fontFamily.includes(',') && s.lineHeightPercent > 100));
});

test('contrast holds for every role pair, light and dark, on ground and surface', { skip: !HAVE }, async () => {
  for (const style of ['japandi', 'swiss-international', 'nid-indian-graphic-design', 'neo-brutalism', 'vaporwave']) {
    const r = await DS.audit((await build(style)).tree);
    assert.deepEqual(r.issues.filter((i) => i.code === 'DS_A_CONTRAST'), [], style);
  }
});

test('a brand keeps its colours exactly, as primitives the roles reference', { skip: !HAVE }, async () => {
  const brand = { name: 'Test', colors: [{ hex: '#0F5C4D', name: 'Leaf', role: 'accent' }, { hex: '#FAF7F0', name: 'Paper', role: 'ground' }, { hex: '#1B1F1D', name: 'Ink', role: 'ink' }], fonts: [{ family: 'Fraunces', role: 'display' }] };
  const t = await build('japandi', 'saas-app', { brand });
  assert.equal(t.tree.color.brand.leaf.$value.hex, '#0F5C4D');
  assert.equal(t.tree.color.accent.$value, '{color.brand.leaf}');
  assert.equal(t.tree.color.ground.$value, '{color.brand.paper}');
  assert.equal(t.meta.faces.display, 'Fraunces');
});

test('touch-first contexts get 44px controls and nothing is set below 12px', { skip: !HAVE }, async () => {
  const t = await build('swiss-international', 'mobile-consumer');
  assert.ok(t.tree.size.control.comfortable.md.$value.value >= 44);
  const dense = await build('swiss-international', 'enterprise-data');
  assert.ok(dense.tree.font.size.xs.$value.value >= 12);
});

test('the audit catches bare values, broken and mode-locked references, cycles, raw semantic values and failing contrast', async () => {
  const T = (type, value, tier, modes) => ({ $type: type, $value: value, $extensions: { 'com.kosha': { tier, ...(modes ? { modes } : {}) } } });
  const bad = {
    stray: 'oops',
    color: { palette: { grey: T('color', '#777777', 'primitive') }, ink: T('color', '{color.palette.grey}', 'semantic'), ground: T('color', '#808080', 'semantic') },
    radius: { pill: T('dimension', '{radius.pill}', 'semantic') },
    button: { bg: T('color', '{color.light.accent}', 'component'), fg: T('color', '{color.nope}', 'component') },
  };
  const codes = new Set((await DS.audit(bad)).issues.map((i) => i.code));
  for (const c of ['DS_A_SHAPE', 'DS_A_REF', 'DS_A_CYCLE', 'DS_A_MODE', 'DS_A_RAW', 'DS_A_FOCUS', 'DS_A_DARK']) assert.ok(codes.has(c), `missing ${c}`);
  if (HAVE) assert.ok(codes.has('DS_A_CONTRAST'));
});

test('spec pages carry anatomy, states, keyboard, computed focus and bound tokens', { skip: !HAVE }, async () => {
  const page = DS.spec('button', await build('swiss-international'));
  for (const h of ['## Anatomy', '## States', '## Accessibility', '## Tokens', 'Bound in this system']) assert.ok(page.includes(h), `missing ${h}`);
  assert.match(page, /In this system that is 2px in #/);
  assert.throws(() => DS.spec('hoverboard'), (e) => e.code === 'DS_E_COMPONENT');
});

test('plan works before a style is chosen, and the CLI reports coded errors with exit status 2', async () => {
  const pl = await DS.plan({ contextPick: DS.pickContext(null, 'a citizen portal for driving licences'), overrides: {} });
  assert.equal(pl.palette, null);
  assert.ok(pl.inventory.core.some((c) => c.id === 'skip-link'));
  const run = (args) => { try { execFileSync(process.execPath, [CLI, ...args], { stdio: 'pipe' }); return null; } catch (e) { return { status: e.status, err: e.stderr.toString() }; } };
  assert.match(run(['spec']).err, /DS_E_ARG/);
  assert.match(run(['tokens', '--context', 'spaceship', '--colors', '#fff,#000,#c00']).err, /DS_E_CONTEXT/);
  assert.match(run(['tokens', '--style', 'japandi', '--density', 'roomy']).err, /DS_E_ARG/);
  assert.match(run(['tokens', '--style', 'japandi', '--radius', 'abc']).err, /DS_E_ARG/);
  assert.match(run(['tokens', '--style', 'japandi', '--mode', 'sepia']).err, /DS_E_ARG/);
  assert.match(run(['audit', '/no/such/tokens.json']).err, /DS_E_TOKENS/);
  assert.equal(run(['fly']).status, 2);
});
