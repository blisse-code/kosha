import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { frontmatter, hashDir } from '../lib/core.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = path.join(ROOT, 'bin', 'kosha.mjs');
const LINK = process.platform === 'win32' ? 'junction' : 'dir';
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog.json'), 'utf8'));

function sandbox() {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'kosha-test-'));
  const run = (...args) => {
    const r = spawnSync(process.execPath, [BIN, ...args], { cwd: home, env: { ...process.env, HOME: home, USERPROFILE: home, NO_COLOR: '1' }, encoding: 'utf8' });
    return { code: r.status, out: r.stdout, err: r.stderr };
  };
  run.home = home;
  return { home, run, skills: path.join(home, '.claude', 'skills') };
}

test('help and version need no catalogue lookups to succeed', () => {
  const { run } = sandbox();
  assert.equal(run('--version').out.trim(), JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version);
  const h = run('help');
  assert.equal(h.code, 0);
  assert.match(h.out, /kosha add <skill\.\.\.>/);
});

test('list shows every skill under its layer', () => {
  const { run } = sandbox();
  const r = run('list');
  assert.equal(r.code, 0);
  for (const s of catalog.skills) assert.match(r.out, new RegExp(`\\b${s.name}\\b`));
  for (const l of catalog.layers) assert.match(r.out, new RegExp(`^${l.label} `, 'm'));
});

test('list --json is valid and carries an install state', () => {
  const { run } = sandbox();
  const layers = JSON.parse(run('list', '--json').out);
  assert.equal(layers.flatMap((l) => l.skills).length, catalog.skills.length);
  assert.ok(layers.flatMap((l) => l.skills).every((s) => s.state === 'available'));
});

test('add copies a skill and writes the marker with the catalogue hash', () => {
  const { run, skills } = sandbox();
  const r = run('add', 'slop-guard');
  assert.equal(r.code, 0, r.err);
  const dest = path.join(skills, 'slop-guard');
  assert.ok(fs.existsSync(path.join(dest, 'SKILL.md')));
  const marker = JSON.parse(fs.readFileSync(path.join(dest, '.kosha.json'), 'utf8'));
  const entry = catalog.skills.find((s) => s.name === 'slop-guard');
  assert.equal(marker.hash, entry.hash);
  assert.equal(hashDir(dest), entry.hash);
  assert.ok(!fs.lstatSync(dest).isSymbolicLink());
});

test('adding again reports current and changes nothing', () => {
  const { run, skills } = sandbox();
  run('add', 'bespoke');
  const before = fs.readFileSync(path.join(skills, 'bespoke', '.kosha.json'), 'utf8');
  const r = run('add', 'bespoke');
  assert.equal(r.code, 0);
  assert.match(r.out, /current/);
  assert.equal(fs.readFileSync(path.join(skills, 'bespoke', '.kosha.json'), 'utf8'), before);
});

test('add --layer installs exactly that layer', () => {
  const { run, skills } = sandbox();
  assert.equal(run('add', '--layer', 'think').code, 0);
  const want = catalog.layers.find((l) => l.id === 'think').skills.sort();
  assert.deepEqual(fs.readdirSync(skills).sort(), want);
});

test('add --all --agent all fills both folders', () => {
  const { run, home } = sandbox();
  assert.equal(run('add', '--all', '--agent', 'all').code, 0);
  for (const d of ['.claude', '.agents']) assert.equal(fs.readdirSync(path.join(home, d, 'skills')).length, catalog.skills.length);
});

test('--project and --dir choose the folder', () => {
  const { run, home } = sandbox();
  assert.equal(run('add', 'bespoke', '--project', '--agent', 'agents').code, 0);
  assert.ok(fs.existsSync(path.join(home, '.agents', 'skills', 'bespoke', 'SKILL.md')));
  const custom = path.join(home, 'elsewhere');
  assert.equal(run('add', 'bespoke', '--dir', custom).code, 0);
  assert.ok(fs.existsSync(path.join(custom, 'bespoke', 'SKILL.md')));
});

