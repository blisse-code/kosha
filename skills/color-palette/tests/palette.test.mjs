import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as P from '../scripts/palette.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.join(HERE, '..', 'scripts', 'palette.mjs');
const STYLES = path.join(HERE, '..', '..', 'design-styles', 'data', 'styles.json');

test('parses every colour notation to the same sRGB', () => {
  assert.equal(P.hex(P.parse('#c4552b')), '#C4552B');
  assert.equal(P.hex(P.parse('#fff')), '#FFFFFF');
  assert.equal(P.hex(P.parse('rgb(196 85 43)')), '#C4552B');
  assert.ok(P.deltaE(P.parse('hsl(16.5 64% 47%)'), '#C4552B') < 0.01, 'hsl is read to within a just-noticeable difference');
  assert.throws(() => P.parse('reddish'), (e) => e.code === 'PALETTE_E_COLOR');
});

test('OKLCH round-trips and out-of-gamut colours are mapped inside sRGB', () => {
  for (const h of ['#C4552B', '#0B6E4F', '#1D2B3A', '#E8B04A', '#FFFFFF', '#000000']) assert.equal(P.hex(P.fromOklch(P.toOklch(P.parse(h))).rgb), h);
  const wild = P.fromOklch([0.7, 0.4, 145]);
  assert.equal(wild.clipped, true);
  assert.ok(wild.rgb.every((c) => c >= 0 && c <= 1));
});

test('WCAG ratios and APCA values match their reference points', () => {
  assert.equal(P.contrast('#000', '#fff').toFixed(2), '21.00');
  assert.equal(P.contrast('#767676', '#fff').toFixed(2), '4.54');
  assert.ok(Math.abs(P.apca('#000', '#fff') - 106.04) < 0.2);
  assert.ok(Math.abs(P.apca('#fff', '#000') + 107.88) < 0.2);
  assert.equal(P.apca('#777', '#777'), 0);
});

test('a ramp has 11 steps, keeps the seed exactly and runs light to dark', () => {
  const r = P.ramp('#0B6E4F');
  assert.equal(r.length, 11);
  assert.equal(r.filter((x) => x.seed).length, 1);
  assert.equal(r.find((x) => x.seed).hex, '#0B6E4F');
  const L = r.map((x) => P.toOklch(P.parse(x.hex))[0]);
  for (let i = 1; i < L.length; i++) assert.ok(L[i] < L[i - 1], `step ${r[i].step} is not darker than ${r[i - 1].step}`);
});

test('fitContrast judges the rounded hex, so what ships passes', () => {
  for (const [c, bg, need] of [['#E8B04A', '#F6F1E7', 4.5], ['#B98A6B', '#ECE6DC', 3], ['#2F7D4F', '#101418', 4.5]]) {
    const out = P.fitContrast(c, bg, need);
    assert.ok(out && P.contrast(out, bg) >= need, `${c} on ${bg} -> ${out}`);
  }
});

test('every style in the atlas yields a palette that passes every check, light and dark', { skip: !fs.existsSync(STYLES) }, () => {
  const styles = JSON.parse(fs.readFileSync(STYLES, 'utf8'));
  const fails = [];
  for (const s of styles) {
    const p = P.fromStyle(s.id);
    for (const [theme, rows] of Object.entries(p.checks)) for (const r of rows) if (!r.pass) fails.push(`${s.id} ${theme} ${r.fg}/${r.bg} ${r.ratio}`);
  }
  assert.deepEqual(fails, []);
});

test('the brand core is kept exactly and signals never become the accent', () => {
  const brand = { name: 'Test', colors: [{ hex: '#0F5C4D', role: 'accent' }, { hex: '#1B1F1D', role: 'ink' }, { hex: '#FAF7F0', role: 'ground' }, { hex: '#B3261E', role: 'danger' }, { hex: '#E3A72F' }] };
  const p = P.fromBrand(brand);
  assert.equal(p.light.accent, '#0F5C4D');
  assert.equal(p.light.ground, '#FAF7F0');
  assert.equal(p.light.ink, '#1B1F1D');
  assert.equal(p.light.secondary, '#E3A72F');
  assert.equal(p.light.danger, '#B3261E');
  assert.ok(p.brandColors.every((c) => c.keptExactly));
});

