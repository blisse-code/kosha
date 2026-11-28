import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = path.join(HERE, '..', 'scripts', 'motion-audit.mjs');
const run = (...args) => {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr };
};
const audit = (dir) => JSON.parse(run(path.join(HERE, 'fixtures', dir), '--json').out);

test('every rule fires on the planted problems', () => {
  const rules = new Set(audit('bad').findings.map((f) => f.rule));
  for (const id of ['MA001-layout-property', 'MA002-transition-all', 'MA003-no-reduced-motion', 'MA004-zero-kill-switch', 'MA006-flash-risk', 'MA007-duplicate-view-transition-name', 'MA008-blocking-scroll-listener', 'MA009-unguarded-hover-motion', 'MA010-hidden-until-script', 'MA011-ease-in-entrance', 'MA012-linear-spatial', 'MA013-broad-will-change', 'MA014-long-ui-transition', 'MA015-interval-animation', 'MA016-scale-from-zero', 'MA005-endless-no-pause', 'MA017-scroll-handler-animation']) {
    assert.ok(rules.has(id), `${id} did not fire`);
  }
});

test('the clean sample has no findings', () => {
  const r = audit('good');
  assert.deepEqual(r.findings.map((f) => `${f.rule} ${f.line}`), []);
});

test('a slow spinner is not a flash risk', () => {
  const flash = audit('bad').findings.filter((f) => f.rule === 'MA006-flash-risk');
  assert.equal(flash.length, 1);
  assert.match(flash[0].detail, /200ms/);
});

test('findings point at the right line', () => {
  const all = audit('bad').findings;
  assert.equal(all.find((f) => f.rule === 'MA002-transition-all').line, 1);
  assert.equal(all.find((f) => f.rule === 'MA007-duplicate-view-transition-name').line, 18);
  assert.equal(all.find((f) => f.rule === 'MA017-scroll-handler-animation').line, 1);
  assert.equal(all.find((f) => f.rule === 'MA008-blocking-scroll-listener').line, 5);
});

test('exit code is 1 on a high finding and 0 when clean', () => {
  assert.equal(run(path.join(HERE, 'fixtures', 'bad')).code, 1);
  assert.equal(run(path.join(HERE, 'fixtures', 'good')).code, 0);
});

test('--list prints every rule and usage errors exit 2', () => {
  assert.equal((run('--list').out.match(/^(HIGH|MEDIUM|LOW)/gm) || []).length, 17);
  assert.equal(run().code, 2);
  assert.equal(run('x', '--fail-on', 'sometimes').code, 2);
});

test('a transition list is checked segment by segment', () => {
  const all = audit('bad').findings.filter((f) => f.rule === 'MA002-transition-all').map((f) => f.line);
  assert.ok(all.includes(22), 'opacity .2s, all .3s should be flagged');
});

test('one guarded hover rule does not excuse an unguarded one', () => {
  const r = JSON.parse(run(path.join(HERE, 'fixtures', 'hover-mixed.css'), '--json').out);
  assert.deepEqual(r.findings.filter((f) => f.rule === 'MA009-unguarded-hover-motion').map((f) => f.line), [2]);
});

test('terminal escape sequences from scanned files are not printed', () => {
  const out = run(path.join(HERE, 'fixtures', 'escape.css')).out;
  assert.ok(!out.includes('\u001b'), 'escape character reached the output');
  assert.match(out, /MA009/);
});

test('--brief prints one line per finding', () => {
  const out = run(path.join(HERE, 'fixtures', 'bad'), '--brief').out.trim().split('\n');
  const findings = out.filter((l) => /^(HIGH|MEDIUM|LOW)/.test(l));
  assert.ok(findings.length > 10);
  assert.ok(findings.every((l) => /:\d+$/.test(l)));
});