test('a symbolic link is left alone, and --force never writes through it', () => {
  const { run, home, skills } = sandbox();
  const mine = path.join(home, 'my-working-copy');
  fs.mkdirSync(mine);
  fs.writeFileSync(path.join(mine, 'SKILL.md'), 'mine');
  fs.mkdirSync(skills, { recursive: true });
  fs.symlinkSync(mine, path.join(skills, 'slop-guard'), LINK);
  const r = run('add', 'slop-guard');
  assert.equal(r.code, 1);
  assert.match(r.out, /KOSHA_E_TARGET_IS_LINK/);
  assert.ok(fs.lstatSync(path.join(skills, 'slop-guard')).isSymbolicLink());
  assert.equal(run('add', 'slop-guard', '--force').code, 0);
  assert.ok(!fs.lstatSync(path.join(skills, 'slop-guard')).isSymbolicLink());
  assert.deepEqual(fs.readdirSync(mine), ['SKILL.md']);
  assert.equal(fs.readFileSync(path.join(mine, 'SKILL.md'), 'utf8'), 'mine');
});

test('a folder kosha did not install is kept, and --force backs it up first', () => {
  const { run, skills } = sandbox();
  fs.mkdirSync(path.join(skills, 'bespoke'), { recursive: true });
  fs.writeFileSync(path.join(skills, 'bespoke', 'notes.md'), 'keep me');
  const r = run('add', 'bespoke');
  assert.equal(r.code, 1);
  assert.match(r.out, /KOSHA_E_NOT_KOSHA/);
  assert.equal(run('add', 'bespoke', '--force').code, 0);
  assert.deepEqual(fs.readdirSync(skills), ['bespoke']);
  const backups = path.join(path.dirname(skills), '.kosha-backups');
  const backup = fs.readdirSync(backups).find((n) => n.startsWith('bespoke-'));
  assert.ok(backup);
  assert.equal(fs.readFileSync(path.join(backups, backup, 'notes.md'), 'utf8'), 'keep me');
});

test('local edits are protected from update and remove', () => {
  const { run, skills } = sandbox();
  run('add', 'bespoke');
  fs.appendFileSync(path.join(skills, 'bespoke', 'SKILL.md'), '\nmy note\n');
  assert.match(run('status').out, /edited/);
  const u = run('update', 'bespoke');
  assert.equal(u.code, 1);
  assert.match(u.out, /KOSHA_E_LOCAL_CHANGES/);
  assert.match(fs.readFileSync(path.join(skills, 'bespoke', 'SKILL.md'), 'utf8'), /my note/);
  assert.equal(run('remove', 'bespoke').code, 1);
  assert.equal(run('update', 'bespoke', '--force').code, 0);
  assert.doesNotMatch(fs.readFileSync(path.join(skills, 'bespoke', 'SKILL.md'), 'utf8'), /my note/);
});

test('update reinstalls a skill whose catalogue hash changed', () => {
  const { run, skills } = sandbox();
  run('add', 'bespoke');
  const dest = path.join(skills, 'bespoke');
  const markerFile = path.join(dest, '.kosha.json');
  fs.appendFileSync(path.join(dest, 'SKILL.md'), '\nthe older wording\n');
  const m = JSON.parse(fs.readFileSync(markerFile, 'utf8'));
  m.hash = hashDir(dest);
  fs.writeFileSync(markerFile, JSON.stringify(m));
  assert.match(run('status').out, /update available/);
  const r = run('update');
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /updated/);
  assert.equal(JSON.parse(fs.readFileSync(markerFile, 'utf8')).hash, catalog.skills.find((s) => s.name === 'bespoke').hash);
  assert.doesNotMatch(fs.readFileSync(path.join(dest, 'SKILL.md'), 'utf8'), /older wording/);
});

