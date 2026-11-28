import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { load, resolve, shortestPath, blend, suggest, validate, axisDistance } from '../scripts/style-graph.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const SCRIPT = path.join(ROOT, 'scripts', 'style-graph.mjs');
const g = load();
const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });

test('the shipped graph validates with no errors', () => {
  const r = validate(g);
  assert.deepEqual(r.problems, []);
  assert.ok(g.styles.length >= 200, `only ${g.styles.length} styles`);
});

test('every relation points at a real style', () => {
  const r = validate(g);
  assert.deepEqual(r.warn.filter((w) => /unknown/.test(w)), []);
});

test('Indian traditions are well represented', () => {
  assert.ok(g.styles.filter((s) => s.family === 'indian-roots').length >= 35);
  for (const id of ['madhubani', 'warli', 'gond', 'kalamkari', 'ajrakh', 'mughal', 'indo-saracenic', 'indian-modernism']) assert.ok(g.byId.has(id), id);
});

test('names, aliases and ids resolve; unknown names suggest', () => {
  assert.equal(resolve(g, 'Bauhaus').id, 'bauhaus');
  assert.equal(resolve(g, 'bauhaus').id, 'bauhaus');
  assert.throws(() => resolve(g, 'not a style at all'), /No style called/);
});

test('paths connect related styles', () => {
  const p = shortestPath(g, 'bauhaus', 'swiss-international');
  assert.ok(p && p.length <= 3, String(p));
  assert.deepEqual(shortestPath(g, 'bauhaus', 'bauhaus'), ['bauhaus']);
});

test('blend gives a bounded score, a split, the anchor recipe and borrow lists', () => {
  const r = blend(g, ['japandi', 'wabi-sabi']);
  assert.equal(r.pairs.length, 1);
  assert.ok(r.pairs[0].score >= 0 && r.pairs[0].score <= 100);
  assert.ok(['japandi', 'wabi-sabi'].includes(r.split.structure));
  assert.ok(r.anchor.recipe.length >= 4);
  assert.ok(r.borrow[0].signature_moves.length >= 2);
});

test('close styles score higher than distant ones', () => {
  const close = blend(g, ['bauhaus', 'swiss-international']).pairs[0].score;
  const far = blend(g, ['bauhaus', 'rococo']).pairs[0].score;
  assert.ok(close > far, `${close} <= ${far}`);
  assert.equal(axisDistance(g.byId.get('bauhaus'), g.byId.get('bauhaus')), 0);
});

test('suggest ranks by axes and mood, and honours --avoid', () => {
  const r = suggest(g, { forText: 'meditation app', mood: ['calm'], axes: { volume: 1, ornament: 1 }, limit: 5 });
  assert.equal(r.length, 5);
  assert.ok(r.every((x, i) => i === 0 || r[i - 1].score >= x.score));
  const top = r[0].id;
  assert.ok(!suggest(g, { forText: 'meditation app', mood: ['calm'], axes: { volume: 1 }, avoid: [top] }).some((x) => x.id === top));
});

test('the CLI handles show, blend, suggest, errors and JSON output', () => {
  assert.match(run('show', 'art-deco').stdout, /How to make it:/);
  assert.match(run('blend', 'swiss-international', 'madhubani').stdout, /Structure from:/);
  assert.equal(JSON.parse(run('suggest', '--for', 'fintech dashboard', '--axes', 'ornament=1', '--json').stdout).length, 10);
  const bad = run('show', 'nonexistent-style');
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /STYLE_E_UNKNOWN/);
  assert.equal(run('suggest', '--axes', 'loudness=3').status, 2);
});

test('the generated atlas is up to date', () => {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'build-atlas.mjs'), '--check'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.ok(fs.existsSync(path.join(ROOT, 'references', 'atlas', 'indian-roots.md')));
});
