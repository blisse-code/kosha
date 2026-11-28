#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SKILLS_DIR, MARKER, KoshaError, loadCatalog, pkg, hashDir, suggest } from '../lib/core.mjs';
import { listLines } from '../lib/format.mjs';

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const dim = paint('2'), bold = paint('1'), green = paint('32'), yellow = paint('33'), red = paint('31');

const helpText = () => `kosha ${pkg().version}: a treasury of agent skills for designers and design leaders

Usage
  kosha list [--layer <id>] [--json]       Show every skill, grouped by layer
  kosha info <skill> [--json]              Show one skill: layer, source, licence, where it would go
  kosha add <skill...>                     Install skills
  kosha add --layer <id> | --all           Install a whole layer, or everything
  kosha update [skill...]                  Bring installed skills up to the catalogue
  kosha remove <skill...> | --all          Remove skills that kosha installed
  kosha status [--json]                    Installed skills and whether they are current

Where skills go (add, update, remove, status, list)
  --agent claude     ~/.claude/skills (default), read by Claude Code
  --agent agents     ~/.agents/skills, read by Codex and other agents that use that folder
  --agent all        both of the above
  --project          the same folders under the current directory instead of your home folder
  --dir <path>       exactly this folder, for any other agent

Safety
  --dry-run          say what would change and change nothing
  --force            replace a folder kosha did not install (kept as a backup), a symbolic
                     link (the link's target is never touched), or a skill you edited

Layers: ${layerIds()}
Docs: https://github.com/blisse-code/kosha`;

function layerIds() {
  try {
    return loadCatalog().layers.map((l) => l.id).join(', ');
  } catch {
    return 'see kosha list';
  }
}

function parse(argv) {
  const opts = { _: [], agent: 'claude', project: false, dir: null, all: false, layer: null, json: false, force: false, dryRun: false };
  const takes = { '--agent': 'agent', '--dir': 'dir', '--layer': 'layer' };
  const flags = { '--project': 'project', '--all': 'all', '--json': 'json', '--force': 'force', '--dry-run': 'dryRun' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const [k, inline] = a.startsWith('--') && a.includes('=') ? [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)] : [a, undefined];
    if (takes[k]) {
      const v = inline ?? argv[++i];
      if (v === undefined || v.startsWith('--')) throw new KoshaError('KOSHA_E_USAGE', `${k} needs a value.`, 'Run `kosha help` for the options.');
      opts[takes[k]] = v;
    } else if (flags[k]) opts[flags[k]] = true;
    else if (a === '-h' || a === '--help') opts._.unshift('help');
    else if (a === '-v' || a === '--version') opts._.unshift('version');
    else if (a.startsWith('-')) throw new KoshaError('KOSHA_E_USAGE', `Unknown option ${a}.`, 'Run `kosha help` for the options.');
    else opts._.push(a);
  }
  if (!['claude', 'agents', 'all'].includes(opts.agent)) throw new KoshaError('KOSHA_E_USAGE', `Unknown agent "${opts.agent}".`, 'Use --agent claude, --agent agents or --agent all, or --dir <path> for any other folder.');
  return opts;
}

function targets(opts) {
  if (opts.dir) return [{ label: 'dir', dir: path.resolve(opts.dir) }];
  const base = opts.project ? process.cwd() : os.homedir();
  const all = { claude: path.join(base, '.claude', 'skills'), agents: path.join(base, '.agents', 'skills') };
  const picked = opts.agent === 'all' ? ['claude', 'agents'] : [opts.agent];
  return picked.map((label) => {
    const dir = all[label];
    const linked = [path.dirname(dir), dir].find((p) => {
      try {
        return fs.lstatSync(p).isSymbolicLink();
      } catch {
        return false;
      }
    });
    return { label, dir, linked };
  });
}

// A target folder that is itself a link would make kosha write into wherever it points.
function guardTarget(t, opts) {
  if (t.linked && !opts.force) throw new KoshaError('KOSHA_E_TARGET_PARENT_LINK', `${tilde(t.linked)} is a link to ${fs.readlinkSync(t.linked)}, so kosha would write there.`, 'Add --force if that is where you want skills to go, or use --dir with the real folder.');
}

const tilde = (p) => (p.startsWith(os.homedir() + path.sep) ? '~' + p.slice(os.homedir().length) : p);

