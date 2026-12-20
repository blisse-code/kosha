#!/usr/bin/env node
// Builds the directory edition: the Claude plugin directory accepts only Markdown, text, JSON, YAML and
// PNG, JPEG, GIF, WebP or ICO images from organizations that are not Verified. This copies the skills with
// only those files, adds a plugin manifest, icon, licence and README, and checks the result.
//   node scripts/directory-edition.mjs [out-dir]     (default: dist/directory)
// The release workflow publishes the result to the `directory` branch, which the directory tracks.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJSON } from '../lib/core.mjs';

const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist', 'directory'));
const ALLOWED = new Set(['.md', '.txt', '.json', '.yaml', '.yml', '.png', '.jpg', '.jpeg', '.gif', '.webp']);
const BARE = new Set(['LICENSE', 'NOTICE']);
// A 2 MB JSON file was refused as uninspectable; a 0.73 MB one passed. Stay under 1 MB.
const MAX_BYTES = 110_000;
// Files of 10,944 lines were refused too (10,673 passed). Keep well under that.
const MAX_LINES = 5_000;
const BANNED_NAMES = /^(claude\.md|claude\.local\.md|agents\.md|package\.json|package-lock\.json|pnpm-workspace\.yaml|requirements\.txt|yarn\.lock|\.kosha\.json)$/i;
// Example screenshots and fixtures carry text such as install commands that the directory's scanner flags.
const SKIP_DIRS = new Set(['tests', 'node_modules', '.git', '.claude', 'fixtures', 'evals']);
const SKIP_PATHS = new Set(['slop-guard/examples']);
const RISKY = [
  [/curl\s[^\n|]*\|\s*(ba|z)?sh/i, 'download piped to a shell'],
  [/wget\s[^\n|]*\|\s*(ba|z)?sh/i, 'download piped to a shell'],
  [/\bnpx\s+(-y|--yes)\b/, 'npx auto-install'],
  [/\buvx\s/, 'uvx run'],
  [/\$\{?[A-Z_]*(TOKEN|SECRET|API_KEY)\}?/, 'credential variable'],
  [/\.npmrc|\.netrc|\.aws\/credentials/, 'credential file'],
];

const cat = readJSON(path.join(ROOT, 'catalog.json'));
const pkg = readJSON(path.join(ROOT, 'package.json'));
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, '.claude-plugin'), { recursive: true });

const dropped = {};
function copy(src, dest, skill) {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isSymbolicLink()) continue;
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name) || SKIP_PATHS.has(path.relative(path.join(ROOT, 'skills'), s).split(path.sep).join('/'))) { (dropped[skill] ||= []).push(`${path.relative(path.join(ROOT, 'skills', skill), s)}/`); continue; }
      copy(s, d, skill);
      continue;
    }
    const ext = path.extname(e.name).toLowerCase();
    const ok = (ALLOWED.has(ext) || BARE.has(e.name)) && !BANNED_NAMES.test(e.name);
    const text = ok && !/\.(png|jpe?g|gif|webp)$/.test(ext) ? fs.readFileSync(s, 'utf8') : null;
    if (!ok || (text && text.startsWith('#!'))) { (dropped[skill] ||= []).push(path.relative(path.join(ROOT, 'skills', skill), s)); continue; }
    fs.mkdirSync(dest, { recursive: true });
    fs.copyFileSync(s, d);
  }
}

for (const s of cat.skills) copy(path.join(ROOT, 'skills', s.name), path.join(OUT, 'skills', s.name), s.name);

