import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFiles } from '../scripts/brand-read.mjs';
import { match, weave, readBrand, run as weaveRun } from '../scripts/brand-weave.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PALETTE = path.join(HERE, '..', '..', 'color-palette', 'scripts', 'palette.mjs');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kosha-brand-'));
const write = (name, text) => { const p = path.join(dir, name); fs.writeFileSync(p, text); return p; };

// A made-up brand in four formats a real brand guide arrives in.
const tokens = write('tokens.json', JSON.stringify({ color: { brand: { primary: { $type: 'color', $value: '#0F5C4D' }, sand: { $type: 'color', $value: '#EFE6D6' } }, text: { default: { $type: 'color', $value: '#1B1F1D' } }, feedback: { error: { $type: 'color', $value: '#B3261E' } } }, font: { heading: { $type: 'fontFamily', $value: ['Fraunces', 'serif'] } } }));
const css = write('brand.css', ':root { --brand-marigold: #E3A72F; --bg-paper: #FAF7F0; }\nbody { font-family: "Instrument Sans", system-ui; }');
const md = write('guide.md', '| Colour | Hex |\n|---|---|\n| Leaf green | #0F5C4D |\nHeadline font: Fraunces.');
const csv = write('palette.csv', 'name,hex,use\nLeaf green,#0F5C4D,primary\nMarigold,#E3A72F,highlight\n');
const figma = write('variables.json', JSON.stringify({ variables: [{ name: 'brand/primary', resolvedType: 'COLOR', valuesByMode: { '1:0': { r: 0.0588, g: 0.3608, b: 0.302, a: 1 } } }] }));

test('brand-read merges tokens, CSS, Markdown, CSV and Figma variables into one brand', () => {
  const b = readFiles([tokens, css, md, csv, figma]);
  const hexes = b.colors.map((c) => c.hex);
  for (const h of ['#0F5C4D', '#E3A72F', '#FAF7F0', '#1B1F1D', '#B3261E', '#EFE6D6']) assert.ok(hexes.includes(h), `missing ${h}`);
  assert.equal(b.colors.find((c) => c.hex === '#0F5C4D').role, 'accent');
  assert.equal(b.colors.find((c) => c.hex === '#1B1F1D').role, 'ink');
  assert.equal(b.colors.find((c) => c.hex === '#FAF7F0').role, 'ground');
  assert.equal(b.colors.find((c) => c.hex === '#B3261E').role, 'danger');
  assert.equal(b.colors.find((c) => c.hex === '#EFE6D6').role, undefined, 'a namespace word like "brand" must not make sand an accent');
  assert.ok(b.fonts.some((f) => f.family === 'Fraunces' && f.role === 'display'));
  assert.ok(b.fonts.some((f) => f.family === 'Instrument Sans'));
});

test('brand-read refuses formats it cannot read, with a code that says what to do', () => {
  const pdf = write('guide.pdf', '%PDF-1.4');
  assert.throws(() => readFiles([pdf]), (e) => e.code === 'BRAND_E_FORMAT' && /agent reads them/.test(e.detail));
  assert.throws(() => readFiles([]), (e) => e.code === 'BRAND_E_ARG');
  assert.throws(() => readFiles([write('bad.json', '{nope')]), (e) => e.code === 'BRAND_E_JSON');
});

test('match ranks styles and weave keeps every brand colour and font', { skip: !fs.existsSync(PALETTE) }, async () => {
  const brand = { name: 'Riverleaf', colors: [{ hex: '#0F5C4D', role: 'accent' }, { hex: '#1B1F1D', role: 'ink' }, { hex: '#FAF7F0', role: 'ground' }, { hex: '#E3A72F' }], fonts: [{ family: 'Fraunces', role: 'display' }], mood: ['calm', 'crafted'] };
  const m = await match(brand, { limit: 5 });
  assert.equal(m.matches.length, 5);
  assert.ok(m.matches[0].score >= m.matches[4].score);
  const w = await weave(brand, 'japandi');
  for (const c of brand.colors) assert.ok(w.keep.colours.some((k) => k.startsWith(c.hex)), `brand colour ${c.hex} not kept`);
  assert.deepEqual(w.keep.fonts, ['Fraunces']);
  assert.equal(w.palette.light.accent, '#0F5C4D');
  assert.ok(w.styleBrings.signatureMoves.length > 0);
});