test('remove deletes only what kosha installed', () => {
  const { run, skills } = sandbox();
  run('add', 'bespoke', 'slop-guard');
  fs.mkdirSync(path.join(skills, 'not-ours'));
  assert.equal(run('remove', '--all').code, 0);
  assert.deepEqual(fs.readdirSync(skills), ['not-ours']);
});

test('dry run changes nothing', () => {
  const { run, skills } = sandbox();
  const r = run('add', '--all', '--dry-run');
  assert.equal(r.code, 0);
  assert.match(r.out, /would be added/);
  assert.ok(!fs.existsSync(skills));
});

test('errors carry a code, a description and a next step', () => {
  const { run } = sandbox();
  const unknown = run('add', 'slopguard');
  assert.equal(unknown.code, 1);
  assert.match(unknown.err, /KOSHA_E_UNKNOWN_SKILL/);
  assert.match(unknown.err, /Did you mean slop-guard/);
  const usage = run('add', '--agent', 'vim');
  assert.equal(usage.code, 2);
  assert.match(usage.err, /KOSHA_E_USAGE/);
  assert.match(run('nope').err, /Unknown command/);
  assert.match(run('add', '--layer', 'nope').err, /KOSHA_E_UNKNOWN_LAYER/);
  const json = run('info', 'nope', '--json');
  const line = json.err.split('\n').find((l) => l.startsWith('{"error"'));
  assert.ok(line, `no JSON error line in stderr:\n${json.err}`);
  assert.equal(JSON.parse(line).error.code, 'KOSHA_E_UNKNOWN_SKILL');
});

test('info prints the source commit and licence', () => {
  const { run } = sandbox();
  const r = run('info', 'harness-atelier');
  assert.equal(r.code, 0);
  assert.match(r.out, /github\.com\/blisse-code\/harness-atelier @ [0-9a-f]{7}/);
  assert.match(r.out, /licence\s+MIT/);
});

test('front matter parser reads plain, quoted, folded and nested values', () => {
  assert.deepEqual(frontmatter('---\nname: a\ndescription: "b: c"\n---\n'), { name: 'a', description: 'b: c' });
  assert.equal(frontmatter('---\nname: a\ndescription: >\n  one\n  two\n---\n').description, 'one two');
  assert.equal(frontmatter('---\nname: a\nmetadata:\n  version: 2.4.0\n---\n').metadata.version, '2.4.0');
  assert.equal(frontmatter('no front matter'), null);
});

test('every catalogue entry matches its folder on disk', () => {
  for (const s of catalog.skills) {
    const dir = path.join(ROOT, 'skills', s.name);
    assert.equal(hashDir(dir), s.hash, `${s.name} changed after the last build`);
    assert.equal(frontmatter(fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8')).name, s.name);
  }
});

test('the npm package holds every skill file, or the catalogue carries it', () => {
  const r = spawnSync('npm', ['pack', '--dry-run', '--json'], { cwd: ROOT, encoding: 'utf8', shell: process.platform === 'win32' });
  assert.equal(r.status, 0, r.stderr);
  const packed = new Set(JSON.parse(r.stdout)[0].files.map((f) => f.path));
  for (const s of catalog.skills) {
    const dir = path.join(ROOT, 'skills', s.name);
    const missing = [];
    (function walk(d) {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) walk(p);
        else if (e.name !== '.DS_Store' && !packed.has(path.relative(ROOT, p).split(path.sep).join('/')) && !(path.relative(dir, p).split(path.sep).join('/') in s.dotfiles)) missing.push(p);
      }
    })(dir);
    assert.deepEqual(missing, [], `${s.name}: files npm would drop`);
  }
});