function resolveNames(cat, opts, { allowEmpty = false } = {}) {
  const names = cat.skills.map((s) => s.name);
  if (opts.all) return names;
  if (opts.layer) {
    const layer = cat.layers.find((l) => l.id === opts.layer);
    if (!layer) throw new KoshaError('KOSHA_E_UNKNOWN_LAYER', `There is no layer called "${opts.layer}".`, `Layers: ${cat.layers.map((l) => l.id).join(', ')}.`);
    return layer.skills;
  }
  const asked = opts._.slice(1);
  if (!asked.length && !allowEmpty) throw new KoshaError('KOSHA_E_USAGE', 'Name at least one skill, or use --layer <id> or --all.', 'See the names with `kosha list`.');
  for (const n of asked) {
    if (!names.includes(n)) {
      const near = suggest(n, names);
      throw new KoshaError('KOSHA_E_UNKNOWN_SKILL', `There is no skill called "${n}" in kosha.`, near.length ? `Did you mean ${near.join(', ')}?` : 'See the names with `kosha list`.');
    }
  }
  return [...new Set(asked)];
}

function readMarker(dest) {
  try {
    return JSON.parse(fs.readFileSync(path.join(dest, MARKER), 'utf8'));
  } catch {
    return null;
  }
}

// What is at the destination now: nothing, a link, a plain file, someone else's folder, or a kosha install.
function inspect(dest) {
  let st;
  try {
    st = fs.lstatSync(dest);
  } catch {
    return { kind: 'none' };
  }
  if (st.isSymbolicLink()) return { kind: 'link', target: fs.readlinkSync(dest) };
  if (!st.isDirectory()) return { kind: 'file' };
  const marker = readMarker(dest);
  if (!marker) return { kind: 'foreign' };
  return { kind: 'kosha', marker, edited: hashDir(dest) !== marker.hash };
}

function stamp() {
  return new Date().toISOString().replace(/[-:]/g, '').replace(/\..+/, '');
}

function install(skill, dir, cat, opts) {
  const dest = path.join(dir, skill.name);
  const now = inspect(dest);
  const where = tilde(dest);
  if (now.kind === 'kosha' && now.marker.hash === skill.hash && !now.edited) return { status: 'current', where };
  if (now.kind === 'file') throw new KoshaError('KOSHA_E_TARGET_IS_FILE', `${where} is a file, so kosha cannot put a skill folder there.`, 'Move or delete that file, then run the command again.');
  if (!opts.force) {
    if (now.kind === 'link') throw new KoshaError('KOSHA_E_TARGET_IS_LINK', `${where} is a link to ${now.target}, so kosha left it alone.`, 'Add --force to replace the link with kosha\'s copy. The folder it points to is not touched.');
    if (now.kind === 'foreign') throw new KoshaError('KOSHA_E_NOT_KOSHA', `${where} already exists and kosha did not install it.`, 'Add --force to replace it; the old folder is kept next to it as a backup.');
    if (now.kind === 'kosha' && now.edited) throw new KoshaError('KOSHA_E_LOCAL_CHANGES', `${where} has changes made after kosha installed it.`, 'Add --force to overwrite them, or copy your changes somewhere safe first.');
  }
  const verb = now.kind === 'none' ? 'added' : now.kind === 'kosha' ? 'updated' : 'replaced';
  if (opts.dryRun) return { status: `would be ${verb}`, where };

  fs.mkdirSync(dir, { recursive: true });
  const staged = path.join(dir, `.${skill.name}.kosha-staged-${process.pid}`);
  const parked = path.join(dir, `.${skill.name}.kosha-old-${process.pid}`);
  let backup = null;
  try {
    fs.rmSync(staged, { recursive: true, force: true });
    fs.cpSync(path.join(SKILLS_DIR, skill.name), staged, { recursive: true });
    for (const [rel, text] of Object.entries(skill.dotfiles || {})) {
      const file = path.join(staged, ...rel.split('/'));
      if (!fs.existsSync(file)) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }
    }
    const marker = { name: skill.name, layer: skill.layer, hash: skill.hash, kosha: cat.kosha, source: skill.source ? { repo: skill.source.repo, commit: skill.source.commit } : null, installedAt: new Date().toISOString() };
    fs.writeFileSync(path.join(staged, MARKER), JSON.stringify(marker, null, 2) + '\n');
    if (now.kind === 'none') fs.renameSync(staged, dest);
    else if (now.kind === 'link') {
      fs.unlinkSync(dest);
      try {
        fs.renameSync(staged, dest);
      } catch (err) {
        fs.symlinkSync(now.target, dest, 'dir');
        throw err;
      }
    } else {
      fs.renameSync(dest, parked);
      try {
        fs.renameSync(staged, dest);
      } catch (err) {
        fs.renameSync(parked, dest);
        throw err;
      }
      if (now.kind === 'foreign') {
        backup = path.join(path.dirname(dir), '.kosha-backups', `${skill.name}-${stamp()}`);
        fs.mkdirSync(path.dirname(backup), { recursive: true });
        fs.renameSync(parked, backup);
      } else fs.rmSync(parked, { recursive: true, force: true });
    }
  } catch (err) {
    if (err instanceof KoshaError) throw err;
    throw new KoshaError('KOSHA_E_WRITE', `Could not write ${where}.`, `${err.code ? err.code + ': ' : ''}${err.message}. Whatever was there before is still in place.`);
  } finally {
    fs.rmSync(staged, { recursive: true, force: true });
  }
  return { status: verb, where, backup: backup && tilde(backup) };
}

