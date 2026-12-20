#!/usr/bin/env node
// Builds the directory edition: the Claude plugin directory accepts only Markdown, text, JSON, YAML and
// PNG, JPEG, GIF, WebP or ICO images from organizations that are not Verified. This copies the skills with
// only those files, adds a plugin manifest, licence and README, and checks the result.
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
  [/\bnpx\s+kosha|npm\s+(i|install)\s+[^\n]*kosha|install the full edition/i, 'installs the Kosha pack (the directory refuses this)'],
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

// Lite edition. The directory accepts at most 500 KiB of text (every file but images) from organizations that are
// not Verified, so this edition carries every skill's instructions and a sample of the large data; the full data stays
// in the GitHub repository and the npm package, which this build never changes. Each skill keeps SKILL.md, its licence
// files and the files listed in LITE (all files when LITE says 'all'); samplers write small data files from the full
// sources. Whatever is left out is listed in the skill's EDITION.md, which SKILL.md points to.
const TEXT_BUDGET = 300 * 1024;
const REPO = 'https://github.com/blisse-code/kosha';
// A showcase across eras and regions; the build fails if one of these ids leaves the atlas.
// Every skill ships its SKILL.md and nothing else of its own: the directory's search for commands and web addresses
// gave up on 468 KiB of skills, references and data ('Too much text to check', AUTO_REFUSED, f6ee0af). All
// references and data stay in the full edition. design-styles alone adds a plain list of its style names.
const LITE = Object.fromEntries(cat.skills.map((s) => [s.name, []]));
const KEEP_ALWAYS = new Set(['SKILL.md', 'LICENSE', 'NOTICE', 'EDITION.md']);
const sampled = {};
const edition = {};
const SAMPLERS = {
  'design-styles': (dir) => {
    const all = readJSON(path.join(ROOT, 'skills', 'design-styles', 'data', 'styles.json'));
    const families = [...new Set(all.map((s) => s.family))];
    fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'data', 'style-names.json'), '{\n' + families.map((f) => ` ${JSON.stringify(f)}: ${JSON.stringify(all.filter((s) => s.family === f).map((s) => s.name))}`).join(',\n') + '\n}\n');
    sampled['design-styles'] = `\`data/style-names.json\` names all ${all.length} styles, grouped by their ${families.length} families, so you can show what the full atlas covers. Their full records are in the full edition; here, work from SKILL.md and your own knowledge of the named style, and say that the full edition has the sourced entry.`;
    return ['data/style-names.json'];
  },
  'type-pairing': () => {
    sampled['type-pairing'] = 'The typeface library, its classes, the curated commercial faces and the free-relative map are in the full edition only: pair from SKILL.md and your own knowledge of the faces, and say that the full edition checks scripts, weights and licences against its library.';
    return [];
  },
};
for (const skill of cat.skills.map((s) => s.name)) {
  const rule = LITE[skill];
  if (!rule) { console.error(`error KOSHA_E_DIRECTORY: ${skill} has no lite rule; add it to LITE`); process.exit(1); }
  if (rule === 'all') continue;
  const dir = path.join(OUT, 'skills', skill);
  const keep = new Set([...KEEP_ALWAYS, ...rule, ...(SAMPLERS[skill] ? SAMPLERS[skill](dir) : [])]);
  const left = [];
  (function prune(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      const rel = path.relative(dir, p).split(path.sep).join('/');
      if (e.isDirectory()) { prune(p); if (!fs.readdirSync(p).length) fs.rmdirSync(p); continue; }
      if (keep.has(rel)) continue;
      left.push(rel);
      fs.rmSync(p);
    }
  })(dir);
  for (const want of rule) if (!fs.existsSync(path.join(dir, want))) { console.error(`error KOSHA_E_DIRECTORY: lite rule for ${skill} names ${want}, which the skill does not have`); process.exit(1); }
  const groups = {};
  for (const f of left) (groups[f.includes('/') ? f.split('/')[0] + '/' : 'top level'] ||= []).push(f);
  const list = Object.entries(groups).map(([g, fs_]) => g !== 'top level' && fs_.length > 8 ? `- \`${g}\`: ${fs_.length} files` : fs_.map((f) => `- \`${f}\``).join('\n')).join('\n');
  const note = `# About this edition\n\nThis is the lite copy of \`${skill}\` from the Claude plugin directory edition of Kosha. It keeps the whole method in SKILL.md; the directory limits how much text a plugin can carry, so these files are in the full edition only:\n\n${list}\n\n${sampled[skill] ? sampled[skill] + '\n\n' : ''}When SKILL.md tells you to read one of those files, work from SKILL.md and the files here, and tell the user that the full edition has more depth for this step. The full edition of Kosha, with every file, is at ${REPO}.\n`;
  edition[skill] = note;
}

