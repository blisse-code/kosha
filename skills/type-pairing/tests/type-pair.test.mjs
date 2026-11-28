import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import { load, classify, pairScore, suggest, scale, forStyle, bodyCapable, find, expandScripts, readBrief, CLASSES, OVERUSED, MATRIX } from '../scripts/type-pair.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const SCRIPT = path.join(ROOT, 'scripts', 'type-pair.mjs');
const STYLES = path.join(ROOT, '..', 'design-styles', 'data', 'styles.json');
const g = load();
const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
const codeOf = (fn) => {
  try {
    fn();
  } catch (err) {
    return err.code;
  }
  return null;
};

test('typefaces.json is complete, valid and within its size budget', () => {
  const file = path.join(ROOT, 'data', 'typefaces.json');
  assert.ok(fs.statSync(file).size < 730 * 1024, 'typefaces.json is over about 700 KB');
  assert.ok(g.faces.length > 2000);
  const seen = new Set();
  for (const f of g.faces) {
    assert.ok(!seen.has(f.family), `duplicate ${f.family}`);
    seen.add(f.family);
    assert.ok(CLASSES.includes(f.class), `${f.family}: class ${f.class}`);
    assert.ok(['serif', 'sans', 'display', 'handwriting', 'mono'].includes(f.category), `${f.family}: category ${f.category}`);
    assert.ok(Array.isArray(f.scripts), `${f.family}: scripts`);
    assert.ok(f.weights === null || f.weights.every(Number.isInteger), `${f.family}: weights`);
  }
  assert.ok(g.faces.filter((f) => f.curated).length >= 300 + 144, 'too few curated classes');
  const top300 = g.faces.filter((f) => f.source === 'google').sort((a, b) => a.popularity - b.popularity).slice(0, 300);
  assert.deepEqual(top300.filter((f) => !f.curated).map((f) => f.family), [], 'every one of the 300 most popular Google families has a curated class');
});