test('an install from the packed tarball matches the catalogue hash', () => {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'kosha-pack-'));
  const pack = spawnSync('npm', ['pack', '--pack-destination', work, '--silent'], { cwd: ROOT, encoding: 'utf8', shell: process.platform === 'win32' });
  assert.equal(pack.status, 0, pack.stderr);
  const tgz = path.join(work, pack.stdout.trim().split('\n').pop());
  const x = spawnSync('tar', ['-xzf', tgz, '-C', work]);
  assert.equal(x.status, 0);
  const home = path.join(work, 'home');
  fs.mkdirSync(home);
  const r = spawnSync(process.execPath, [path.join(work, 'package', 'bin', 'kosha.mjs'), 'add', '--all'], { env: { ...process.env, HOME: home, USERPROFILE: home, NO_COLOR: '1' }, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  for (const s of catalog.skills) assert.equal(hashDir(path.join(home, '.claude', 'skills', s.name)), s.hash, s.name);
  assert.ok(fs.existsSync(path.join(home, '.claude', 'skills', 'harness-atelier', 'assets', 'harness-template', '.gitignore')));
});

test('hashes do not depend on the locale', () => {
  const { run } = sandbox();
  run('add', '--all');
  const r = spawnSync(process.execPath, [BIN, 'status'], { cwd: os.tmpdir(), env: { ...process.env, HOME: run.home, LC_ALL: 'cs_CZ.UTF-8', LANG: 'cs_CZ.UTF-8', NO_COLOR: '1' }, encoding: 'utf8' });
  assert.doesNotMatch(r.stdout, /edited|update available/);
});

test('a skills folder that is a link is refused without --force', () => {
  const { run, home } = sandbox();
  const real = path.join(home, 'real-skills');
  fs.mkdirSync(real);
  fs.mkdirSync(path.join(home, '.claude'));
  fs.symlinkSync(real, path.join(home, '.claude', 'skills'), LINK);
  const r = run('add', 'bespoke');
  assert.equal(r.code, 1);
  assert.match(r.out, /KOSHA_E_TARGET_PARENT_LINK/);
  assert.deepEqual(fs.readdirSync(real), []);
  assert.equal(run('add', 'bespoke', '--force').code, 0);
  assert.ok(fs.existsSync(path.join(real, 'bespoke', 'SKILL.md')));
});

test('remove refuses anything that is not a skill name', () => {
  const { run, home } = sandbox();
  fs.mkdirSync(path.join(home, '.claude', 'skills'), { recursive: true });
  fs.mkdirSync(path.join(home, '.claude', 'x'));
  const r = run('remove', '../x');
  assert.equal(r.code, 1);
  assert.match(r.out, /not a skill name/);
  assert.ok(fs.existsSync(path.join(home, '.claude', 'x')));
});

test('a description continued on the next lines is read in full', () => {
  assert.equal(frontmatter('---\nname: a\ndescription:\n  first line\n  second line\n---\n').description, 'first line second line');
  assert.equal(frontmatter('---\nname: a\ndescription: starts here\n  and goes on\n---\n').description, 'starts here and goes on');
});

test('every skill CLI runs when reached through a symlinked folder', () => {
  const linkRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'kosha-link-'));
  const link = path.join(linkRoot, 'skills');
  fs.symlinkSync(path.join(ROOT, 'skills'), link);
  for (const [script, args, expect] of [
    ['color-palette/scripts/palette.mjs', ['check', '#000000', '#FFFFFF'], /21:1/],
    ['design-system/scripts/ds.mjs', ['contexts'], /fintech/],
    ['type-pairing/scripts/type-pair.mjs', ['scale', '--base', '16'], /16/],
    ['design-styles/scripts/brand-weave.mjs', ['help'], /brand-weave/],
    ['design-styles/scripts/brand-read.mjs', ['--help'], /brand-read/],
  ]) {
    const out = spawnSync(process.execPath, [path.join(link, script), ...args], { encoding: 'utf8' }).stdout;
    assert.match(out, expect, `${script} printed nothing through a symlink`);
  }
});