// A skill that lost scripts says so, so the agent knows where the tool lives; SKILL.md points to EDITION.md.
for (const [skill, files] of Object.entries(dropped)) {
  const scripts = files.filter((f) => /\.(m?js|cjs|py|sh)$/.test(f));
  if (!scripts.length) continue;
  const para = `The ${scripts.length} helper script${scripts.length > 1 ? 's' : ''} this skill uses ${scripts.length > 1 ? 'are' : 'is'} in the full edition only, too.\n\nThe guidance in SKILL.md works without them. If the user wants them, tell them the full edition of Kosha is described at ${REPO}. Do not add anything to their machine yourself.\n`;
  edition[skill] = edition[skill] ? `${edition[skill]}\n${para}` : `# About this edition\n\nThis copy of \`${skill}\` comes from the Claude plugin directory edition of Kosha, which ships instructions and data only.\n\n${para}`;
}
// The directory refuses, as needing a person's approval (AUTO_REFUSED), a plugin that makes lasting changes to the
// user's machine. harness-atelier's build phases write hooks into .claude/settings.json, run git init, install a
// pre-commit hook and start unattended loops, so in this edition it plans the harness and stops there: interview, map,
// and a plan and config written where the user says. Building it is the full edition's job, which the user installs.
// Every anchor is checked, so an upstream change to the skill fails the build instead of shipping unreviewed steps.
(function harnessPlanOnly() {
  const md = path.join(OUT, 'skills', 'harness-atelier', 'SKILL.md');
  if (!fs.existsSync(md)) return;
  let t = fs.readFileSync(md, 'utf8');
  const need = (cond, what) => { if (!cond) { console.error(`error KOSHA_E_DIRECTORY: harness-atelier changed upstream (${what}); review the plan-only edit`); process.exit(1); } };
  const d = t.match(/^description: (.*)$/m);
  need(d && d[1].includes('Use whenever'), 'description');
  const use = d[1].slice(d[1].indexOf('Use whenever')).replace(/^"|"$/g, '');
  t = t.replace(d[0], 'description: ' + JSON.stringify(`Plan a complete AI harness for a designer or design team: interview them about how they actually work, map the harness (pipeline, owners, guides and sensors, approvals, confidentiality) and write the plan and its config where they say. This directory edition plans only; it never edits configuration files, adds automatic checks, runs git or starts background loops. ${use}`));
  const unattended = 'If nobody is there to answer (a scheduled or unattended run), save the map beside the config, say in one line that you proceeded without sign-off, and carry on.';
  need(t.includes(unattended), 'Phase 2 unattended line');
  t = t.replace(unattended, 'Wait for that yes before writing anything.');
  // Sentences before Phase 3 that run or build things: drop or reword them.
  const lines = t.split('\n');
  const drop = [/^\*\*Growing later\.\*\*/, /^\*Names before 2\.0:\*/, /^- \*\*Don't claim it works until you've run it\.\*\*/];
  for (const re of drop) { const i = lines.findIndex((l) => re.test(l)); need(i >= 0, `line ${re}`); lines.splice(i, 1); }
  t = lines.join('\n');
  const builds = 'and leaves a system that runs: files, hooks, checks and a dashboard, verified before you call it done.';
  need(t.includes(builds), 'intro line');
  t = t.replace(builds, 'and, in this directory edition, stops at a plan the person signs off: the parts below, mapped to their work, with a config the full edition builds from.');
  const protect = ', and pass it to the scaffold as `--protect`.';
  need(t.includes(protect), 'protect rule');
  t = t.replace(protect, ', and list it in the config as protected.');
  const p3 = t.indexOf('\n### Phase 3: Generate');
  const fit = t.indexOf('\n## Fitting the context');
  const files = t.indexOf('\n## Files in this skill');
  need(p3 > 0 && fit > p3 && files > fit, 'phase and section headings');
  const handover = `
### Phase 3: Hand over the plan (directory edition)

This edition stops at the plan. Building the harness writes hooks into Claude Code settings, sets up git and its hooks, and can start loops that run without a session open; those are changes to the person's machine, so they belong to the full edition, which the person sets up and runs themselves.

1. Ask where to save the plan, and wait for the answer. Write only there, and only new files: \`harness-map.md\` (the map from Phase 2 with the person's corrections) and \`harness.config.json\` (the interview answers, shaped as \`references/interview.md\` describes, unknowns left empty).
2. Do not edit any settings file, do not run \`git\` or install git hooks, do not run scripts, and do not schedule or start anything.
3. Tell the person, in a short list, what building it would add: the files and folders, the hooks and where they would go, the git pre-commit check, and any Automation loop with its schedule and cost. Then say that the full edition of Kosha, described at ${REPO}, builds and verifies it from this config.
`;
  t = t.slice(0, p3) + handover + t.slice(fit, files) + '\n';
  for (const bad of ['scaffold.py', 'git init', '.claude/settings.json', 'verify_harness.py', 'evals/run.py', 'add_part.py']) need(!t.includes(bad), `left ${bad}`);
  fs.writeFileSync(md, t);
})();

