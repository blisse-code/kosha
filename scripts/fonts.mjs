#!/usr/bin/env node
// Downloads the font subsets the diagrams embed, once, into docs/fonts/ (needs the network).
// After that `npm run build` works offline and gives the same bytes every time.
// Run it again only when a diagram needs a character that docs/fonts/charset.txt lacks; the build says so.
//   npm run fonts
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, readJSON } from '../lib/core.mjs';
import { FACES } from '../lib/art.mjs';

const OUT = path.join(ROOT, 'docs', 'fonts');

// The same subset as TrueType (Google serves that to a plain client), read for its cmap: which characters the face really has.
async function coverage(f, chars) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${f.query}&text=${encodeURIComponent(chars)}`, { headers: { 'User-Agent': 'curl/8' } })).text();
  const url = (css.match(/url\(([^)]+)\)/) || [])[1];
  if (!url) throw new Error(`No TrueType file offered for ${f.family}`);
  const b = Buffer.from(await (await fetch(url)).arrayBuffer());
  const n = b.readUInt16BE(4);
  let cmap = -1;
  for (let i = 0; i < n; i++) if (b.toString('latin1', 12 + i * 16, 16 + i * 16) === 'cmap') cmap = b.readUInt32BE(12 + i * 16 + 8);
  if (cmap < 0) throw new Error(`${f.family} has no cmap table`);
  const codes = new Set();
  const subs = b.readUInt16BE(cmap + 2);
  for (let i = 0; i < subs; i++) {
    const off = cmap + b.readUInt32BE(cmap + 4 + i * 8 + 4);
    const fmt = b.readUInt16BE(off);
    if (fmt === 4) {
      const segs = b.readUInt16BE(off + 6) / 2;
      const ends = off + 14, starts = ends + segs * 2 + 2;
      for (let s = 0; s < segs; s++) for (let c = b.readUInt16BE(starts + s * 2); c <= b.readUInt16BE(ends + s * 2) && c !== 0xffff; c++) codes.add(c);
    } else if (fmt === 12) {
      const groups = b.readUInt32BE(off + 12);
      for (let g = 0; g < groups; g++) for (let c = b.readUInt32BE(off + 16 + g * 12); c <= b.readUInt32BE(off + 20 + g * 12); c++) codes.add(c);
    }
  }
  return [...chars].filter((ch) => codes.has(ch.codePointAt(0))).join('');
}

function charset() {
  const manifest = readJSON(path.join(ROOT, 'kosha.json'));
  let s = '';
  for (let c = 0x20; c <= 0x7e; c++) s += String.fromCharCode(c);
  s += '‘’“”–—…·→←↑↓×•✓§├└│─●';
  s += 'āīūṛṝḷṃḥṅñṭḍṇśṣĀĪŪṚṄÑṬḌṆŚṢ';
  s += 'कोश' + manifest.layers.map((l) => l.devanagari).join('');
  return [...new Set(s)].join('');
}

async function main() {
  const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
  const chars = charset();
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of FACES) {
    const res = await fetch(`https://fonts.googleapis.com/css2?family=${f.query}&text=${encodeURIComponent(chars)}`, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`Google Fonts answered ${res.status} for ${f.family}`);
    const css = await res.text();
    const urls = [...css.matchAll(/url\(([^)]+)\)\s*format\('woff2'\)/g)].map((m) => m[1]);
    if (urls.length !== 1) throw new Error(`Expected one woff2 file for ${f.family} ${f.style} ${f.weight}, got ${urls.length}`);
    const buf = Buffer.from(await (await fetch(urls[0], { headers: { 'User-Agent': UA } })).arrayBuffer());
    fs.writeFileSync(path.join(OUT, f.file), buf);
    const covered = await coverage(f, chars);
    fs.writeFileSync(path.join(OUT, f.file.replace('.woff2', '.chars.txt')), covered + '\n');
    console.log(`${f.file.padEnd(44)} ${(buf.length / 1024).toFixed(1)} KB, ${[...covered].length} of ${[...chars].length} characters`);
  }
  fs.writeFileSync(path.join(OUT, 'charset.txt'), chars + '\n');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error(`error KOSHA_E_FONTS: ${e.message}`); process.exit(1); });