// The directory's validator refused the single atlas file, then the indian-roots family file at every size tried.
// One file per style (272 files) passed the validator, but the policy review then gave up on that many files
// ("Review didn't finish"). So the atlas ships as family parts, data/styles/<family>-<n>.json, each a JSON array
// under STYLE_PART bytes, plus a small index; every page that names the single file is pointed at them. The build
// checks that the parts rebuild the original exactly.
const STYLE_PART = 60_000;
const stylesSrc = path.join(OUT, 'skills', 'design-styles', 'data', 'styles.json');
if (fs.existsSync(stylesSrc)) {
  const styles = readJSON(stylesSrc);
  const dir = path.join(OUT, 'skills', 'design-styles', 'data', 'styles');
  fs.mkdirSync(dir, { recursive: true });
  const families = [...new Set(styles.map((s) => s.family))];
  const line = (s) => ' ' + JSON.stringify(s);
  const fileOf = new Map();
  let parts = 0;
  for (const f of families) {
    const chunks = [[]];
    let size = 0;
    for (const s of styles.filter((x) => x.family === f)) {
      const n = Buffer.byteLength(line(s)) + 2;
      if (size + n > STYLE_PART && chunks.at(-1).length) { chunks.push([]); size = 0; }
      chunks.at(-1).push(s); size += n;
    }
    chunks.forEach((c, i) => {
      const file = `${f}-${i + 1}.json`;
      fs.writeFileSync(path.join(dir, file), '[\n' + c.map(line).join(',\n') + '\n]\n');
      for (const s of c) fileOf.set(s.id, file);
      parts++;
    });
  }
  const index = styles.map((s) => ({ id: s.id, name: s.name, family: s.family, file: fileOf.get(s.id), summary: s.summary }));
  fs.writeFileSync(path.join(dir, 'index.json'), '[\n' + index.map((e) => ' ' + JSON.stringify(e)).join(',\n') + '\n]\n');
  const cache = new Map();
  const rebuilt = index.map((e) => {
    if (!cache.has(e.file)) cache.set(e.file, readJSON(path.join(dir, e.file)));
    return cache.get(e.file).find((s) => s.id === e.id);
  });
  if (JSON.stringify(rebuilt) !== JSON.stringify(styles)) { console.error('error KOSHA_E_DIRECTORY: the style parts do not rebuild data/styles.json exactly'); process.exit(1); }
  fs.rmSync(stylesSrc);
  fs.writeFileSync(path.join(dir, 'README.md'), `# Style data\n\nIn this edition the ${styles.length} styles ship in ${parts} files, \`<family>-<n>.json\`, each a JSON array of styles from one family: ${families.map((f) => `\`${f}\``).join(', ')}. \`index.json\` lists every style with its id, name, family, file and summary, so read it first and open only the files you need. Each style has the shape described in \`references/graph.md\`. In the index's order, the styles are exactly the full edition's single \`data/styles.json\`.\n`);
  (function rewrite(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { rewrite(p); continue; }
      if (!/\.md$/.test(e.name) || p.startsWith(dir)) continue;
      const t = fs.readFileSync(p, 'utf8');
      const n = t.replace(/data\/styles\.json/g, 'data/styles/ (index.json, then the <family>-<n>.json file it names)');
      if (n !== t) fs.writeFileSync(p, n);
    }
  })(path.join(OUT, 'skills'));
}