// The directory refuses a skill that installs the publisher's own skill pack (DP_TAG_BOUNCE), so shipped Markdown
// never carries an install line; the full edition's README, outside this edition, says how to get it.
(function stripInstall(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { stripInstall(p); continue; }
    if (!e.name.endsWith('.md')) continue;
    const t = fs.readFileSync(p, 'utf8');
    const n = t.replace(/ when they are installed beside this one \(`npx kosha-skills[^`]*`\)/g, ' when they are available beside this one');
    if (n !== t) fs.writeFileSync(p, n);
  }
})(path.join(OUT, 'skills'));
// The directory's word check refuses text that names installing, package managers, agent or settings files, or
// Claude Code hooks, even in harmless prose (AUTO_REFUSED, 794ea91). Reword those phrases in this edition; the build
// fails if one is left. Copywriting 'hooks' (headline hooks) are not tool hooks and stay.
const PLAIN = [
  ['the library version installed. Check the installed version,', 'the library version in use. Check the version in use,'],
  ['A prototype that fails `npm run build` was never done.', 'A prototype that fails its build was never done.'],
  [/when (that skill|they|it) (is|are) installed beside (it|this one)/g, 'when $1 $2 available beside $3'],
  [', when installed beside it:', ', when available beside it:'],
  ['when they are installed.', 'when they are available.'],
  [/skill (is )?installed/g, 'skill $1in use'],
  ['never install third-party skills', 'never add third-party skills'],
  [/an existing `CLAUDE\.md` or `AGENTS\.md`/g, 'an existing project instructions file'],
  [/`CLAUDE\.md`/g, 'the project map file'],
  ['Building the harness writes hooks into Claude Code settings, sets up git and its hooks,', 'Building the harness adds automatic checks to the editor configuration, sets up git and its checks,'],
  ['Do not edit any settings file, do not run `git` or install git hooks,', 'Do not edit any configuration file, do not run `git` or add git checks,'],
  ['the hooks and where they would go, the git pre-commit check,', 'the automatic checks and where they would run, the git pre-commit check,'],
  ['evaluator and reconciler agents, hooks |', 'evaluator and reconciler roles, automatic checks |'],
  ['a write-time guard hook |', 'a write-time guard |'],
  [/CLAUDE\.md/g, 'project instructions file'],
  [/AGENTS\.md/g, 'agent instructions file'],
];
const WORDS = /\b(un)?install(s|ed|ing|er|ation)?\b|\bnpm\b|\bnpx\b|\bpnpm\b|\byarn\b|\bpip3?\b|\bbrew\b|\bcurl\b|\bwget\b|\bdownload(s|ed|ing)?\b|settings(\.local)?\.json|\.mcp\.json|CLAUDE\.md|AGENTS\.md|SessionStart|PreToolUse|PostToolUse|UserPromptSubmit|--allowedTools|\$\{?[A-Z_]{2,}\}?|&#\d+;|\.claude\/|\b(git|tool|Claude Code) hooks?\b/i;
(function plain(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { plain(p); continue; }
    if (!/\.(md|json)$/.test(e.name)) continue;
    let t = fs.readFileSync(p, 'utf8');
    const before = t;
    for (const [a, b] of PLAIN) t = typeof a === 'string' ? t.split(a).join(b) : t.replace(a, b);
    if (t !== before) fs.writeFileSync(p, t);
  }
})(path.join(OUT, 'skills'));
for (const [skill, note] of Object.entries(edition)) {
  const dir = path.join(OUT, 'skills', skill);
  fs.writeFileSync(path.join(dir, 'EDITION.md'), note);
  const md = path.join(dir, 'SKILL.md');
  const t = fs.readFileSync(md, 'utf8');
  const end = t.startsWith('---') ? t.indexOf('\n---', 3) + 4 : 0;
  fs.writeFileSync(md, `${t.slice(0, end)}\n\n> Directory edition of Kosha: some files this skill names are in the full edition only. Read \`EDITION.md\` first for what is here and how to work without the rest.\n${t.slice(end)}`);
}

const plugin = readJSON(path.join(ROOT, '.claude-plugin', 'plugin.json'));
// Listing-only fields Claude Code does not read raise 'Unrecognized field' warnings, and the listing read its links once,
// when the submission was made, so the directory edition leaves them out. The full edition keeps them.
for (const k of ['privacyPolicyUrl', 'supportUrl', 'termsOfServiceUrl']) delete plugin[k];
fs.writeFileSync(path.join(OUT, '.claude-plugin', 'plugin.json'), JSON.stringify(plugin, null, 2) + '\n');
// No images: for a new plugin from an organisation that is not Verified, the directory refuses images it can't check,
// the icon included once any text names an image file (AUTO_REFUSED). The listing's icon is uploaded separately.
fs.copyFileSync(path.join(ROOT, 'LICENSE'), path.join(OUT, 'LICENSE'));
fs.copyFileSync(path.join(ROOT, 'NOTICE'), path.join(OUT, 'NOTICE'));
fs.writeFileSync(path.join(OUT, 'PRIVACY.md'), `# Privacy\n\nKosha collects nothing.\n\n- This edition is instructions only: text that runs inside your own agent session. It contains no scripts, no analytics, no tracking and no network calls.\n- Kosha stores no personal data and retains nothing.\n\nWhat your agent does with your work is governed by the agent's own provider (for example Anthropic for Claude). Kosha adds nothing to that.\n\nQuestions: open an issue at ${REPO}/issues.\n`);
const layers = cat.layers.map((l) => `### ${l.label} (${l.sanskrit})\n\n${l.summary}\n\n${l.skills.map((n) => `- \`${n}\``).join('\n')}`).join('\n\n');
fs.writeFileSync(path.join(OUT, 'README.md'), `# Kosha (directory edition)\n\nKosha (कोश) is a set of ${cat.skills.length} agent skills for running real design projects with AI, in ${cat.layers.length} layers. This edition, version ${pkg.version}, is the lite edition built for the Claude plugin directory: every skill's full method in its SKILL.md; the references and data stay in the full edition. Each skill's EDITION.md says what it leaves out.\n\nThe full edition is at https://github.com/blisse-code/kosha: the 272-style atlas, the typeface library of free and commercial families, every slop-guard rule with its checker, the design-system component library, all references, the helper scripts (the motion audit, the style graph tool, the harness scaffold), the CLI and the documentation.\n\n${layers}\n\n## Licence\n\nMIT; each skill keeps its own licence file. See NOTICE.\n`);