test('a low-contrast brand ink is kept for display and replaced for body text, with a note', () => {
  const p = P.buildRoles({ ground: '#FFFFFF', ink: '#A0A0A0', accent: '#3366CC' });
  assert.ok(P.contrast(p.light.ink, p.light.ground) >= 4.5);
  assert.ok(p.notes.some((n) => n.includes('#A0A0A0')));
});

test('colour-vision simulation flags a red and green pair', () => {
  const clashes = P.cvdClashes({ ok: '#3E8E41', error: '#C0392B' }, 0.08);
  assert.ok(clashes.some((c) => c.type === 'deutan' || c.type === 'protan'));
});

test('CSS export follows the light, dark-by-preference, dark-by-toggle pattern', () => {
  const css = P.toCSS(P.buildRoles({ ground: '#F6F1E7', ink: '#1D2B3A', accent: '#C4552B' }));
  assert.match(css, /:root \{\n  --ground: #F6F1E7;/);
  assert.match(css, /@media \(prefers-color-scheme: dark\) \{\n  :root:not\(\[data-theme="light"\]\)/);
  assert.match(css, /:root\[data-theme="dark"\]/);
  const tokens = P.toTokens(P.buildRoles({ ground: '#F6F1E7', ink: '#1D2B3A', accent: '#C4552B' }));
  assert.equal(tokens.color.light.accent.$type, 'color');
  assert.equal(tokens.color.ramp.accent['500'].$type, 'color');
});

test('the CLI reports errors with stable codes and exit status 2', () => {
  const run = (args) => { try { execFileSync(process.execPath, [CLI, ...args], { stdio: 'pipe' }); return null; } catch (e) { return { status: e.status, err: e.stderr.toString() }; } };
  assert.match(run(['check', '#fff']).err, /PALETTE_E_ARG/);
  assert.match(run(['ramp', 'blueish']).err, /PALETTE_E_COLOR/);
  assert.match(run(['from-hex', '--ground', '#fff']).err, /PALETTE_E_ANCHORS/);
  const missing = path.join(os.tmpdir(), 'no-such-brand-file.json');
  assert.match(run(['from-brand', missing]).err, /PALETTE_E_BRAND/);
  assert.equal(run(['nonsense']).status, 2);
  const ok = JSON.parse(execFileSync(process.execPath, [CLI, 'check', '#1D2B3A', '#F6F1E7', '--json']).toString());
  assert.ok(ok.passes['AAA body text 7']);
});

// ---------- regression tests for the 2026-11 review ----------

const cli = (args) => { try { return { status: 0, out: execFileSync(process.execPath, [CLI, ...args], { stdio: 'pipe' }).toString() }; } catch (e) { return { status: e.status, err: e.stderr.toString() }; } };
const allPass = (p) => [...p.checks.light, ...p.checks.dark].filter((r) => !r.pass).map((r) => `${r.fg}/${r.bg} ${r.ratio}`);
const isLight = (h) => P.toOklch(P.parse(h))[0] >= 0.5;

test('finding 11: a ground darker than the ink gives a real light theme and a true note', () => {
  const p = P.buildRoles({ ground: '#111111', ink: '#EEEEEE', accent: '#C4552B' });
  assert.ok(isLight(p.light.ground) && !isLight(p.light.ink), `light set is ${p.light.ground} / ${p.light.ink}`);
  assert.equal(p.dark.ground, '#111111', 'the given dark ground is kept in the dark set');
  assert.equal(p.dark.ink, '#EEEEEE', 'the given ink is kept in the dark set');
  assert.deepEqual(allPass(p), []);
  assert.ok(p.notes.some((n) => n.includes('#111111') && /dark theme/.test(n)));
  assert.ok(!p.notes.some((n) => /"light" set is the dark-first/.test(n)), 'the old, wrong note is gone');
});

test('finding 12: no null in any note, and body text always passes', () => {
  const p = P.buildRoles({ ground: '#C25417', ink: '#053189', accent: '#6BCA21' });
  assert.ok(P.contrast(p.light.ink, p.light.ground) >= 4.5);
  for (const n of p.notes) assert.ok(!/\bnull\b|undefined|NaN/.test(n), n);
});

test('finding 13: fitContrast finds a colour whenever black or white passes, in either direction, on the rounded hex', () => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const rhex = () => '#' + Array.from({ length: 3 }, () => Math.floor(rnd() * 256).toString(16).padStart(2, '0')).join('');
  let n = 0;
  for (let i = 0; i < 1500; i++) {
    const c = rhex(), bg = rhex();
    for (const need of [3, 4.5, 7]) {
      const possible = P.contrast('#000000', bg) >= need || P.contrast('#FFFFFF', bg) >= need;
      const out = P.fitContrast(c, bg, need);
      if (!possible) { assert.equal(out, null); continue; }
      n++;
      assert.ok(out && P.contrast(out, bg) >= need, `${c} on ${bg} at ${need}: ${out}`);
    }
  }
  assert.ok(n > 1000, `only ${n} solvable cases were exercised`);
  assert.equal(P.fitContrast('#808080', '#808080', 22), null, 'beyond 21:1 nothing passes');
});

test('finding 14: role-tagged colours are not sorted into the ground, and a failing ink tries the brand first', () => {
  const a = P.rolesFromColors([{ hex: '#F2D7A0', role: 'accent' }, { hex: '#333333', role: 'ink' }, { hex: '#55AA88' }]);
  assert.notEqual(a.ground, '#F2D7A0', 'the tagged accent became the ground');
  assert.equal(a.accent, '#F2D7A0');
  const b = P.rolesFromColors(['#FAF7F0', { hex: '#1D2B3A', role: 'secondary' }, '#C4552B']);
  assert.equal(b.ground, '#FAF7F0');
  assert.equal(b.ink, '#1D2B3A', 'the brand\'s dark secondary is used as ink before one is made');
});

test('finding 15: two saturated colours never make a saturated ground', () => {
  const a = P.rolesFromColors(['#C4552B', '#1D2B3A']);
  const [L, C] = P.toOklch(P.parse(a.ground));
  assert.ok(L >= 0.95 && C <= 0.02, `ground ${a.ground}`);
  assert.equal(a.ink, '#1D2B3A');
  assert.equal(a.accent, '#C4552B');
  assert.ok(a.notes.some((n) => n.includes(a.ground)));
});

test('finding 16: one colour is enough; it stays the accent, with a note', () => {
  const p = P.fromBrand({ colors: [{ hex: '#C4552B' }] });
  assert.equal(p.light.accent, '#C4552B');
  assert.ok(isLight(p.light.ground) && !isLight(p.light.ink));
  assert.deepEqual(allPass(p), []);
  assert.ok(p.notes.some((n) => /Only one brand colour/.test(n)));
  assert.throws(() => P.rolesFromColors([]), (e) => e.code === 'PALETTE_E_ANCHORS');
  assert.equal(P.fromBrand({ colors: ['#FFFFFF', '#000000', '#C4552B'] }).light.accent, '#C4552B', 'string colours are read');
  assert.throws(() => P.fromBrand({ colors: [null] }), (e) => e.code === 'PALETTE_E_BRAND');
  assert.throws(() => P.fromBrand({ colors: '#fff' }), (e) => e.code === 'PALETTE_E_BRAND');
});

test('finding 17: malformed numbers are refused, never turned into NaN colours', () => {
  for (const bad of ['rgb(1.2.3 0 0)', 'oklch(. . .)', 'hsl(-- 50% 50%)', 'rgb(1 2)', 'rgb(1 2 3', 'rgb(1e999 0 0)', 'oklch(0.5 0.1 30', 'rgb(red 0 0)']) {
    assert.throws(() => P.parse(bad), (e) => e.code === 'PALETTE_E_COLOR', bad);
  }
  assert.equal(P.hex(P.parse('hsl(0 150% 50%)')), '#FF0000', 'hsl saturation is clamped');
  assert.match(cli(['check', 'rgb(1.2.3 0 0)', '#fff']).err, /PALETTE_E_COLOR/);
});

test('finding 18: --json, --css and --tokens never swallow the next argument', () => {
  const r = cli(['ramp', '--json', '#C4552B']);
  assert.equal(r.status, 0, r.err);
  assert.equal(JSON.parse(r.out).find((x) => x.seed).hex, '#C4552B');
  const c = cli(['from-hex', '--css', '#F6F1E7', '#1D2B3A', '#C4552B']);
  assert.equal(c.status, 0, c.err);
  assert.match(c.out, /--accent: #C4552B;/);
});

test('finding 19: gamut mapping keeps lightness near black', () => {
  assert.ok(Math.abs(P.toOklch(P.fromOklch([0.03, 0.4, 250]).rgb)[0] - 0.03) < 0.002);
  for (let L = 0.02; L <= 0.98; L += 0.04) for (let h = 0; h < 360; h += 15) {
    const got = P.toOklch(P.fromOklch([L, 0.4, h]).rgb)[0];
    assert.ok(Math.abs(got - L) < 0.005, `L ${L.toFixed(2)} h ${h} drifted to ${got.toFixed(4)}`);
  }
});

test('finding 20: from-hex takes loose colours and role flags together', () => {
  const r = cli(['from-hex', '#fff', '--ink', '#111', '--accent', '#C4552B', '--json']);
  assert.equal(r.status, 0, r.err);
  const p = JSON.parse(r.out);
  assert.equal(p.light.ground, '#FFFFFF');
  assert.equal(p.light.ink, '#111111');
  assert.equal(p.light.accent, '#C4552B');
});

test('finding 21: modern CSS colour notations are read', () => {
  const same = (a, b) => assert.equal(P.hex(P.parse(a)), b, a);
  same('rgb(100% 0% 0%)', '#FF0000');
  same('rgb(255 0 0 / 50%)', '#FF0000');
  same('hsl(120 50 50)', P.hex(P.parse('hsl(120 50% 50%)')));
  same('hsl(-240 50% 50%)', P.hex(P.parse('hsl(120 50% 50%)')));
  same('hsl(0.5turn 50% 50%)', P.hex(P.parse('hsl(180 50% 50%)')));
  same('oklch(0.62 0.2 30deg)', P.hex(P.parse('oklch(62% 0.2 30)')));
});

test('the role names the design-system skill depends on are all present in both themes', () => {
  const need = ['ground', 'surface', 'ink', 'muted', 'line', 'accent', 'accent-ink', 'accent-ui', 'accent-button', 'on-accent', 'secondary', 'success', 'warning', 'danger', 'info', 'danger-button', 'on-danger', 'success-button', 'on-success', 'accent-tint', 'success-tint', 'warning-tint', 'danger-tint', 'info-tint', 'surface-inverse', 'on-inverse'];
  const p = P.buildRoles({ ground: '#F6F1E7', ink: '#1D2B3A', accent: '#C4552B', secondary: '#0B6E4F' });
  for (const t of ['light', 'dark']) for (const r of need) assert.ok(p[t][r], `${t}.${r} missing`);
});

test('no raw TypeError escapes the palette CLI', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kosha-pal-'));
  for (const [name, body] of [['null.json', 'null'], ['nums.json', '{"colors":[5]}'], ['str.json', '{"colors":"#fff"}']]) {
    fs.writeFileSync(path.join(dir, name), body);
    const r = cli(['from-brand', path.join(dir, name)]);
    assert.equal(r.status, 2, name);
    assert.match(r.err, /PALETTE_E_\w+/, name);
    assert.ok(!/TypeError|at file:/.test(r.err), `${name}: ${r.err}`);
  }
});
