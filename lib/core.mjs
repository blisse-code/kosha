// Shared by the CLI and the maintainer scripts. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SKILLS_DIR = path.join(ROOT, 'skills');
export const MARKER = '.kosha.json';

export class KoshaError extends Error {
  constructor(code, message, detail) {
    super(message);
    this.code = code;
    this.detail = detail;
  }
}

export function readJSON(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    throw new KoshaError('KOSHA_E_BAD_JSON', `Could not read ${path.relative(ROOT, file) || file} as JSON.`, err.message);
  }
}

export function writeIfChanged(file, content) {
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (old === content) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return true;
}

// Reads the YAML front matter keys a skill needs: name, description and an optional version.
// It handles plain, quoted and folded (> or |) values and one level of nesting (metadata.version).
export function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const lines = m[1].split(/\r?\n/);
  const out = {};
  let parent = null;
  const indented = (l) => /^\s+\S/.test(l) && !/^\s+[A-Za-z0-9_-]+:(\s|$)/.test(l);
  const unquote = (v) => {
    if (/^".*"$/.test(v)) {
      try {
        return JSON.parse(v);
      } catch {
        throw new KoshaError('KOSHA_E_FRONTMATTER', `Front matter value ${v.slice(0, 40)} is not a valid double-quoted string.`, 'Fix the escape sequence in SKILL.md.');
      }
    }
    if (/^'.*'$/.test(v)) return v.slice(1, -1).replace(/''/g, "'");
    return v;
  };
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^(\s*)([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, indent, key, raw] = kv;
    let value = raw.trim();
    if (/^[>|]-?$/.test(value)) {
      const block = [];
      while (i + 1 < lines.length && (/^\s+\S/.test(lines[i + 1]) || lines[i + 1].trim() === '')) block.push(lines[++i].trim());
      value = value.startsWith('>') ? block.join(' ').replace(/\s+/g, ' ').trim() : block.join('\n').trim();
    } else {
      const more = [];
      while (i + 1 < lines.length && indented(lines[i + 1]) && (value !== '' || indent.length === 0)) more.push(lines[++i].trim());
      if (more.length) value = [value, ...more].filter(Boolean).join(' ');
      value = unquote(value);
    }
    if (indent.length === 0) {
      if (value === '') { parent = key; out[key] = {}; } else { parent = null; out[key] = value; }
    } else if (parent && typeof out[parent] === 'object') {
      out[parent][key] = value;
    }
  }
  return out;
}

export function listFiles(dir) {
  const files = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
      const p = path.join(d, e.name);
      if (e.name === MARKER || e.name === '.DS_Store') continue;
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) files.push(p);
    }
  })(dir);
  return files;
}

// A content hash over every file's relative path and bytes, so a changed skill gets a new hash.
export function hashDir(dir) {
  const h = crypto.createHash('sha256');
  for (const f of listFiles(dir)) {
    h.update(path.relative(dir, f).split(path.sep).join('/'));
    h.update('\0');
    h.update(fs.readFileSync(f));
    h.update('\0');
  }
  return h.digest('hex').slice(0, 16);
}

export function loadCatalog() {
  const file = path.join(ROOT, 'catalog.json');
  if (!fs.existsSync(file)) throw new KoshaError('KOSHA_E_NO_CATALOG', 'catalog.json is missing from this copy of kosha.', 'Run `npm run build` in the kosha repo, or reinstall the package.');
  return readJSON(file);
}

export function pkg() {
  return readJSON(path.join(ROOT, 'package.json'));
}

// Closest names by edit distance, for "did you mean" hints.
export function suggest(name, names) {
  const d = (a, b) => {
    const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) m[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  };
  return names
    .map((n) => ({ n, s: n.includes(name) || name.includes(n) ? 0 : d(name, n) }))
    .filter((x) => x.s <= Math.max(3, Math.floor(name.length / 3)))
    .sort((a, b) => a.s - b.s)
    .slice(0, 3)
    .map((x) => x.n);
}