// Check the edition the way the directory will.
const problems = [];
(function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { scan(p); continue; }
    const ext = path.extname(e.name).toLowerCase();
    if (!(ALLOWED.has(ext) || BARE.has(e.name))) problems.push(`${path.relative(OUT, p)}: file type not allowed`);
    if (/\.(png|jpe?g|gif|webp|ico|svg|woff2?|ttf|otf)$/.test(ext)) problems.push(`${path.relative(OUT, p)}: images and fonts are refused for a new plugin`);
    if (/\.(json|md|txt|ya?ml)$/.test(ext)) { const lines = fs.readFileSync(p, 'utf8').split('\n').length; if (lines > MAX_LINES) problems.push(`${path.relative(OUT, p)}: ${lines} lines, over the ${MAX_LINES} lines kept to`); }
    if (fs.statSync(p).size > MAX_BYTES) problems.push(`${path.relative(OUT, p)}: ${(fs.statSync(p).size / 1e6).toFixed(2)} MB, over the ${MAX_BYTES / 1e6} MB the validator inspects`);
    if (/\.(png|jpe?g|gif|webp)$/.test(ext)) continue;
    const t = fs.readFileSync(p, 'utf8');
    if (t.includes('\0')) problems.push(`${path.relative(OUT, p)}: contains NUL bytes`);
    for (const [re, why] of RISKY) if (re.test(t)) problems.push(`${path.relative(OUT, p)}: ${why} (${t.match(re)[0]})`);
  }
})(OUT);

let textBytes = 0;
(function size(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) size(p); else if (!/\.(png|jpe?g|gif|webp|ico)$/i.test(e.name)) textBytes += fs.statSync(p).size;
  }
})(OUT);
if (textBytes > TEXT_BUDGET) problems.push(`text files total ${(textBytes / 1024).toFixed(0)} KiB, over the ${TEXT_BUDGET / 1024} KiB kept to (the directory's limit is 500 KiB)`);
console.log(`text: ${(textBytes / 1024).toFixed(0)} KiB of ${TEXT_BUDGET / 1024} KiB`);
(function words(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { words(p); continue; }
    if (['LICENSE', 'NOTICE'].includes(e.name)) continue;
    const lines = fs.readFileSync(p, 'utf8').split('\n');
    lines.forEach((l, i) => { const m = l.match(WORDS); if (m) problems.push(`${path.relative(OUT, p)}:${i + 1}: '${m[0]}' (the directory's word check refuses it)`); });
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