test('every record has source, licence, free and url, consistently', () => {
  const sources = new Set();
  for (const f of g.faces) {
    assert.ok(['google', 'fontshare', 'fontsource', 'adobe', 'foundry'].includes(f.source), `${f.family}: source ${f.source}`);
    sources.add(f.source);
    assert.equal(typeof f.free, 'boolean', `${f.family}: free`);
    assert.ok(f.license, `${f.family}: license`);
    assert.match(f.url, /^https:\/\//, `${f.family}: url`);
    if (f.source === 'adobe') assert.ok(f.license === 'adobe-cc' && !f.free, `${f.family}: adobe faces are adobe-cc and paid`);
    if (f.source === 'google') assert.ok(f.free && /^https:\/\/fonts\.google\.com\/specimen\//.test(f.url), f.family);
    if (f.source === 'fontshare') assert.ok(['ITF-FFL', 'OFL-1.1'].includes(f.license) && f.url.startsWith('https://www.fontshare.com/fonts/'), f.family);
    if (f.license === 'commercial') assert.equal(f.free, false, f.family);
  }
  assert.equal(sources.size, 5);
  assert.equal(classify('Satoshi').license, 'ITF-FFL');
  assert.equal(classify('Commit Mono').source, 'fontsource');
  assert.equal(classify('Söhne').source, 'foundry');
});

test('every styles.json typeface and free alternative resolves', { skip: !fs.existsSync(STYLES) && 'design-styles not installed' }, () => {
  const styles = JSON.parse(fs.readFileSync(STYLES, 'utf8'));
  const missing = [];
  for (const s of styles) for (const t of s.values?.typefaces || []) if (t.free_alternative && !classify(t.free_alternative)) missing.push(`${s.id}: ${t.free_alternative}`);
  assert.deepEqual(missing, []);
});

test('every curated class name and alias points at a real family', () => {
  for (const [k, fams] of Object.entries(g.classes.classes)) {
    assert.ok(CLASSES.includes(k), k);
    for (const fam of fams) assert.equal(classify(fam)?.class, k, `${fam} should be ${k}`);
  }
  assert.equal(classify('Big Shoulders Display').family, 'Big Shoulders');
  assert.equal(classify('cormorant garamond italic').family, 'Cormorant Garamond');
});

test('paid faces and commercial names resolve to free relatives that exist and are free', () => {
  for (const f of g.faces.filter((x) => !x.free)) assert.ok(f.free_alternatives?.length, `${f.family} has no free relative`);
  for (const [name, m] of Object.entries(g.commercial)) {
    for (const alt of m.free_alternatives) {
      const r = classify(alt);
      assert.ok(r && !r.mapping, `${name} -> ${alt} is not in typefaces.json`);
      assert.equal(r.free, true, `${name} -> ${alt} is not free`);
    }
  }
  const h = classify('Helvetica');
  assert.ok(h.mapping && h.free_alternatives.includes('Instrument Sans'));
  assert.equal(classify('San Francisco').family, 'SF Pro');
  assert.equal(classify('nothing like this'), null);
});

test('the class matrix is symmetric and complete', () => {
  for (const a of CLASSES) for (const b of CLASSES) assert.equal(MATRIX[a][b], MATRIX[b][a], `${a}/${b}`);
  for (const a of CLASSES) for (const b of CLASSES) assert.ok(Number.isFinite(MATRIX[a][b]), `${a}/${b} missing`);
});

test('pairScore is symmetric and bounded', () => {
  const pairs = [['Fraunces', 'Source Sans 3'], ['Inter', 'Roboto'], ['Pacifico', 'Lobster'], ['IBM Plex Serif', 'IBM Plex Sans'], ['Helvetica', 'Lora'], ['Anek Latin', 'Tiro Devanagari Hindi']];
  for (const [a, b] of pairs) {
    const x = pairScore(a, b, { scripts: ['devanagari'] });
    const y = pairScore(b, a, { scripts: ['devanagari'] });
    assert.equal(x.score, y.score, `${a}/${b}`);
    assert.deepEqual(x.roles, y.roles);
    const r1 = pairScore(a, b, { roleA: 'display', roleB: 'body' });
    const r2 = pairScore(b, a, { roleA: 'body', roleB: 'display' });
    assert.equal(r1.score, r2.score, `${a}/${b} with roles`);
    for (const r of [x, r1]) assert.ok(r.score >= 0 && r.score <= 100 && Number.isInteger(r.score));
  }
  assert.ok(pairScore('IBM Plex Serif', 'IBM Plex Sans').score > pairScore('IBM Plex Serif', 'Lato').score, 'superfamily bonus');
});

test('a body face is never a display, script or handwriting face', () => {
  const rows = [...suggest({ limit: 12 }), ...suggest({ brief: 'kids playful game', limit: 8 }), ...suggest({ brief: 'luxury fashion', free: 'any', limit: 8 }), ...suggest({ anchor: 'Pacifico', limit: 6 })];
  assert.ok(rows.length > 20);
  for (const p of rows) assert.ok(bodyCapable(classify(p.body)), `${p.body} was suggested for body`);
  const bad = pairScore('Lora', 'Pacifico', { roleA: 'body', roleB: 'display' });
  const worse = pairScore('Pacifico', 'Lora', { roleA: 'body', roleB: 'display' });
  assert.ok(worse.score < bad.score && worse.warnings.some((w) => /never set body/.test(w)));
});

test('Devanagari is covered by the face that sets it or by a named partner', () => {
  const rows = suggest({ scripts: ['hindi'], limit: 8 });
  for (const p of rows) {
    for (const fam of [p.display, p.body]) {
      const f = classify(fam);
      const ok = f.scripts.includes('devanagari') || p.partners.some((x) => x.for === fam && x.script === 'devanagari');
      assert.ok(ok, `${fam} has no Devanagari and no partner`);
    }
  }
  const r = pairScore('Anek Latin', 'Lora', { scripts: ['devanagari'] });
  assert.ok(r.partners.some((x) => x.for === 'Anek Latin' && x.family === 'Anek Devanagari' && x.matched));
  assert.deepEqual(expandScripts('marathi,cjk').sort(), ['chinese-simplified', 'devanagari', 'japanese', 'korean', 'latin']);
  assert.ok(find({ script: 'devanagari', cls: 'humanist-sans' }).some((f) => f.family === 'Mukta'));
});

test('overused faces carry a penalty and warning unless a brand requires them', () => {
  for (const fam of OVERUSED) assert.ok(classify(fam), fam);
  const plain = pairScore('Inter', 'Lora');
  const brand = pairScore('Inter', 'Lora', { brand: ['Inter'] });
  assert.ok(plain.warnings.some((w) => /overused/.test(w)));
  assert.ok(!brand.warnings.some((w) => /Inter is overused/.test(w)));
  assert.equal(brand.score - plain.score, 10);
  const anchored = suggest({ anchor: 'Montserrat', limit: 4 });
  assert.ok(anchored.length && anchored.every((p) => [p.display, p.body].includes('Montserrat')), 'an anchor is kept, never replaced');
  assert.ok(anchored.every((p) => !p.warnings.some((w) => /Montserrat is overused/.test(w))));
});

test('the free filter, source filter and paid suggestions behave', () => {
  const free = suggest({ limit: 10 });
  assert.ok(free.every((p) => classify(p.display).free && classify(p.body).free), 'default is free faces');
  const fs_ = suggest({ sources: ['fontshare'], limit: 5 });
  assert.ok(fs_.length && fs_.every((p) => classify(p.display).source === 'fontshare' && classify(p.body).source === 'fontshare'));
  const paid = suggest({ free: false, limit: 6 });
  assert.ok(paid.length);
  for (const p of paid) {
    for (const fam of [p.display, p.body]) {
      assert.equal(classify(fam).free, false);
      assert.ok(p.relatives?.[fam]?.length, `${fam} has no free relative in the suggestion`);
    }
  }
  const brandPaid = suggest({ anchor: 'Söhne', limit: 3 });
  assert.ok(brandPaid.every((p) => [p.display, p.body].includes('Söhne') && p.relatives['Söhne']));
  const cli = run('find', '--paid', '--source', 'adobe', '--json');
  assert.equal(cli.status, 0);
  assert.ok(JSON.parse(cli.stdout).every((f) => f.source === 'adobe' && !f.free));
});

test('scale returns a modular scale and fluid clamp() values', () => {
  const s = scale({ base: 16, ratio: 1.25, steps: '-2..6' });
  assert.equal(s.steps.length, 9);
  assert.equal(s.steps.find((x) => x.step === 0).px, 16);
  assert.equal(s.steps.find((x) => x.step === 2).px, 25);
  assert.equal(scale({ ratio: 'perfect-fourth', steps: [1, 1] }).steps[0].px, 21.33);
  const f = scale({ base: 16, ratio: 1.2, maxBase: 20, maxRatio: 1.333, steps: '0..4' });
  for (const x of f.steps) assert.match(x.clamp, /^clamp\([\d.]+rem, -?[\d.]+rem \+ -?[\d.]+vw, [\d.]+rem\)$/);
});

test('forStyle brings a style\'s typefaces in as candidates', { skip: !fs.existsSync(STYLES) && 'design-styles not installed' }, () => {
  const r = forStyle('bauhaus');
  assert.equal(r.style.id, 'bauhaus');
  assert.ok(r.candidates.display.includes('Jost') || r.candidates.body.length);
  assert.ok(r.suggestions.length && r.suggestions.some((p) => p.reasons.some((x) => /named by the style bauhaus|follows the style|way Bauhaus sets type/.test(x))));
});

test('each failure condition has its own error code', () => {
  assert.equal(codeOf(() => pairScore('Not A Real Face', 'Lora')), 'TYPE_E_FAMILY');
  assert.equal(codeOf(() => forStyle('no-such-style', { stylesFile: STYLES })), fs.existsSync(STYLES) ? 'TYPE_E_STYLE' : 'TYPE_E_DATA');
  assert.equal(codeOf(() => forStyle('bauhaus', { stylesFile: path.join(HERE, 'missing', 'styles.json') })), 'TYPE_E_DATA');
  assert.equal(codeOf(() => load(path.join(HERE, 'no-data-here'))), 'TYPE_E_DATA');
  assert.equal(codeOf(() => scale({ ratio: 0.9 })), 'TYPE_E_USAGE');
  assert.equal(codeOf(() => scale({ steps: 'one to six' })), 'TYPE_E_USAGE');
  assert.equal(codeOf(() => pairScore('Lora', 'Jost', { roleA: 'caption' })), 'TYPE_E_USAGE');
  assert.equal(codeOf(() => suggest({ sources: ['myfonts'] })), 'TYPE_E_USAGE');
  assert.equal(codeOf(() => suggest({ free: 'maybe' })), 'TYPE_E_USAGE');
  const unknown = run('info', 'Not A Real Face', '--json');
  assert.equal(unknown.status, 1);
  assert.equal(JSON.parse(unknown.stderr).error.code, 'TYPE_E_FAMILY');
  assert.equal(run('frobnicate').status, 2);
  assert.match(run('check', 'Lora').stderr, /TYPE_E_USAGE/);
});

test('the CLI answers every command with JSON', () => {
  for (const args of [['pair', 'Anek Latin', '--script', 'devanagari', '--limit', '2'], ['check', 'Fraunces', 'Source Sans 3'], ['find', '--class', 'mono', '--min-weights', '4', '--italic'], ['scale', '--base', '18', '--ratio', '1.2', '--steps', '-1..4'], ['info', 'Mukta'], ['suggest', '--brief', 'developer docs', '--mono', '--limit', '2']]) {
    const r = run(...args, '--json');
    assert.equal(r.status, 0, `${args.join(' ')}: ${r.stderr}`);
    assert.doesNotThrow(() => JSON.parse(r.stdout), args.join(' '));
  }
  const mono = JSON.parse(run('suggest', '--brief', 'developer docs', '--limit', '2', '--json').stdout);
  assert.ok(mono.every((p) => p.mono && classify(p.mono).class === 'mono'));
});

test('a style\'s own faces lead its pairing (Swiss stays sans, one family allowed)', { skip: !fs.existsSync(STYLES) && 'design-styles not installed' }, () => {
  const top = forStyle('swiss-international').suggestions[0];
  for (const f of [top.display, top.body]) assert.ok(!/serif/i.test(classify(f).category === 'serif' ? 'serif' : ''), `${f} is a serif in a Swiss pairing`);
  const seen = new Set();
  for (const p of forStyle('memphis').suggestions) { const k = `${p.display}|${p.body}`; assert.ok(!seen.has(k), `duplicate pair ${k}`); seen.add(k); }
});

test('finding 22: keys like "constructor" never reach Object.prototype', () => {
  for (const k of ['constructor', '__proto__', 'toString', 'hasOwnProperty']) {
    assert.deepEqual(expandScripts([k]), ['latin', k.toLowerCase()], `expandScripts(${k})`);
    assert.deepEqual(readBrief(`a ${k} brand`).scripts, [], `readBrief(${k}) added a script`);
  }
  assert.throws(() => scale({ ratio: 'constructor' }), (e) => e.code === 'TYPE_E_USAGE');
  const r = run('suggest', '--script', 'constructor', '--limit', '1', '--json');
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotThrow(() => JSON.parse(r.stdout));
  const b = run('suggest', '--brief', 'constructor toString __proto__', '--limit', '1', '--json');
  assert.equal(b.status, 0, b.stderr);
  assert.ok(!/TypeError|is not a function|is not iterable/.test(b.stderr), b.stderr);
});

test('finding 23: importing type-pair from a file whose name ends in type-pair.mjs does not run the CLI', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kosha-tp-'));
  const host = path.join(dir, 'my-type-pair.mjs');
  fs.writeFileSync(host, `import * as T from ${JSON.stringify(pathToFileURL(SCRIPT).href)};\nprocess.stdout.write('imported:' + typeof T.suggest);\n`);
  const r = spawnSync(process.execPath, [host], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout, 'imported:function', 'the CLI ran on import and printed its own output');
  assert.equal(r.stderr, '');
});