const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function uninstall(name, dir, opts) {
  if (!NAME.test(name)) throw new KoshaError('KOSHA_E_UNKNOWN_SKILL', `"${name}" is not a skill name.`, 'Skill names are lower case words joined by hyphens. See what is installed with `kosha status`.');
  const dest = path.join(dir, name);
  const now = inspect(dest);
  const where = tilde(dest);
  if (now.kind === 'none') return { status: 'not installed', where };
  if (now.kind !== 'kosha') throw new KoshaError('KOSHA_E_NOT_KOSHA', `${where} was not installed by kosha, so kosha left it alone.`, 'Remove it yourself if you mean to.');
  if (now.edited && !opts.force) throw new KoshaError('KOSHA_E_LOCAL_CHANGES', `${where} has changes made after kosha installed it.`, 'Add --force to remove it anyway.');
  if (opts.dryRun) return { status: 'would be removed', where };
  fs.rmSync(dest, { recursive: true, force: true });
  return { status: 'removed', where };
}

function installed(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((n) => !n.startsWith('.')).sort().map((n) => ({ n, s: inspect(path.join(dir, n)) })).filter((x) => x.s.kind === 'kosha').map((x) => ({ name: x.n, ...x.s }));
}

function stateOf(skill, entry) {
  if (!entry) return 'available';
  if (entry.edited) return 'edited';
  return entry.marker.hash === skill?.hash ? 'current' : 'update available';
}

function runEach(names, tgts, fn, opts) {
  let failed = 0;
  for (const t of tgts) {
    try {
      if (!opts.dryRun) guardTarget(t, opts);
    } catch (err) {
      console.log(`${red('✗')} ${tilde(t.dir)}  ${red(err.code)}\n  ${err.message}\n  ${dim(err.detail)}`);
      failed += names.length;
      continue;
    }
    for (const name of names) {
      try {
        const r = fn(name, t.dir);
        const mark = r.status === 'current' || r.status === 'not installed' ? dim('·') : r.status.startsWith('would') ? yellow('~') : green('✓');
        console.log(`${mark} ${name.padEnd(48)} ${r.status.padEnd(17)} ${dim(r.where)}${r.backup ? `\n  ${yellow('backup')} ${r.backup}` : ''}`);
      } catch (err) {
        if (!(err instanceof KoshaError)) throw err;
        failed++;
        console.log(`${red('✗')} ${name.padEnd(48)} ${red(err.code)}\n  ${err.message}\n  ${dim(err.detail)}`);
      }
    }
  }
  return failed;
}

