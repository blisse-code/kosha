#!/usr/bin/env node
// Regenerates everything that follows from kosha.json and skills/:
//   catalog.json, the generated parts of README.md, NOTICE, the plugin manifests and the diagrams in docs/.
//   npm run build            write the files
//   npm run check            change nothing; fail and list the files that are out of date
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SKILLS_DIR, KoshaError, readJSON, writeIfChanged, frontmatter, listFiles, hashDir } from '../lib/core.mjs';
import { diagrams } from '../lib/art.mjs';

const CHECK = process.argv.includes('--check');
// npm leaves these out of every package. The catalogue carries their text so the CLI can put them back.
const NPM_DROPS = new Set(['.gitignore', '.npmignore', '.npmrc', 'package-lock.json']);
const problems = [];
const problem = (code, message) => problems.push({ code, message });

function licenceOf(dir, fm) {
  if (fm.license) return fm.license;
  const file = ['LICENSE', 'LICENSE.md', 'LICENSE.txt'].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
  if (!file) return null;
  const text = fs.readFileSync(file, 'utf8');
  if (/Apache License[\s\S]{0,40}Version 2\.0/.test(text)) return 'Apache-2.0';
  if (/^\s*MIT License/m.test(text) || /Permission is hereby granted, free of charge/.test(text)) return 'MIT';
  return 'see LICENSE';
}

function holderOf(dir) {
  const file = ['LICENSE', 'LICENSE.md', 'LICENSE.txt'].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
  const m = file && fs.readFileSync(file, 'utf8').match(/^\s*Copyright \(c\) (.+)$/im);
  return m ? m[1].trim() : null;
}

function catalog() {
  const manifest = readJSON(path.join(ROOT, 'kosha.json'));
  const lock = fs.existsSync(path.join(ROOT, 'kosha.lock.json')) ? readJSON(path.join(ROOT, 'kosha.lock.json')) : { skills: {} };
  const version = readJSON(path.join(ROOT, 'package.json')).version;
  const layerIds = manifest.layers.map((l) => l.id);
  const seen = new Set();
  const skills = [];
  for (const s of manifest.skills) {
    if (seen.has(s.name)) problem('KOSHA_E_DUPLICATE', `${s.name} is listed twice in kosha.json.`);
    seen.add(s.name);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.name)) problem('KOSHA_E_BAD_NAME', `${s.name}: names are lower case words joined by hyphens.`);
    if (!layerIds.includes(s.layer)) problem('KOSHA_E_UNKNOWN_LAYER', `${s.name} names layer "${s.layer}", which kosha.json does not define.`);
    const dir = path.join(SKILLS_DIR, s.name);
    const md = path.join(dir, 'SKILL.md');
    if (!fs.existsSync(md)) {
      problem('KOSHA_E_NO_SKILL_MD', `skills/${s.name}/SKILL.md is missing.${s.source ? ' Run npm run sync -- ' + s.name + '.' : ''}`);
      continue;
    }
    let fm;
    try {
      fm = frontmatter(fs.readFileSync(md, 'utf8'));
    } catch (err) {
      problem(err.code || 'KOSHA_E_FRONTMATTER', `skills/${s.name}/SKILL.md: ${err.message}`);
      continue;
    }
    if (!fm) { problem('KOSHA_E_NO_FRONTMATTER', `skills/${s.name}/SKILL.md has no front matter.`); continue; }
    if (fm.name !== s.name) problem('KOSHA_E_NAME_MISMATCH', `skills/${s.name}/SKILL.md says its name is "${fm.name}". The folder, kosha.json and the front matter must agree.`);
    if (typeof fm.description !== 'string' || fm.description.length < 40) problem('KOSHA_E_NO_DESCRIPTION', `skills/${s.name}/SKILL.md needs a description that says what it does and when to use it.`);
    const licence = licenceOf(dir, fm);
    if (!licence) problem('KOSHA_E_NO_LICENCE', `skills/${s.name} has no licence file and no license in its front matter.`);
    if (s.source && !lock.skills[s.name]) problem('KOSHA_E_NOT_SYNCED', `${s.name} has a source but no pinned commit. Run npm run sync -- ${s.name}.`);
    const files = listFiles(dir);
    for (const f of files) if (fs.lstatSync(f).isSymbolicLink()) problem('KOSHA_E_SYMLINK', `${path.relative(ROOT, f)} is a link; skills must hold real files.`);
    skills.push({
      name: s.name,
      layer: s.layer,
      description: String(fm.description || '').replace(/\s+/g, ' ').trim(),
      version: (fm.metadata && fm.metadata.version) || fm.version || null,
      license: licence,
      holder: holderOf(dir),
      source: s.source ? { repo: s.source.repo, path: s.source.path || '.', ref: s.source.ref || 'main', commit: lock.skills[s.name]?.commit || null } : null,
      files: files.length,
      bytes: files.reduce((n, f) => n + fs.statSync(f).size, 0),
      hash: hashDir(dir),
      dotfiles: Object.fromEntries(files.filter((f) => NPM_DROPS.has(path.basename(f))).map((f) => [path.relative(dir, f).split(path.sep).join('/'), fs.readFileSync(f, 'utf8')])),
    });
  }
  for (const d of fs.existsSync(SKILLS_DIR) ? fs.readdirSync(SKILLS_DIR) : []) {
    if (d.startsWith('.')) continue;
    if (!manifest.skills.some((s) => s.name === d)) problem('KOSHA_E_ORPHAN', `skills/${d} is not listed in kosha.json. Add it there or delete the folder.`);
  }
  const layers = manifest.layers.map((l) => ({ ...l, skills: skills.filter((s) => s.layer === l.id).map((s) => s.name) }));
  for (const l of layers) if (!l.skills.length) problem('KOSHA_E_EMPTY_LAYER', `Layer "${l.id}" has no skills.`);
  return { kosha: version, layers, skills };
}

