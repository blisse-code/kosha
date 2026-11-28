#!/usr/bin/env node
// Copies each upstream skill named in kosha.json into skills/<name>/ and pins the commit in kosha.lock.json.
//   npm run sync                 every upstream skill
//   npm run sync -- slop-guard   only the skills named
// Needs git and network access to GitHub. Local skills (no "source") are left alone.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, SKILLS_DIR, KoshaError, readJSON, writeIfChanged } from '../lib/core.mjs';

const manifest = readJSON(path.join(ROOT, 'kosha.json'));
const lockFile = path.join(ROOT, 'kosha.lock.json');
const lock = fs.existsSync(lockFile) ? readJSON(lockFile) : { skills: {} };
const only = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const unknown = only.filter((n) => !manifest.skills.some((s) => s.name === n));
if (unknown.length) fail(new KoshaError('KOSHA_E_UNKNOWN_SKILL', `Not in kosha.json: ${unknown.join(', ')}.`, 'Add the skill to kosha.json first.'));

const LICENCE_FILES = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'NOTICE', 'NOTICE.md'];
const ALWAYS_SKIP = new Set(['.git', '.github', '.claude-plugin', 'node_modules', '.DS_Store']);
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kosha-sync-'));
const clones = new Map();

function report(err) {
  console.error(`error ${err.code}: ${err.message}${err.detail ? `\n  ${err.detail}` : ''}`);
  process.exitCode = 1;
}

function fail(err) {
  report(err);
  process.exit(1);
}

function clone(repo, ref) {
  const key = `${repo}@${ref}`;
  if (clones.has(key)) return clones.get(key);
  const dir = path.join(workDir, repo.replace('/', '__') + '__' + ref.replace(/[^\w.-]/g, '_'));
  try {
    execFileSync('git', ['clone', '--quiet', '--depth', '1', '--branch', ref, `https://github.com/${repo}.git`, dir], { stdio: ['ignore', 'ignore', 'pipe'] });
  } catch (err) {
    throw new KoshaError('KOSHA_E_CLONE', `Could not clone ${repo} at ${ref}.`, String(err.stderr || err.message).trim());
  }
  const commit = execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const out = { dir, commit };
  clones.set(key, out);
  return out;
}

function copyTree(src, dest, exclude, rel = '') {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (ALWAYS_SKIP.has(e.name) || exclude.includes(r)) continue;
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isSymbolicLink()) throw new KoshaError('KOSHA_E_SYMLINK_IN_SOURCE', `Upstream file ${r} is a symbolic link.`, 'Kosha only copies real files; replace the link upstream.');
    if (e.isDirectory()) { fs.mkdirSync(d, { recursive: true }); copyTree(s, d, exclude, r); }
    else if (e.isFile()) fs.copyFileSync(s, d);
  }
}

try {
  for (const skill of manifest.skills) {
    if (!skill.source || (only.length && !only.includes(skill.name))) continue;
    const { repo, path: sub = '.', ref = 'main', exclude = [] } = skill.source;
    const { dir, commit } = clone(repo, ref);
    const src = path.join(dir, sub);
    if (!fs.existsSync(path.join(src, 'SKILL.md'))) throw new KoshaError('KOSHA_E_NO_SKILL_MD', `${repo}/${sub} has no SKILL.md.`, 'Check the "path" for this skill in kosha.json.');
    const dest = path.join(SKILLS_DIR, skill.name);
    const staging = dest + '.sync-workDir';
    fs.rmSync(staging, { recursive: true, force: true });
    fs.mkdirSync(staging, { recursive: true });
    copyTree(src, staging, exclude);
    // A skill folder taken from inside a repo still carries the repo's licence.
    for (const f of LICENCE_FILES) if (!fs.existsSync(path.join(staging, f)) && fs.existsSync(path.join(dir, f))) fs.copyFileSync(path.join(dir, f), path.join(staging, f));
    if (!LICENCE_FILES.some((f) => fs.existsSync(path.join(staging, f)))) throw new KoshaError('KOSHA_E_NO_LICENCE', `${repo} has no licence file.`, 'Kosha only packages skills that carry a licence.');
    fs.rmSync(dest, { recursive: true, force: true });
    fs.renameSync(staging, dest);
    const before = lock.skills[skill.name]?.commit;
    lock.skills[skill.name] = { repo, path: sub, ref, commit };
    console.log(`${before === commit ? 'same   ' : 'synced '} ${skill.name.padEnd(50)} ${repo}@${commit.slice(0, 7)}`);
  }
  for (const name of Object.keys(lock.skills)) if (!manifest.skills.some((s) => s.name === name && s.source)) delete lock.skills[name];
  const sorted = { skills: Object.fromEntries(Object.entries(lock.skills).sort(([a], [b]) => a.localeCompare(b))) };
  writeIfChanged(lockFile, JSON.stringify(sorted, null, 2) + '\n');
  console.log('Next: npm run build');
} catch (err) {
  report(err instanceof KoshaError ? err : new KoshaError('KOSHA_E_SYNC', 'Sync stopped.', err.message));
} finally {
  fs.rmSync(workDir, { recursive: true, force: true });
}