const commands = {
  help() {
    console.log(helpText());
  },
  version() {
    console.log(pkg().version);
  },
  list(opts, cat) {
    const tgts = targets(opts);
    const have = new Map(tgts.flatMap((t) => installed(t.dir).map((e) => [e.name, e])));
    const layers = opts.layer ? cat.layers.filter((l) => l.id === opts.layer) : cat.layers;
    if (opts.layer && !layers.length) throw new KoshaError('KOSHA_E_UNKNOWN_LAYER', `There is no layer called "${opts.layer}".`, `Layers: ${cat.layers.map((l) => l.id).join(', ')}.`);
    if (opts.json) return console.log(JSON.stringify(layers.map((l) => ({ ...l, skills: l.skills.map((n) => ({ ...cat.skills.find((s) => s.name === n), state: stateOf(cat.skills.find((s) => s.name === n), have.get(n)) })) })), null, 2));
    const width = Math.max(60, Math.min(process.stdout.columns || 100, 120));
    const style = { plain: (t) => t, bold, dim, ok: green, warn: yellow };
    const lines = listLines(cat, layers, (n) => stateOf(cat.skills.find((s) => s.name === n), have.get(n)), width, tgts.map((t) => tilde(t.dir)).join(', '));
    for (const line of lines) console.log(line.map(([k, t]) => style[k](t)).join(''));
  },
  info(opts, cat) {
    const [name] = resolveNames(cat, { ...opts, all: false, layer: null });
    const s = cat.skills.find((x) => x.name === name);
    const l = cat.layers.find((x) => x.id === s.layer);
    const dests = targets(opts).map((t) => ({ where: tilde(path.join(t.dir, name)), state: inspect(path.join(t.dir, name)) }));
    if (opts.json) return console.log(JSON.stringify({ ...s, targets: dests.map((d) => ({ path: d.where, kind: d.state.kind })) }, null, 2));
    console.log(`${bold(s.name)}  ${dim(`${l.label} · ${l.sanskrit}`)}\n`);
    console.log(s.description + '\n');
    console.log(`${dim('version ')} ${s.version || '-'}`);
    console.log(`${dim('licence ')} ${s.license}`);
    console.log(`${dim('source  ')} ${s.source ? `https://github.com/${s.source.repo} @ ${s.source.commit.slice(0, 7)}` : 'kept in kosha'}`);
    console.log(`${dim('files   ')} ${s.files} (${(s.bytes / 1024).toFixed(0)} KB)`);
    for (const d of dests) console.log(`${dim('target  ')} ${d.where} ${dim(`(${{ none: 'empty', link: 'a link, left alone without --force', file: 'a file', foreign: 'a folder kosha did not install', kosha: 'installed by kosha' }[d.state.kind]})`)}`);
  },
  add(opts, cat) {
    const names = resolveNames(cat, opts);
    const failed = runEach(names, targets(opts), (n, dir) => install(cat.skills.find((s) => s.name === n), dir, cat, opts), opts);
    if (!failed && !opts.dryRun) console.log(dim('\nStart a new agent session to load the skills.'));
    return failed;
  },
  update(opts, cat) {
    const tgts = targets(opts);
    const asked = opts._.length > 1 || opts.all || opts.layer ? resolveNames(cat, opts) : null;
    let failed = 0, seen = 0;
    for (const t of tgts) {
      const present = installed(t.dir).map((e) => e.name).filter((n) => !asked || asked.includes(n));
      seen += present.length;
      const gone = present.filter((n) => !cat.skills.some((s) => s.name === n));
      for (const n of gone) console.log(`${yellow('!')} ${n.padEnd(48)} ${'no longer in kosha'.padEnd(17)} ${dim('remove it with: kosha remove ' + n)}`);
      failed += runEach(present.filter((n) => !gone.includes(n)), [t], (n, dir) => install(cat.skills.find((s) => s.name === n), dir, cat, opts), opts);
    }
    if (!seen) console.log(`Nothing kosha installed was found in ${tgts.map((t) => tilde(t.dir)).join(', ')}.`);
    return failed;
  },
  remove(opts, cat) {
    const tgts = targets(opts);
    if (opts.all) return runEach([...new Set(tgts.flatMap((t) => installed(t.dir).map((e) => e.name)))], tgts, (n, dir) => uninstall(n, dir, opts), opts);
    const asked = opts._.slice(1);
    if (!asked.length) throw new KoshaError('KOSHA_E_USAGE', 'Name the skills to remove, or use --all.', 'See what is installed with `kosha status`.');
    return runEach(asked, tgts, (n, dir) => uninstall(n, dir, opts), opts);
  },
  status(opts, cat) {
    const rows = targets(opts).map((t) => ({ target: tilde(t.dir), skills: installed(t.dir).map((e) => ({ name: e.name, state: cat.skills.some((s) => s.name === e.name) ? stateOf(cat.skills.find((s) => s.name === e.name), e) : 'no longer in kosha', installedFrom: e.marker.kosha })) }));
    if (opts.json) return console.log(JSON.stringify(rows, null, 2));
    for (const r of rows) {
      console.log(`${bold(r.target)}  ${dim(`${r.skills.length} of ${cat.skills.length} kosha skills`)}`);
      for (const s of r.skills) console.log(`  ${s.state === 'current' ? green('●') : yellow('↑')} ${s.name.padEnd(50)} ${s.state === 'current' ? dim(s.state) : yellow(s.state)}`);
      if (!r.skills.length) console.log(dim('  none yet: kosha add <skill>'));
    }
  },
};

function main() {
  let opts;
  try {
    opts = parse(process.argv.slice(2));
    const cmd = opts._[0] || 'help';
    if (!commands[cmd]) {
      const near = suggest(cmd, Object.keys(commands));
      throw new KoshaError('KOSHA_E_USAGE', `Unknown command "${cmd}".`, near.length ? `Did you mean ${near.join(', ')}? Run \`kosha help\` for all commands.` : 'Run `kosha help` for all commands.');
    }
    const cat = cmd === 'help' || cmd === 'version' ? null : loadCatalog();
    const failed = commands[cmd](opts, cat);
    process.exitCode = failed ? 1 : 0;
  } catch (err) {
    if (!(err instanceof KoshaError)) err = new KoshaError('KOSHA_E_INTERNAL', 'Kosha stopped on an unexpected error.', `${err.message}\n  Please report it at https://github.com/blisse-code/kosha/issues`);
    if (opts?.json) console.error(JSON.stringify({ error: { code: err.code, message: err.message, detail: err.detail } }));
    else console.error(`${red('error')} ${err.code}: ${err.message}${err.detail ? `\n  ${err.detail}` : ''}`);
    process.exitCode = err.code === 'KOSHA_E_USAGE' ? 2 : 1;
  }
}

main();