test('the weave CLI explains a missing argument with a code', () => {
  const CLI = path.join(HERE, '..', 'scripts', 'brand-weave.mjs');
  try { execFileSync(process.execPath, [CLI, 'weave'], { stdio: 'pipe' }); assert.fail('should exit'); }
  catch (e) { assert.equal(e.status, 2); assert.match(e.stderr.toString(), /WEAVE_E_ARG/); }
});

// ---------- regression tests for the 2026-11 review ----------

const READ_CLI = path.join(HERE, '..', 'scripts', 'brand-read.mjs');
const WEAVE_CLI = path.join(HERE, '..', 'scripts', 'brand-weave.mjs');
const cliRun = (cli, args) => { try { return { status: 0, out: execFileSync(process.execPath, [cli, ...args], { stdio: 'pipe' }).toString() }; } catch (e) { return { status: e.status, err: e.stderr.toString() }; } };
const hexesOf = (b) => b.colors.map((c) => c.hex);

test('finding 1: every 1 MB adversarial input reads in under a second', () => {
  const MB = 1 << 20;
  const cases = {
    'dashes.css': '-'.repeat(MB),
    'vars-nosemi.css': '--a:b '.repeat(MB / 6),
    'rgb-noclose.css': 'rgb(1,1,1 '.repeat(MB / 10),
    'oklch-noclose.css': 'oklch( '.repeat(MB / 7),
    'fontfam.css': 'font-family: x '.repeat(MB / 15),
    'comment-noclose.css': ':root{--a:#fff}/*' + '*'.repeat(MB),
    'style-noclose.html': '<style '.repeat(MB / 7),
    'attrs.html': '<p style="color:'.repeat(MB / 17),
    'commas.md': ','.repeat(MB),
    'commas-font.md': 'font ' + ','.repeat(MB),
    'font-nocolon.md': 'font '.repeat(MB / 5),
    'fontlines.md': 'body font Lora\n'.repeat(MB / 15),
    'parens.md': '('.repeat(MB),
  };
  for (const [name, text] of Object.entries(cases)) {
    const p = write(`adv-${name}`, text);
    const t = performance.now();
    readFiles([p]);
    const ms = performance.now() - t;
    assert.ok(ms < 1000, `${name} took ${ms.toFixed(0)} ms`);
  }
  const big = write('big.css', ' '.repeat(2 * 1024 * 1024 + 1));
  assert.throws(() => readFiles([big]), (e) => e.code === 'BRAND_E_SIZE' && Boolean(e.detail));
  const long = readFiles([write('long.md', 'Primary colour: #C4552B ' + 'x'.repeat(5000))]);
  assert.ok(hexesOf(long).includes('#C4552B'));
  assert.ok(long.warnings.some((w) => /longer than 2000/.test(w)));
});

test('finding 2: deeply nested JSON gives a warning, not a stack overflow', () => {
  const deep = write('deep.json', '{"a":'.repeat(100000) + '1' + '}'.repeat(100000));
  const b = readFiles([deep]);
  assert.ok(b.warnings.some((w) => /deeper than 64/.test(w)));
  const arr = readFiles([write('deep-arr.json', '['.repeat(100000) + ']'.repeat(100000))]);
  assert.ok(Array.isArray(arr.colors));
  const r = cliRun(READ_CLI, [deep]);
  assert.equal(r.status, 0, r.err);
  // A token just inside the limit is still read.
  let node = { $type: 'color', $value: '#123456' };
  for (let i = 0; i < 60; i++) node = { ['k' + i]: node };
  assert.ok(hexesOf(readFiles([write('ok-deep.json', JSON.stringify(node))])).includes('#123456'));
});