function replaceBlock(text, id, body, { inline = false } = {}) {
  const re = new RegExp(`(<!-- kosha:${id}:start -->)[\\s\\S]*?(<!-- kosha:${id}:end -->)`);
  if (!re.test(text)) { problem('KOSHA_E_README_MARKER', `README.md is missing the <!-- kosha:${id}:start --> and :end --> markers.`); return text; }
  return text.replace(re, inline ? `$1${body}$2` : `$1\n${body}\n$2`);
}

const short = (s) => (s.match(/^(.+?[.!?])(\s|$)/) || [, s])[1];
const md = (s) => s.replace(/\|/g, '\\|');

function readme(cat) {
  const file = path.join(ROOT, 'README.md');
  let text = fs.readFileSync(file, 'utf8');
  text = replaceBlock(text, 'count', `${cat.skills.length} skills in ${cat.layers.length} layers`, { inline: true });
  const pic = (name, alt, center) => {
    const inner = `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="docs/${name}-dark.svg">\n  <img src="docs/${name}-light.svg" width="100%" alt="${alt.replace(/"/g, '&quot;')}">\n</picture>`;
    return center ? `<p align="center">\n${inner}\n</p>` : inner;
  };
  const layerList = cat.layers.map((l) => `${l.label} holds ${l.skills.join(', ')}`).join('. ');
  text = replaceBlock(text, 'hero', pic('hero', `Kosha, कोश: a treasury, and a sheath that holds. ${cat.skills.length} agent skills in ${cat.layers.length} nested layers drawn as rings that touch at the base: ${cat.layers.map((l) => l.id).join(', ')}.`, true));
  text = replaceBlock(text, 'layers', pic('layers', `${cat.layers.length} nested panels, one per layer, each listing its skills. ${layerList}.`));
  text = replaceBlock(text, 'terminal', pic('terminal', `The output of npx kosha-skills list: ${cat.skills.length} skills grouped under ${cat.layers.map((l) => l.label).join(', ')}, each with the first sentence of its description.`));
  const tables = cat.layers.map((l) => {
    const rows = l.skills.map((n) => cat.skills.find((s) => s.name === n)).map((s) => `| [\`${s.name}\`](skills/${s.name}/SKILL.md) | ${md(short(s.description))} |`);
    return `#### ${l.label} · *${l.sanskrit}*\n\n${l.summary}\n\n| Skill | What it does |\n| --- | --- |\n${rows.join('\n')}`;
  });
  text = replaceBlock(text, 'skills', tables.join('\n\n'));
  const prov = cat.skills.map((s) => `| \`${s.name}\` | ${s.source ? `[${s.source.repo}](https://github.com/${s.source.repo})` : 'kept in kosha'} | ${s.source ? `\`${s.source.commit.slice(0, 7)}\`` : '-'} | ${s.license} |`);
  text = replaceBlock(text, 'provenance', `| Skill | Upstream | Commit | Licence |\n| --- | --- | --- | --- |\n${prov.join('\n')}`);
  return { file, text };
}

function notice(cat) {
  const lines = [
    'Kosha',
    `Copyright (c) 2026 Chiranjeet Banerjee (Blisse Code). The packaging, CLI and scripts are under the MIT licence in LICENSE.`,
    '',
    'Each folder under skills/ keeps its own licence file. The skills and their licences:',
    '',
    ...cat.skills.map((s) => `- skills/${s.name}: ${s.license}${s.holder ? `, copyright (c) ${s.holder}` : ''}${s.source ? `, from https://github.com/${s.source.repo}` : ''}`),
    '',
    'skills/slop-guard carries its own NOTICE with the credits for the sources its rules draw on.',
    '',
    'The diagrams in docs/ embed subsets of Tiro Devanagari Sanskrit (Tiro Typeworks) and JetBrains Mono (JetBrains),',
    'both under the SIL Open Font License 1.1, included in docs/fonts/.',
    '',
  ];
  return lines.join('\n');
}

function plugin(cat) {
  const p = readJSON(path.join(ROOT, 'package.json'));
  const desc = `${cat.skills.length} agent skills for running real design projects with AI, in ${cat.layers.length} layers: ${cat.layers.map((l) => l.id).join(', ')}.`;
  return {
    plugin: { name: 'kosha', displayName: 'Kosha', version: p.version, description: desc, author: { name: 'Chiranjeet Banerjee', url: 'https://github.com/blisse-code' }, homepage: 'https://github.com/blisse-code/kosha', repository: 'https://github.com/blisse-code/kosha', documentationUrl: 'https://github.com/blisse-code/kosha#readme', supportUrl: 'https://github.com/blisse-code/kosha/issues', privacyPolicyUrl: 'https://github.com/blisse-code/kosha/blob/main/PRIVACY.md', license: 'MIT', keywords: p.keywords },
    market: { name: 'kosha', description: desc, owner: { name: 'Blisse Code', url: 'https://github.com/blisse-code' }, plugins: [{ name: 'kosha', source: './', description: desc }] },
  };
}

function main() {
  const cat = catalog();
  if (problems.length) return report();
  const outputs = [];
  outputs.push([path.join(ROOT, 'catalog.json'), JSON.stringify(cat, null, 2) + '\n']);
  const r = readme(cat);
  outputs.push([r.file, r.text]);
  outputs.push([path.join(ROOT, 'NOTICE'), notice(cat)]);
  const pl = plugin(cat);
  outputs.push([path.join(ROOT, '.claude-plugin', 'plugin.json'), JSON.stringify(pl.plugin, null, 2) + '\n']);
  outputs.push([path.join(ROOT, '.claude-plugin', 'marketplace.json'), JSON.stringify(pl.market, null, 2) + '\n']);
  try {
    for (const [name, svg] of diagrams(cat)) outputs.push([path.join(ROOT, 'docs', name), svg]);
  } catch (err) {
    if (err instanceof KoshaError) problem(err.code, `${err.message} ${err.detail || ''}`.trim());
    else throw err;
  }
  if (problems.length) return report();

  if (CHECK) {
    const made = new Set(outputs.map(([f]) => f));
    for (const f of fs.readdirSync(path.join(ROOT, 'docs')).filter((n) => n.endsWith('.svg'))) if (!made.has(path.join(ROOT, 'docs', f))) outputs.push([path.join(ROOT, 'docs', f), null]);
    const stale = outputs.filter(([f, c]) => c === null || !fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== c).map(([f]) => path.relative(ROOT, f));
    if (stale.length) {
      console.error(`error KOSHA_E_STALE: ${stale.length} generated file(s) are out of date:\n${stale.map((s) => '  ' + s).join('\n')}\n  Run npm run build and commit the result.`);
      process.exit(1);
    }
    console.log(`check passed: ${cat.skills.length} skills, ${outputs.length} generated files up to date`);
    return;
  }
  for (const f of fs.readdirSync(path.join(ROOT, 'docs')).filter((n) => n.endsWith('.svg'))) if (!outputs.some(([o]) => o === path.join(ROOT, 'docs', f))) fs.rmSync(path.join(ROOT, 'docs', f));
  const changed = outputs.filter(([f, c]) => writeIfChanged(f, c)).map(([f]) => path.relative(ROOT, f));
  console.log(changed.length ? `wrote ${changed.join(', ')}` : 'nothing to change');
  console.log(`${cat.skills.length} skills in ${cat.layers.length} layers`);
}

function report() {
  for (const p of problems) console.error(`error ${p.code}: ${p.message}`);
  process.exit(1);
}

main();