// The validator also gave up on the 284 KB indian-roots atlas page, so each family page over ATLAS_PART bytes
// ships as parts (<family>-1.md, <family>-2.md, …) split between style entries, and every link is pointed at the
// part that holds its anchor. The build checks that the parts hold every line of the original page.
const ATLAS_PART = 90_000;
const atlasDir = path.join(OUT, 'skills', 'design-styles', 'references', 'atlas');
if (fs.existsSync(atlasDir)) {
  const where = {}; // "family.md#anchor" or "family.md" -> part file
  for (const name of fs.readdirSync(atlasDir).filter((n) => n.endsWith('.md') && n !== 'index.md')) {
    const page = fs.readFileSync(path.join(atlasDir, name), 'utf8');
    if (Buffer.byteLength(page) <= ATLAS_PART) continue;
    const cut = page.indexOf('<a id="');
    const head = page.slice(0, cut);
    const entries = page.slice(cut).split(/(?=<a id=")/);
    const parts = [];
    for (const e of entries) {
      const last = parts[parts.length - 1];
      if (last && Buffer.byteLength(last.join('')) + Buffer.byteLength(e) <= ATLAS_PART) last.push(e); else parts.push([e]);
    }
    const base = name.replace(/\.md$/, '');
    parts.forEach((p, i) => {
      const file = `${base}-${i + 1}.md`;
      const nav = `Part ${i + 1} of ${parts.length}.${i ? ` Previous: [part ${i}](${base}-${i}.md).` : ''}${i < parts.length - 1 ? ` Next: [part ${i + 2}](${base}-${i + 2}.md).` : ''}\n\n`;
      fs.writeFileSync(path.join(atlasDir, file), head + nav + p.join(''));
      for (const e of p) where[`${name}#${e.match(/^<a id="([^"]+)"/)[1]}`] = file;
    });
    where[name] = `${base}-1.md`;
    const joined = parts.flat().join('');
    if (head + joined !== page) { console.error(`error KOSHA_E_DIRECTORY: the parts of ${name} do not hold the whole page`); process.exit(1); }
    fs.rmSync(path.join(atlasDir, name));
  }
  if (Object.keys(where).length) {
    (function relink(d) {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) { relink(p); continue; }
        if (!e.name.endsWith('.md')) continue;
        const t = fs.readFileSync(p, 'utf8');
        const n = t
          .replace(/\]\(([a-z-]+\.md)(#[^)\s]+)?\)/g, (m, f, h) => { const to = h ? where[f + h] : where[f]; return to ? `](${to}${h || ''})` : m; })
          .replace('`references/atlas/<family>.md` | Full entries for one family', '`references/atlas/<family>.md` or `<family>-<n>.md` | Full entries for one family (large families are split into numbered parts)');
        if (n !== t) fs.writeFileSync(p, n);
      }
    })(path.join(OUT, 'skills'));
    const missing = [];
    (function check(d) {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) { check(p); continue; }
        if (!e.name.endsWith('.md')) continue;
        for (const m of fs.readFileSync(p, 'utf8').matchAll(/\]\(([a-z0-9-]+\.md)(?:#[^)\s]+)?\)/g)) if (!fs.existsSync(path.join(path.dirname(p), m[1]))) missing.push(`${path.relative(OUT, p)} -> ${m[1]}`);
      }
    })(path.join(OUT, 'skills', 'design-styles'));
    if (missing.length) { console.error(`error KOSHA_E_DIRECTORY: ${missing.length} broken atlas link(s):\n  ${[...new Set(missing)].slice(0, 10).join('\n  ')}`); process.exit(1); }
  }
}

// The validator then gave up on typefaces.json (0.73 MB), which had passed before: it seems to give up on whichever
// large file it meets, so the type library ships as parts by name range (data/typefaces/a-c.json, …), each under
// PART_BYTES, in the original order. The build checks that the parts rebuild the original exactly.
const PART_BYTES = 90_000;
const typeSrc = path.join(OUT, 'skills', 'type-pairing', 'data', 'typefaces.json');
if (fs.existsSync(typeSrc)) {
  const faces = readJSON(typeSrc);
  const dir = path.join(OUT, 'skills', 'type-pairing', 'data', 'typefaces');
  fs.mkdirSync(dir, { recursive: true });
  const line = (f) => ' ' + JSON.stringify(f);
  const chunks = [];
  for (const f of faces) {
    const last = chunks[chunks.length - 1];
    if (last && last.bytes + Buffer.byteLength(line(f)) + 2 <= PART_BYTES) { last.items.push(f); last.bytes += Buffer.byteLength(line(f)) + 2; } else chunks.push({ items: [f], bytes: Buffer.byteLength(line(f)) + 4 });
  }
  const initial = (f) => ((f.family || f.name || '').trim()[0] || '_').toLowerCase().replace(/[^a-z0-9]/, '_');
  const names = [];
  for (const c of chunks) {
    let n = `${initial(c.items[0])}-${initial(c.items[c.items.length - 1])}`;
    for (let i = 2; names.includes(n); i++) n = `${n.replace(/-\d+$/, '')}-${i}`;
    names.push(n);
    fs.writeFileSync(path.join(dir, `${n}.json`), '[\n' + c.items.map(line).join(',\n') + '\n]\n');
  }
  const rebuilt = names.flatMap((n) => readJSON(path.join(dir, `${n}.json`)));
  if (JSON.stringify(rebuilt) !== JSON.stringify(faces)) { console.error('error KOSHA_E_DIRECTORY: the typeface parts do not rebuild data/typefaces.json exactly'); process.exit(1); }
  fs.rmSync(typeSrc);
  fs.writeFileSync(path.join(dir, 'README.md'), `# Typeface library\n\nIn this edition the ${faces.length} families are split into ${names.length} files by family name, in alphabetical order, so each file stays small enough to inspect: ${names.map((n) => `\`${n}.json\``).join(', ')}. Each file is a list of typeface records in the same shape as the full edition's single \`data/typefaces.json\`; read in this order they are exactly that file.\n`);
  (function rewrite(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { rewrite(p); continue; }
      if (!/\.md$/.test(e.name) || p.startsWith(dir)) continue;
      const t = fs.readFileSync(p, 'utf8');
      const n = t.replace(/data\/typefaces\.json/g, 'data/typefaces/ (one file per name range, see its README.md)');
      if (n !== t) fs.writeFileSync(p, n);
    }
  })(path.join(OUT, 'skills'));
}

// slop-guard's RULES.md (136 KB) becomes a short index plus one page per context, split at its "## " headings.
const rulesMd = path.join(OUT, 'skills', 'slop-guard', 'RULES.md');
if (fs.existsSync(rulesMd) && Buffer.byteLength(fs.readFileSync(rulesMd, 'utf8')) > PART_BYTES) {
  const t = fs.readFileSync(rulesMd, 'utf8');
  const first = t.indexOf('\n## ');
  const head = t.slice(0, first + 1);
  const sections = t.slice(first + 1).split(/(?=^## )/m);
  const links = [];
  for (const s of sections) {
    const ctx = s.match(/^## ([a-z]+)/)[1];
    fs.writeFileSync(path.join(OUT, 'skills', 'slop-guard', `RULES-${ctx}.md`), `${head.split('\n')[0]}\n\n[Back to the index](RULES.md).\n\n${s}`);
    links.push(`- [${s.split('\n')[0].replace(/^## /, '')}](RULES-${ctx}.md)`);
  }
  const back = sections.map((s) => fs.readFileSync(path.join(OUT, 'skills', 'slop-guard', `RULES-${s.match(/^## ([a-z]+)/)[1]}.md`), 'utf8').split('[Back to the index](RULES.md).\n\n')[1]).join('');
  if (head + back !== t) { console.error('error KOSHA_E_DIRECTORY: the RULES.md pages do not hold the whole file'); process.exit(1); }
  fs.writeFileSync(rulesMd, `${head}\nIn this edition the rules are on one page per context:\n\n${links.join('\n')}\n`);
}

// A skill that lost scripts says so, so the agent knows where the tool lives.
for (const [skill, files] of Object.entries(dropped)) {
  const scripts = files.filter((f) => /\.(m?js|cjs|py|sh)$/.test(f));
  if (!scripts.length) continue;
  const note = `# About this edition\n\nThis copy of \`${skill}\` comes from the Claude plugin directory edition of Kosha, which ships instructions and data only. The following helper scripts are in the full edition and are not included here:\n\n${scripts.map((f) => `- \`${f}\``).join('\n')}\n\nThe guidance in SKILL.md and the references works without them. To use the scripts, install the full edition of Kosha from its GitHub repository, https://github.com/blisse-code/kosha, or the npm package kosha-skills, following the instructions in that README.\n`;
  fs.writeFileSync(path.join(OUT, 'skills', skill, 'EDITION.md'), note);
}

const plugin = readJSON(path.join(ROOT, '.claude-plugin', 'plugin.json'));
fs.writeFileSync(path.join(OUT, '.claude-plugin', 'plugin.json'), JSON.stringify(plugin, null, 2) + '\n');
fs.copyFileSync(path.join(ROOT, '.claude-plugin', 'icon.png'), path.join(OUT, '.claude-plugin', 'icon.png'));
fs.copyFileSync(path.join(ROOT, 'LICENSE'), path.join(OUT, 'LICENSE'));
fs.copyFileSync(path.join(ROOT, 'NOTICE'), path.join(OUT, 'NOTICE'));
fs.copyFileSync(path.join(ROOT, 'PRIVACY.md'), path.join(OUT, 'PRIVACY.md'));
const layers = cat.layers.map((l) => `### ${l.label} (${l.sanskrit})\n\n${l.summary}\n\n${l.skills.map((n) => `- \`${n}\``).join('\n')}`).join('\n\n');
fs.writeFileSync(path.join(OUT, 'README.md'), `# Kosha (directory edition)\n\nKosha (कोश) is a set of ${cat.skills.length} agent skills for running real design projects with AI, in ${cat.layers.length} layers. This edition, version ${pkg.version}, is built for the Claude plugin directory and holds the skills' instructions, references and data only.\n\nThe full edition, with the helper scripts some skills use (the motion audit, the style graph tool, the slop-guard checker, the harness scaffold), the CLI and the documentation, is at https://github.com/blisse-code/kosha.\n\n${layers}\n\n## Licence\n\nMIT; each skill keeps its own licence file. See NOTICE.\n`);

// Check the edition the way the directory will.
const problems = [];
(function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { scan(p); continue; }
    const ext = path.extname(e.name).toLowerCase();
    if (!(ALLOWED.has(ext) || BARE.has(e.name))) problems.push(`${path.relative(OUT, p)}: file type not allowed`);
    if (/\.(json|md|txt|ya?ml)$/.test(ext)) { const lines = fs.readFileSync(p, 'utf8').split('\n').length; if (lines > MAX_LINES) problems.push(`${path.relative(OUT, p)}: ${lines} lines, over the ${MAX_LINES} lines kept to`); }
    if (fs.statSync(p).size > MAX_BYTES) problems.push(`${path.relative(OUT, p)}: ${(fs.statSync(p).size / 1e6).toFixed(2)} MB, over the ${MAX_BYTES / 1e6} MB the validator inspects`);
    if (/\.(png|jpe?g|gif|webp)$/.test(ext)) continue;
    const t = fs.readFileSync(p, 'utf8');
    if (t.includes('\0')) problems.push(`${path.relative(OUT, p)}: contains NUL bytes`);
    for (const [re, why] of RISKY) if (re.test(t)) problems.push(`${path.relative(OUT, p)}: ${why} (${t.match(re)[0]})`);
  }
})(OUT);

const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0);
console.log(`directory edition: ${count(OUT)} files in ${path.relative(ROOT, OUT) || OUT}`);
for (const [skill, files] of Object.entries(dropped)) console.log(`  ${skill}: left out ${files.length} (${files.slice(0, 4).join(', ')}${files.length > 4 ? ', …' : ''})`);
if (problems.length) {
  console.error(`error KOSHA_E_DIRECTORY: ${problems.length} problem(s):\n${problems.map((p) => '  ' + p).join('\n')}`);
  process.exit(1);
}
console.log('directory edition passes the local checks');