test('finding 3: invalid colours go to warnings and Figma channels are clamped', () => {
  const b = readFiles([write('bad-colours.css', ':root { --a: oklch(from #f00 l c h); --b: rgb(1.2.3 0 0); --c: #0F5C4D; --d: hsl(nope); }')]);
  assert.deepEqual(hexesOf(b), ['#0F5C4D']);
  assert.ok(b.warnings.some((w) => /oklch\(from #f00/.test(w)));
  const f = readFiles([write('figma-bad.json', JSON.stringify({ variables: [{ name: 'x', resolvedType: 'COLOR', valuesByMode: { 1: { r: 'a', g: 1, b: 1 } } }, { name: 'y', resolvedType: 'COLOR', valuesByMode: { 1: { r: 2, g: -1, b: 0.5 } } }] }))]);
  assert.deepEqual(hexesOf(f), ['#FF0080']);
  assert.ok(f.warnings.some((w) => /figma variables x/.test(w)));
});

test('finding 4: non-object and mistyped JSON is skipped with warnings, never a TypeError', () => {
  for (const [name, body] of [['null.json', 'null'], ['num.json', '5'], ['str.json', '"x"'], ['colors-null.json', '{"colors":[null, 5, {"hex":null}], "fonts":[null]}'], ['fonts-num.json', '{"colors":[], "fonts":[{"family":5}]}'], ['fontnull.json', '{"font":{"family":{"$type":"fontFamily","$value":null}}, "f2":{"$type":"fontFamily","$value":[null, 3]}, "t":{"$type":"typography","$value":{"fontFamily":5}}}']]) {
    const p = write(name, body);
    let b;
    assert.doesNotThrow(() => { b = readFiles([p]); }, name);
    assert.ok(b.fonts.every((x) => typeof x.family === 'string'), name);
    const r = cliRun(READ_CLI, [p]);
    assert.equal(r.status, 0, `${name}: ${r.err}`);
  }
  const mixed = readFiles([write('mixed.json', '{"colors":["#0F5C4D", {"value":"#E3A72F", "name": 7}], "fonts":["Fraunces", {"family":"Instrument Sans"}]}')]);
  assert.deepEqual(hexesOf(mixed).sort(), ['#0F5C4D', '#E3A72F']);
  assert.deepEqual(mixed.fonts.map((x) => x.family).sort(), ['Fraunces', 'Instrument Sans']);
});

test('finding 5: comments, url() and selectors are never read as colours', () => {
  const css = '/* old brand: --old: #FF00FF; */\n:root { --brand: #112233; /* #ABCDEF */ }\n.x{background:url(#abc) url("data:image/svg+xml;utf8,<svg fill=\'#00ff00\'/>")}\n#bad{color:#C4552B} #fed{}\n';
  assert.deepEqual(hexesOf(readFiles([write('comments.css', css)])).sort(), ['#112233', '#C4552B']);
  const html = '<!-- <style>:root{--x:#FF00FF}</style> --><style>/* #ABCDEF */ a{color:#0F5C4D}</style><svg><rect fill="#E3A72F"/></svg><p style="background:#FAF7F0">#bad</p>';
  assert.deepEqual(hexesOf(readFiles([write('page.html', html)])).sort(), ['#0F5C4D', '#E3A72F', '#FAF7F0']);
  assert.deepEqual(hexesOf(readFiles([write('notes.md', '<!-- Old: #FF00FF -->\nSee [top](#fed). Primary colour: #0F5C4D\n')])), ['#0F5C4D']);
});

test('finding 6: issue numbers in Markdown are not colours, colour lines still are', () => {
  const b = readFiles([write('issues.md', '# Brand guide\nFixed in #123 and #456.\nPrimary: #C4552B\n')]);
  assert.deepEqual(hexesOf(b), ['#C4552B']);
  const t = readFiles([write('greys.md', '| Name | Hex |\n|---|---|\n| Grey | #333 |\nBorder colour #999\nRule: #666\n')]);
  assert.deepEqual(hexesOf(t).sort(), ['#333333', '#666666', '#999999']);
});

test('finding 7: font matching uses one index and still finds known faces', () => {
  const b = readFiles([write('fonts.md', 'Headline font: Fraunces, body text in Source Sans 3.\nDisplay typeface: Playfair Display\n')]);
  const fam = b.fonts.map((f) => f.family);
  assert.ok(fam.includes('Fraunces') && fam.includes('Playfair Display'), fam.join(', '));
  const p = write('many-font-lines.md', 'Body font Lora and Fraunces with Inter\n'.repeat(20000));
  const t = performance.now();
  readFiles([p]);
  assert.ok(performance.now() - t < 1000, 'font lines are slow');
});

test('finding 8: brand.json with a string mood, string rules or string colours weaves', { skip: !fs.existsSync(PALETTE) }, async () => {
  const p1 = write('b-mood.json', JSON.stringify({ colors: [{ hex: '#F6F1E7' }, { hex: '#1D2B3A' }, { hex: '#C4552B' }], mood: 'calm', rules: 'no gradients', fonts: ['Fraunces'] }));
  const b = readBrand(p1);
  assert.deepEqual(b.mood, ['calm']);
  assert.deepEqual(b.rules, ['no gradients']);
  assert.deepEqual(b.fonts, [{ family: 'Fraunces' }]);
  assert.ok((await match(b, { limit: 3 })).matches.length === 3);
  const w = await weave(b, 'japandi');
  assert.deepEqual(w.keep.rules, ['no gradients']);
  const p2 = write('b-str.json', JSON.stringify({ colors: ['#F6F1E7', '#1D2B3A', '#C4552B'] }));
  assert.equal((await weave(readBrand(p2), 'japandi')).palette.light.accent, '#C4552B');
  for (const [name, body] of [['b-null.json', 'null'], ['b-mood-obj.json', '{"colors":["#fff"],"mood":{"a":1}}'], ['b-col.json', '{"colors":[5]}'], ['b-fonts.json', '{"colors":["#fff"],"fonts":"Lora"}']]) {
    assert.throws(() => readBrand(write(name, body)), (e) => e.code === 'WEAVE_E_BRAND', name);
  }
  const r = cliRun(WEAVE_CLI, ['weave', write('b-bad.json', '{"colors":[{"hex":"oklch(from #f00 l c h)"}]}'), 'japandi']);
  assert.equal(r.status, 2);
  assert.match(r.err, /WEAVE_E_BRAND/);
});

test('finding 9: a one-colour brand weaves', { skip: !fs.existsSync(PALETTE) }, async () => {
  const w = await weave({ colors: [{ hex: '#C4552B' }] }, 'japandi');
  assert.equal(w.palette.light.accent, '#C4552B');
  assert.ok(w.keep.colours[0].startsWith('#C4552B'));
});

test('finding 10: --limit must be a whole number from 1 to 50', { skip: !fs.existsSync(PALETTE) }, async () => {
  const p = write('b-limit.json', JSON.stringify({ colors: ['#F6F1E7', '#1D2B3A', '#C4552B'] }));
  for (const bad of ['-3', '0', '51', '2.5', 'many', '']) {
    await assert.rejects(weaveRun(['match', p, '--limit', bad]), (e) => e.code === 'WEAVE_E_ARG', bad);
  }
  await assert.rejects(weaveRun(['match', p, '--limit']), (e) => e.code === 'WEAVE_E_ARG');
  assert.equal(JSON.parse(await weaveRun(['match', p, '--limit', '3', '--json'])).matches.length, 3);
  await assert.rejects(match({ colors: ['#fff'] }, { limit: -3 }), (e) => e.code === 'WEAVE_E_ARG');
});
