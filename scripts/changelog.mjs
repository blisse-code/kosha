#!/usr/bin/env node
// Run by `npm version`: turns "## Unreleased" into "## <version> (<date>)" and opens a new empty Unreleased section.
//   node scripts/changelog.mjs              date the Unreleased section
//   node scripts/changelog.mjs --notes 1.2.0   print that version's section (used for the GitHub release)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJSON } from '../lib/core.mjs';

const file = path.join(ROOT, 'CHANGELOG.md');
const text = fs.readFileSync(file, 'utf8');
const i = process.argv.indexOf('--notes');

if (i > -1) {
  const v = process.argv[i + 1];
  if (!v || !/^\d+\.\d+\.\d+/.test(v)) { console.error('error KOSHA_E_USAGE: --notes needs a version, such as --notes 1.2.0.'); process.exit(2); }
  const m = text.match(new RegExp(`^## ${v.replace(/\./g, '\\.')} .*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'));
  if (!m) { console.error(`error KOSHA_E_NO_NOTES: CHANGELOG.md has no section for ${v}.`); process.exit(1); }
  process.stdout.write(m[1].trim() + '\n');
} else {
  const v = readJSON(path.join(ROOT, 'package.json')).version;
  const m = text.match(/^## Unreleased\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!m || !m[1].trim()) { console.error('error KOSHA_E_NO_NOTES: CHANGELOG.md has nothing under "## Unreleased".\n  Write what changed there, then run npm version again.'); process.exit(1); }
  const date = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(file, text.replace(/^## Unreleased\n/m, `## Unreleased\n\n## ${v} (${date})\n`));
  console.log(`CHANGELOG.md: dated ${v}`);
}
