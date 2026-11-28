#!/usr/bin/env node
// palette: build, check and export colour palettes from a design style, a brand or a few colours.
// Read-only: no dependencies, no network, no child processes, and it writes only to stdout. Node 18 or later.
// Colour maths in OKLab/OKLCH (Björn Ottosson, 2020), contrast by WCAG 2.2 with APCA as guidance,
// colour-vision simulation with the Machado, Oliveira and Fernandes (2009) matrices at full severity.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STYLES = path.join(HERE, '..', '..', 'design-styles', 'data', 'styles.json');

export class PaletteError extends Error {
  constructor(code, message, detail) {
    super(message);
    this.code = code;
    this.detail = detail;
  }
}

// ---------- parsing and conversion ----------

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

// One number with an optional unit: "12", "-3.5", ".5", "1e2", then "%", "deg", "rad", "grad" or "turn".
// "1.2.3", "." and "--1" do not match, so they can never become NaN colours.
const NUM_UNIT = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%|deg|rad|grad|turn)?$/;
const ANGLE = { deg: 1, rad: 180 / Math.PI, grad: 0.9, turn: 360 };

/** Parse #rgb, #rrggbb, rgb(), hsl() or oklch() into sRGB 0..1. Throws PALETTE_E_COLOR. */
export function parse(input) {
  const s = String(input).trim().toLowerCase();
  const bad = (why) => new PaletteError('PALETTE_E_COLOR', `"${String(input).slice(0, 80)}" is not a colour this tool reads.`, `${why ? why + ' ' : ''}Use #rrggbb, #rgb, rgb(r g b), hsl(h s% l%) or oklch(L C h).`);
  let m;
  if ((m = s.match(/^#?([0-9a-f]{3})$/))) return [...m[1]].map((h) => parseInt(h + h, 16) / 255);
  if ((m = s.match(/^#?([0-9a-f]{6})$/))) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
  if (s.length > 120 || !(m = s.match(/^(rgba?|hsla?|oklch)\(([^()]*)\)$/))) throw bad();
  const fn = m[1].replace(/a$/, '');
  // Components split on commas, spaces or the alpha slash; alpha (a fourth value) is read and ignored.
  const parts = m[2].trim().split(/\s*[,/]\s*|\s+/).filter(Boolean).map((p) => {
    const n = p.match(NUM_UNIT);
    if (!n) return null;
    const v = Number(n[1]);
    return Number.isFinite(v) ? { v, unit: n[2] || '' } : null;
  });
  if (parts.length < 3 || parts.length > 4 || parts.some((p) => !p)) throw bad(`${fn}() needs three numbers.`);
  const [a, b, c] = parts;
  const angle = (p) => { if (p.unit === '%') return null; const d = p.v * (ANGLE[p.unit] || 1); return ((d % 360) + 360) % 360; };
  if (fn === 'rgb') {
    if ([a, b, c].some((p) => p.unit && p.unit !== '%')) throw bad('rgb() takes numbers 0 to 255 or percentages.');
    return [a, b, c].map((p) => clamp01(p.unit === '%' ? p.v / 100 : p.v / 255));
  }
  if (fn === 'hsl') {
    const h0 = angle(a);
    if (h0 === null || [b, c].some((p) => p.unit && p.unit !== '%')) throw bad('hsl() takes a hue, then saturation and lightness as percentages.');
    const h = h0 / 360, sat = clamp01(b.v / 100), l = clamp01(c.v / 100);
    const q = l < 0.5 ? l * (1 + sat) : l + sat - l * sat, p = 2 * l - q;
    const f = (t) => { t = ((t % 1) + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map(clamp01);
  }
  // oklch: L as 0..1 or a percentage, C as a number or a percentage of 0.4, h as an angle.
  if ((a.unit && a.unit !== '%') || (b.unit && b.unit !== '%')) throw bad('oklch() takes L, C and a hue angle.');
  const h = angle(c);
  if (h === null) throw bad('oklch() takes L, C and a hue angle.');
  const L = clamp01(a.unit === '%' ? a.v / 100 : a.v), C = Math.max(0, b.unit === '%' ? (b.v / 100) * 0.4 : b.v);
  return fromOklch([L, C, h]).rgb;
}

export const hex = (rgb) => '#' + rgb.map((c) => Math.round(clamp01(c) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();

export function toOklab(rgb) {
  const [r, g, b] = rgb.map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

function labToLinear([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}

export function toOklch(rgb) {
  const [L, a, b] = toOklab(rgb);
  const C = Math.hypot(a, b);
  const h = C < 1e-4 ? 0 : (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
  return [L, C, h];
}

/** OKLCH to sRGB, reducing chroma until the colour fits the sRGB gamut. Returns {rgb, clipped}. */
export function fromOklch([L, C, h]) {
  const at = (c) => labToLinear([L, c * Math.cos(h * Math.PI / 180), c * Math.sin(h * Math.PI / 180)]);
  // A tight tolerance: near black, linear values are tiny, so a loose one let the clamp shift lightness visibly.
  const inGamut = (lin) => lin.every((v) => v >= -1e-7 && v <= 1 + 1e-7);
  let c = C, lin = at(c), clipped = false;
  if (!inGamut(lin)) {
    clipped = true;
    let lo = 0, hi = C;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (inGamut(at(mid))) lo = mid; else hi = mid; }
    c = lo; lin = at(c);
  }
  return { rgb: lin.map((v) => toGam(clamp01(v))), clipped, chroma: c };
}

const oklchStr = ([L, C, h]) => `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${h.toFixed(1)})`;

// ---------- contrast ----------

const relLum = (rgb) => { const [r, g, b] = rgb.map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

/** WCAG 2.x contrast ratio, 1 to 21. */
export function contrast(a, b) {
  const x = relLum(typeof a === 'string' ? parse(a) : a), y = relLum(typeof b === 'string' ? parse(b) : b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** APCA lightness contrast (Lc) for text on background, APCA-W3 0.1.9 constants. Guidance only: WCAG 2.2 is the conformance test. */
export function apca(text, bg) {
  const Y = (rgb) => { const [r, g, b] = rgb.map((c) => c ** 2.4); return 0.2126729 * r + 0.7151522 * g + 0.072175 * b; };
  const clampY = (y) => (y > 0.022 ? y : y + (0.022 - y) ** 1.414);
  const t = clampY(Y(typeof text === 'string' ? parse(text) : text)), k = clampY(Y(typeof bg === 'string' ? parse(bg) : bg));
  if (Math.abs(k - t) < 0.0005) return 0;
  let lc;
  if (k > t) { const s = (k ** 0.56 - t ** 0.57) * 1.14; lc = s < 0.1 ? 0 : s - 0.027; }
  else { const s = (k ** 0.65 - t ** 0.62) * 1.14; lc = s > -0.1 ? 0 : s + 0.027; }
  return Math.round(lc * 1000) / 10;
}

/** Perceptual distance in OKLab (ΔE OK, about 0.02 is just noticeable). */
export const deltaE = (a, b) => { const x = toOklab(typeof a === 'string' ? parse(a) : a), y = toOklab(typeof b === 'string' ? parse(b) : b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };

// ---------- colour-vision simulation ----------

const CVD = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
export function simulate(color, type) {
  const M = CVD[type];
  if (!M) throw new PaletteError('PALETTE_E_ARG', `Unknown colour-vision type "${type}".`, 'Use protan, deutan or tritan.');
  const lin = (typeof color === 'string' ? parse(color) : color).map(toLin);
  return M.map((row) => toGam(clamp01(row[0] * lin[0] + row[1] * lin[1] + row[2] * lin[2])));
}

/** Pairs of colours that a reader with a colour-vision deficiency may not tell apart (ΔE OK below the threshold). */
export function cvdClashes(colors, threshold = 0.06) {
  const out = [];
  const entries = Object.entries(colors);
  for (const type of Object.keys(CVD)) {
    for (let i = 0; i < entries.length; i++) for (let j = i + 1; j < entries.length; j++) {
      const [na, a] = entries[i], [nb, b] = entries[j];
      if (deltaE(a, b) < threshold) continue; // already alike for everyone; not a colour-vision issue
      const d = deltaE(simulate(a, type), simulate(b, type));
      if (d < threshold) out.push({ type, a: na, b: nb, deltaE: +d.toFixed(3) });
    }
  }
  return out;
}

// ---------- ramps ----------

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const TARGET_L = [0.975, 0.94, 0.885, 0.81, 0.72, 0.635, 0.55, 0.46, 0.375, 0.295, 0.22];

/**
 * An 11-step ramp for a seed colour. Lightness follows a fixed perceptual scale so ramps from different hues line up;
 * chroma peaks near the seed's own lightness and tapers towards white and black; the hue holds. The step nearest the seed
 * is replaced by the seed itself, so a brand colour appears exactly as given.
 */
export function ramp(seed) {
  const rgb = typeof seed === 'string' ? parse(seed) : seed;
  const [L0, C0, h0] = toOklch(rgb);
  let nearest = 0;
  TARGET_L.forEach((L, i) => { if (Math.abs(L - L0) < Math.abs(TARGET_L[nearest] - L0)) nearest = i; });
  return STEPS.map((step, i) => {
    if (i === nearest) return { step, hex: hex(rgb), oklch: oklchStr([L0, C0, h0]), seed: true };
    const L = TARGET_L[i];
    const k = Math.max(0.12, 1 - Math.abs(L - L0) * 1.25);
    const { rgb: out } = fromOklch([L, C0 * k, h0]);
    return { step, hex: hex(out), oklch: oklchStr(toOklch(out)) };
  });
}

/** n neutrals between a light and a dark colour, mixed in OKLab so the neutrals keep the pair's temperature. */
export function neutrals(light, dark, n = 11) {
  const a = toOklab(typeof light === 'string' ? parse(light) : light), b = toOklab(typeof dark === 'string' ? parse(dark) : dark);
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    const lin = labToLinear([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
    return hex(lin.map((v) => toGam(clamp01(v))));
  });
}

/**
 * Move a colour's OKLCH lightness until it meets a contrast ratio on a background. It steps towards the end the
 * background suggests (darker on light grounds), then the other way, probing exactly L 0 and L 1 at each end; if
 * neither direction keeps the hue, it falls back to black or white. Every candidate is judged on its rounded hex,
 * the value that ships. Returns null only when not even black or white reaches the ratio.
 */
export function fitContrast(color, bg, ratio) {
  const rgb = typeof color === 'string' ? parse(color) : color;
  if (contrast(hex(rgb), bg) >= ratio) return hex(rgb);
  const [L, C, h] = toOklch(rgb);
  const preferDarker = relLum(typeof bg === 'string' ? parse(bg) : bg) > 0.18;
  for (const dir of preferDarker ? [-1, 1] : [1, -1]) {
    for (let i = 1; i <= 101; i++) {
      const nl = Math.min(1, Math.max(0, L + dir * i * 0.01)); // the last probe lands exactly on 0 or 1
      const out = hex(fromOklch([nl, C, h]).rgb);
      if (contrast(out, bg) >= ratio) return out; // judged on the rounded hex that ships, not the float
      if (nl === 0 || nl === 1) break;
    }
  }
  const bw = ['#000000', '#FFFFFF'].filter((x) => contrast(x, bg) >= ratio).sort((x, y) => contrast(y, bg) - contrast(x, bg));
  return bw[0] || null;
}

/** Black or white, whichever has more contrast on a background (one of them always reaches 4.5:1). */
const blackOrWhite = (bg) => (contrast('#000000', bg) >= contrast('#FFFFFF', bg) ? '#000000' : '#FFFFFF');

// ---------- roles ----------

const SIGNAL_HUES = { success: 150, warning: 75, danger: 27, info: 250 };
export const ROLES = ['ground', 'surface', 'ink', 'muted', 'line', 'accent', 'accent-ink', 'accent-ui', 'accent-button', 'on-accent', 'secondary', 'success', 'warning', 'danger', 'info', 'danger-button', 'on-danger', 'success-button', 'on-success', 'accent-tint', 'success-tint', 'warning-tint', 'danger-tint', 'info-tint', 'surface-inverse', 'on-inverse'];

/**
 * Build a full role palette, light and dark, from a few anchor colours.
 * anchors: { ground, ink, accent, secondary?, signal? } as colour strings. Anything given is kept exactly (the brand core);
 * everything else is derived. Returns { light, dark, ramps, checks, notes }.
 */
export function buildRoles(anchors, { source = 'colours given' } = {}) {
  const need = ['ground', 'ink', 'accent'].filter((k) => !anchors[k]);
  if (need.length) throw new PaletteError('PALETTE_E_ANCHORS', `A palette needs a ground, an ink and an accent; missing ${need.join(', ')}.`, 'Give them with --ground, --ink and --accent, or use from-hex to let the tool pick.');
  const notes = Array.isArray(anchors.notes) ? [...anchors.notes] : [];
  const acc = hex(parse(anchors.accent));
  let g = hex(parse(anchors.ground));
  let ink = hex(parse(anchors.ink));
  let darkGroundGiven = anchors.darkGround ? hex(parse(anchors.darkGround)) : null, darkInkGiven = null;
  // A dark ground means the colours given are the dark theme. Keep them as the dark set, and derive the light set:
  // a near-white ground in the ground's own hue, with the given ground (fitted if needed) as its ink.
  const [gL0, gC0, gH0] = toOklch(parse(g));
  if (gL0 < 0.5) {
    darkGroundGiven = g; darkInkGiven = ink;
    const lightG = hex(fromOklch([0.97, Math.min(gC0, 0.02), gH0]).rgb);
    const lightInk = contrast(g, lightG) >= 4.5 ? g : fitContrast(g, lightG, 4.5) || blackOrWhite(lightG);
    notes.push(`The ground ${g} is dark, so the colours given are the dark theme; the light theme is derived from them, with ${lightG} as its ground and ${lightInk} as its ink.`);
    g = lightG; ink = lightInk;
  } else if (contrast(ink, g) < 4.5) {
    // fitContrast falls back to black or white, and one of those always reaches 4.5:1, so `fixed` is never null.
    const fixed = fitContrast(ink, g, 4.5) || blackOrWhite(g);
    notes.push(`The given ink ${ink} is ${contrast(ink, g).toFixed(2)}:1 on the ground, too low for body text, so body text uses ${fixed}; ${ink} stays for display type, rules and illustration.`);
    ink = fixed;
  }
  const n = neutrals(g, ink, 11);
  const [gL] = toOklch(parse(g));
  const light = {
    ground: g, surface: hex(fromOklch([Math.min(0.995, gL + 0.015), toOklch(parse(g))[1] * 0.6, toOklch(parse(g))[2]]).rgb),
    ink, muted: fitContrast(n[6], g, 4.5) || ink, line: n.find((c) => contrast(c, g) >= 1.3) || n[3], accent: acc,
  };
  if (contrast(ink, light.surface) < 4.5) light.surface = g;
  light['accent-ink'] = fitContrast(acc, g, 4.5) || ink;
  light['accent-ui'] = fitContrast(acc, g, 3) || ink;
  if (light['accent-ink'] !== acc) notes.push(`The accent ${acc} is ${contrast(acc, g).toFixed(2)}:1 on the ground, below 4.5:1 for text, so text in the accent uses ${light['accent-ink']}; ${acc} stays for fills, marks and large type.`);
  // A button needs text on the accent at 4.5:1. When neither white nor the ink gets there, the button fill shifts
  // (darker under white text) and the original accent stays for marks and larger fills.
  const button = (fill, dark0) => {
    const best = contrast('#FFFFFF', fill) >= contrast(dark0, fill) ? '#FFFFFF' : dark0;
    if (contrast(best, fill) >= 4.5) return { fill, on: best };
    const darker = fitContrast(fill, '#FFFFFF', 4.5);
    return { fill: darker || dark0, on: '#FFFFFF', shifted: true };
  };
  const lb = button(acc, ink);
  light['accent-button'] = lb.fill; light['on-accent'] = lb.on;
  if (lb.shifted) notes.push(`Neither white nor the ink reaches 4.5:1 on ${acc}, so buttons use ${lb.fill} with white text; ${acc} stays for marks, highlights and large display type.`);
  if (contrast(acc, g) < 3) notes.push(`The accent ${acc} is under 3:1 on the ground, so it cannot carry focus rings, icons or input borders on its own (WCAG 1.4.11); those use accent-ui ${light['accent-ui']} and keep ${acc} for larger fills.`);
  if (anchors.secondary) light.secondary = hex(parse(anchors.secondary));
  const [aL, aC] = toOklch(parse(acc));
  const sigC = Math.min(0.16, Math.max(0.09, aC));
  for (const [name, hue] of Object.entries(SIGNAL_HUES)) {
    const given = anchors[name];
    const base = given ? parse(given) : fromOklch([0.55, sigC, hue]).rgb;
    light[name] = fitContrast(base, g, 4.5) || ink;
  }
  // Dark set: ground and ink swap ends, keeping each one's hue and a little of its chroma.
  const [iL, iC, iH] = toOklch(parse(ink)), [, gC, gH] = toOklch(parse(g));
  // A brand's own night colour, when it has one, becomes the dark ground; otherwise derive it from the ink.
  const dGround = darkGroundGiven || hex(fromOklch([Math.min(0.2, Math.max(0.14, iL)), Math.min(iC, 0.03), iH]).rgb);
  if (darkGroundGiven && !darkInkGiven) notes.push(`The dark theme uses the brand's own dark colour ${dGround} as its ground.`);
  let dInk = darkInkGiven || hex(fromOklch([Math.max(0.93, gL), Math.min(gC, 0.02), gH]).rgb);
  if (contrast(dInk, dGround) < 4.5) {
    const fixedD = fitContrast(dInk, dGround, 4.5) || blackOrWhite(dGround);
    if (darkInkGiven) notes.push(`The given ink ${dInk} is ${contrast(dInk, dGround).toFixed(2)}:1 on the dark ground, too low for body text, so dark-theme body text uses ${fixedD}.`);
    dInk = fixedD;
  }
  const dn = neutrals(dInk, dGround, 11);
  const dark = {
    ground: dGround, surface: hex(fromOklch([toOklch(parse(dGround))[0] + 0.04, Math.min(iC, 0.03), iH]).rgb),
    ink: dInk, muted: fitContrast(dn[4], dGround, 4.5) || dInk,
    line: contrast(dn[8], dGround) >= 1.2 ? dn[8] : [...dn].reverse().find((c) => contrast(c, dGround) >= 1.3) || dn[6],
    accent: contrast(acc, dGround) >= 3 ? acc : fitContrast(acc, dGround, 3) || acc,
  };
  dark['accent-ink'] = fitContrast(dark.accent, dGround, 4.5) || dInk;
  dark['accent-ui'] = fitContrast(dark.accent, dGround, 3) || dInk;
  const db = button(dark.accent, dGround);
  dark['accent-button'] = db.fill; dark['on-accent'] = db.on;
  if (anchors.secondary) dark.secondary = fitContrast(anchors.secondary, dGround, 3) || hex(parse(anchors.secondary));
  for (const name of Object.keys(SIGNAL_HUES)) dark[name] = fitContrast(light[name], dGround, 4.5) || dInk;
  if (dark.accent !== acc) notes.push(`In the dark theme the accent lightens to ${dark.accent} to keep 3:1 against the dark ground.`);
  // Text and UI roles must hold on cards as well as the page: fit them against whichever of ground and surface is harder.
  const fitBoth = (c, bgs, ratio, fallback) => {
    let out = c;
    for (let i = 0; i < 4; i++) {
      const worst = bgs.reduce((w, bg) => (contrast(out, bg) < contrast(out, w) ? bg : w), bgs[0]);
      if (contrast(out, worst) >= ratio) return out;
      out = fitContrast(out, worst, ratio + 0.02 * i) || fallback;
    }
    return bgs.every((bg) => contrast(out, bg) >= ratio) ? out : fallback;
  };
  for (const [set, gr] of [[light, g], [dark, dGround]]) {
    const bgs = [gr, set.surface];
    set.muted = fitBoth(set.muted, bgs, 4.5, set.ink);
    set['accent-ink'] = fitBoth(set['accent-ink'], bgs, 4.5, set.ink);
    set['accent-ui'] = fitBoth(set['accent-ui'], bgs, 3, set.ink);
  }
  // Fills that carry text (destructive and confirm buttons), tints for banners and badges, and an inverse surface
  // for toasts and tooltips, so components never fall back to a raw white or a guessed colour.
  for (const [set, gr, inkC] of [[light, g, ink], [dark, dGround, dInk]]) {
    for (const name of ['danger', 'success']) {
      const b2 = button(set[name], gr === g ? ink : dGround);
      set[`${name}-button`] = b2.fill; set[`on-${name}`] = b2.on;
    }
    const tintStep = gr === g ? 1 : 9; // 100 on light grounds, 900 on dark
    for (const name of ['accent', 'success', 'warning', 'danger', 'info']) {
      let t = ramp(set[name])[tintStep].hex;
      if (contrast(inkC, t) < 4.5) t = gr; // the tint must keep body text readable; fall back to the ground
      set[`${name}-tint`] = t;
    }
    set['surface-inverse'] = inkC; set['on-inverse'] = gr;
  }
  const ramps = { accent: ramp(acc), neutral: n.map((h, i) => ({ step: STEPS[i], hex: h })) };
  if (anchors.secondary) ramps.secondary = ramp(anchors.secondary);
  const checks = { light: check(light), dark: check(dark) };
  const clashes = cvdClashes(pick(light, ['accent', 'secondary', 'success', 'warning', 'danger', 'info']));
  if (clashes.length) {
    const pairs = new Map();
    for (const c of clashes) { const k = `${c.a} and ${c.b}`; pairs.set(k, [...(pairs.get(k) || []), c.type]); }
    notes.push(`Colour-vision check: ${[...pairs].map(([k, t]) => `${k} look alike to ${t.join(', ')} vision`).join('; ')}. Never let colour alone carry those meanings: pair each with an icon, a label or a pattern.`);
  }
  if (aC > 0.2 && aL > 0.6) notes.push('The accent is very bright and saturated; use it on small areas so it does not vibrate against the ground (Albers: colour is relative to its neighbours).');
  return { source, light, dark, ramps, checks, cvd: clashes, notes };
}

const pick = (o, ks) => Object.fromEntries(ks.filter((k) => o[k]).map((k) => [k, o[k]]));

/** The contrast table every palette is judged by. */
export function check(set) {
  const rows = [];
  const add = (fg, bg, need, use) => { if (set[fg] && set[bg]) { const r = contrast(set[fg], set[bg]); rows.push({ fg, bg, ratio: +r.toFixed(2), apca: apca(set[fg], set[bg]), need, use, pass: r >= need }); } };
  add('ink', 'ground', 4.5, 'body text (AA; 7:1 reaches AAA)');
  add('ink', 'surface', 4.5, 'text on cards');
  add('muted', 'ground', 4.5, 'secondary text');
  add('accent-ink', 'ground', 4.5, 'links and accent text');
  add('on-accent', 'accent-button', 4.5, 'text on accent buttons');
  add('accent-ui', 'ground', 3, 'focus rings, icons, input borders (non-text 3:1)');
  add('accent-ui', 'surface', 3, 'focus rings and borders on cards');
  add('muted', 'surface', 4.5, 'secondary text on cards');
  add('accent-ink', 'surface', 4.5, 'links on cards');
  add('on-danger', 'danger-button', 4.5, 'text on destructive buttons');
  add('on-success', 'success-button', 4.5, 'text on confirm buttons');
  add('on-inverse', 'surface-inverse', 4.5, 'text in toasts and tooltips');
  for (const s of ['accent', 'success', 'warning', 'danger', 'info']) add('ink', `${s}-tint`, 4.5, `text on ${s} tints (banners, badges)`);
  for (const s of ['success', 'warning', 'danger', 'info']) add(s, 'ground', 4.5, `${s} text`);
  add('line', 'ground', 1.2, 'hairlines (decorative); input borders need 3:1, use muted');
  return rows;
}

// ---------- sources: style, brand, hex ----------

export function fromStyle(id, file = STYLES) {
  let styles;
  try { styles = JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (err) { throw new PaletteError('PALETTE_E_STYLES', 'The design-styles data is not installed next to this skill.', `Install it with: npx kosha-skills add design-styles (${err.code || err.message})`); }
  const s = styles.find((x) => x.id === id || x.name.toLowerCase() === String(id).toLowerCase());
  if (!s) throw new PaletteError('PALETTE_E_STYLE', `No style called "${id}".`, 'List them with: node ../design-styles/scripts/style-graph.mjs list');
  const by = (role) => s.values.colors.find((c) => c.role === role)?.hex;
  const out = buildRoles({ ground: by('ground'), ink: by('ink'), accent: by('accent') || by('signal') || by('secondary'), secondary: by('accent') ? by('secondary') : undefined }, { source: `style: ${s.name}` });
  out.style = { id: s.id, name: s.name, colors: s.values.colors };
  return out;
}

/**
 * Choose ground, ink and accent from loose colours. The ground is the lightest near-neutral (L 0.85 or more, chroma
 * 0.05 or less) among colours with no role; the ink is the darkest; the most chromatic is the accent. Colours that
 * already carry a role are never sorted into the ground or ink. When no colour can be the ground, a near-white in
 * the lightest colour's hue is made; when no colour reads as ink, a near-black is made. One colour is enough: it
 * becomes the accent. Returns anchors for buildRoles; the reasons ride along as a non-enumerable `notes` list.
 */
export function rolesFromColors(list) {
  if (!Array.isArray(list)) throw new PaletteError('PALETTE_E_ANCHORS', 'Give a list of colours.', 'For example: from-hex "#F6F1E7" "#1D2B3A" "#C4552B"');
  const cs = list.map((c) => {
    const v = typeof c === 'string' ? c : c && typeof c === 'object' ? c.hex ?? c.value : c;
    const rgb = parse(v);
    return { src: c, hex: hex(rgb), lch: toOklch(rgb), role: c && typeof c === 'object' && typeof c.role === 'string' ? c.role : undefined };
  });
  if (!cs.length) throw new PaletteError('PALETTE_E_ANCHORS', 'Give at least one colour.', 'For example: from-hex "#F6F1E7" "#1D2B3A" "#C4552B"');
  const notes = [];
  const SIGNALS = new Set(['success', 'warning', 'danger', 'info']);
  const named = (r) => cs.find((c) => c.role === r);
  const unroled = cs.filter((c) => !c.role);
  const synth = (L, C, h, why) => { const x = hex(fromOklch([L, C, h]).rgb); notes.push(why(x)); return { hex: x, lch: toOklch(parse(x)), synthetic: true }; };
  // Ground: a named one, else the lightest near-neutral without a role, else a made near-white.
  let ground = named('ground') || unroled.filter((c) => c.lch[0] >= 0.85 && c.lch[1] <= 0.05).sort((a, b) => (b.lch[0] - b.lch[1] * 2) - (a.lch[0] - a.lch[1] * 2))[0];
  if (!ground) {
    const lightest = [...cs].sort((a, b) => b.lch[0] - a.lch[0])[0];
    ground = synth(0.975, Math.min(0.012, lightest.lch[1]), lightest.lch[2], (x) => `No brand colour is light and quiet enough to be the page ground, so the ground is ${x}, a near-white in the hue of ${lightest.hex}; the brand colours are kept for ink, accent and the rest.`);
  }
  const darkGround = ground.lch[0] < 0.5;
  const madeInk = () => synth(darkGround ? 0.95 : 0.2, 0.02, ground.lch[2], (x) => `No brand colour reaches 4.5:1 on the ground for body text, so the ink is ${x}, made in the ground's hue.`);
  // Ink: a named one, else the darkest colour without a role (the lightest on a dark ground). When that fails 4.5:1,
  // any other brand colour that passes, before one is made. A lone colour stays the accent, not the ink.
  let ink = named('ink');
  if (!ink && cs.length > 1) {
    const cand = unroled.filter((c) => c !== ground).sort((a, b) => (darkGround ? b.lch[0] - a.lch[0] : a.lch[0] - b.lch[0]))[0];
    ink = cand && contrast(cand.hex, ground.hex) >= 4.5 ? cand
      : cs.filter((c) => c !== ground && !SIGNALS.has(c.role) && c.role !== 'dark-ground' && contrast(c.hex, ground.hex) >= 4.5)
        .sort((a, b) => contrast(b.hex, ground.hex) - contrast(a.hex, ground.hex))[0];
  }
  ink = ink || madeInk();
  // Signal colours (an error red, a success green) are never promoted to accent or secondary; near-greys neither.
  const rest = cs.filter((c) => c !== ground && c !== ink && !SIGNALS.has(c.role) && c.role !== 'dark-ground' && c.lch[1] > 0.03).sort((a, b) => (b.role === 'accent') - (a.role === 'accent') || b.lch[1] - a.lch[1]);
  const accent = named('accent') || rest[0] || (cs.length === 1 && !cs[0].role ? cs[0] : ink);
  if (cs.length === 1) notes.push(`Only one brand colour was given, ${cs[0].hex}; it is ${accent === cs[0] ? 'the accent' : `kept as the ${cs[0].role}`}, and the ground and ink are made to suit it. Add the brand's own neutrals to replace them.`);
  const secondary = named('secondary') || rest.find((c) => c !== accent);
  const a = { ground: ground.hex, ink: ink.hex, accent: accent.hex };
  if (secondary) a.secondary = secondary.hex;
  for (const s of SIGNALS) if (named(s)) a[s] = named(s).hex;
  // A spare near-black with little chroma (a brand's "night" colour) becomes the dark theme's ground.
  const night = named('dark-ground') || cs.find((c) => c !== ink && c !== ground && !c.role && c.lch[0] < 0.25 && c.lch[1] < 0.04);
  if (night) a.darkGround = night.hex;
  Object.defineProperty(a, 'notes', { value: notes, enumerable: false });
  return a;
}

/** Brand colours as {hex, ...}: strings and {value} are accepted; anything else is a PALETTE_E_BRAND. */
function brandColours(brand) {
  if (!brand || typeof brand !== 'object') throw new PaletteError('PALETTE_E_BRAND', 'The brand is not an object.', 'brand.json needs a "colors" array of {hex, name?, role?}.');
  const colors = brand.colors === undefined ? [] : brand.colors;
  if (!Array.isArray(colors)) throw new PaletteError('PALETTE_E_BRAND', 'The brand\'s "colors" is not a list.', 'brand.json needs a "colors" array of {hex, name?, role?}.');
  return colors.map((c, i) => {
    if (typeof c === 'string') return { hex: c };
    if (c && typeof c === 'object' && typeof (c.hex ?? c.value) === 'string') return { ...c, hex: c.hex ?? c.value };
    throw new PaletteError('PALETTE_E_BRAND', `Brand colour ${i + 1} has no hex value.`, 'Each colour is a string like "#C4552B" or an object like {"hex": "#C4552B", "role": "accent"}.');
  });
}

export function fromBrand(brand) {
  const colors = brandColours(brand);
  if (!colors.length) throw new PaletteError('PALETTE_E_BRAND', 'The brand file has no colours.', 'brand.json needs a "colors" array of {hex, name?, role?}.');
  const anchors = rolesFromColors(colors);
  const out = buildRoles(anchors, { source: `brand: ${typeof brand.name === 'string' && brand.name ? brand.name : 'unnamed'}` });
  out.brandColors = colors.map((c) => { const h = hex(parse(c.hex)); return { ...c, hex: h, keptExactly: Object.values(out.light).includes(h) || Object.values(out.dark).includes(h) }; });
  const dropped = out.brandColors.filter((c) => !c.keptExactly).map((c) => c.hex);
  if (dropped.length) out.notes.push(`Brand colours not used in a role: ${dropped.join(', ')}. They stay available for illustration, charts and campaign moments; nothing from the brand is discarded.`);
  return out;
}

// ---------- export ----------

export function toCSS(p, prefix = '') {
  const v = (set) => Object.entries(set).map(([k, c]) => `  --${prefix}${k}: ${c};`).join('\n');
  const dark = v(p.dark).replace(/\n/g, '\n  ');
  return `/* ${p.source}. Light values first; dark values apply by OS setting unless data-theme="light" is set. */\n:root {\n${v(p.light)}\n}\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n  ${dark}\n    color-scheme: dark;\n  }\n}\n:root[data-theme="dark"] {\n${v(p.dark)}\n  color-scheme: dark;\n}\n`;
}

/** Design Tokens Community Group format. */
export function toTokens(p) {
  const set = (s) => Object.fromEntries(Object.entries(s).map(([k, c]) => [k, { $type: 'color', $value: c }]));
  const r = Object.fromEntries(Object.entries(p.ramps).map(([k, steps]) => [k, Object.fromEntries(steps.map((x) => [x.step, { $type: 'color', $value: x.hex }]))]));
  return { color: { light: set(p.light), dark: set(p.dark), ramp: r }, $description: p.source };
}

// ---------- CLI ----------

const swatch = (h) => { if (!process.stdout.isTTY) return ''; const [r, g, b] = parse(h).map((c) => Math.round(c * 255)); return `\x1b[48;2;${r};${g};${b}m    \x1b[0m `; };

function printPalette(p) {
  const lines = [`Palette from ${p.source}`, ''];
  for (const theme of ['light', 'dark']) {
    lines.push(`${theme}:`);
    for (const [k, c] of Object.entries(p[theme])) lines.push(`  ${swatch(c)}${k.padEnd(11)} ${c}`);
    lines.push('');
  }
  lines.push('Contrast (WCAG 2.2 ratio, APCA Lc as guidance):');
  for (const theme of ['light', 'dark']) for (const r of p.checks[theme]) lines.push(`  ${r.pass ? 'pass' : 'FAIL'}  ${theme.padEnd(5)} ${r.fg} on ${r.bg}: ${r.ratio}:1 (Lc ${r.apca}), needs ${r.need}:1 for ${r.use}`);
  lines.push('', 'Accent ramp: ' + p.ramps.accent.map((x) => `${x.step} ${x.hex}${x.seed ? '*' : ''}`).join('  '));
  if (p.notes.length) lines.push('', 'Notes:', ...p.notes.map((n) => '  - ' + n));
  return lines.join('\n');
}

// Flags that never take a value, so `ramp --json "#C4552B"` keeps the colour as an argument.
const BOOL_FLAGS = new Set(['json', 'css', 'tokens', 'help']);

function args(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) { const k = a.slice(2); const nx = argv[i + 1]; if (!BOOL_FLAGS.has(k) && nx !== undefined && !nx.startsWith('--')) { o[k] = nx; i++; } else o[k] = true; }
    else o._.push(a);
  }
  return o;
}

const HELP = `palette: build, check and export colour palettes. Read-only.

  palette from-style <style-id>             a full palette from a design-styles entry
  palette from-hex <colour> <colour> ...    pick ground, ink and accent from loose colours
  palette from-hex --ground c --ink c --accent c [--secondary c]
  palette from-brand <brand.json>           keep the brand's colours, derive the rest
  palette check <foreground> <background>   WCAG ratio, APCA Lc and what it passes
  palette ramp <colour>                     an 11-step OKLCH ramp that keeps the colour exactly
  palette cvd <colour> <colour> ...         how the colours look with protan, deutan and tritan vision

Output: --json, --css (custom properties, light and dark) or --tokens (Design Tokens format).`;

export function run(argv) {
  const o = args(argv);
  const [cmd, ...rest] = o._;
  const emit = (p) => (o.json ? JSON.stringify(p, null, 2) : o.css ? toCSS(p, o.prefix || '') : o.tokens ? JSON.stringify(toTokens(p), null, 2) : printPalette(p));
  switch (cmd) {
    case 'from-style':
      if (!rest[0]) throw new PaletteError('PALETTE_E_ARG', 'from-style needs a style id.', 'For example: palette from-style japandi');
      return emit(fromStyle(rest[0]));
    case 'from-hex': {
      const flags = ['ground', 'ink', 'accent', 'secondary'].filter((k) => typeof o[k] === 'string');
      // Flags only: exact anchors, and a missing one is an error. With loose colours too, the flags join the list as
      // role-tagged colours, so a positional colour is never forced into a role a flag already fills.
      if (!rest.length) return emit(buildRoles(Object.fromEntries(flags.map((k) => [k, o[k]]))));
      return emit(buildRoles(rolesFromColors([...flags.map((k) => ({ hex: o[k], role: k })), ...rest])));
    }
    case 'from-brand': {
      if (!rest[0]) throw new PaletteError('PALETTE_E_ARG', 'from-brand needs a brand.json file.', 'Make one with design-styles/scripts/brand-read.mjs, or by hand (see references/brand-colours.md).');
      let brand;
      try { brand = JSON.parse(fs.readFileSync(rest[0], 'utf8')); } catch (err) { throw new PaletteError('PALETTE_E_BRAND', `Could not read ${rest[0]} as JSON.`, err.message); }
      return emit(fromBrand(brand));
    }
    case 'check': {
      if (rest.length < 2) throw new PaletteError('PALETTE_E_ARG', 'check needs a foreground and a background colour.', 'For example: palette check "#5B5448" "#F6F2EA"');
      const r = contrast(rest[0], rest[1]);
      const res = { fg: hex(parse(rest[0])), bg: hex(parse(rest[1])), ratio: +r.toFixed(2), apca: apca(rest[0], rest[1]), passes: { 'AA body text 4.5': r >= 4.5, 'AA large text 3': r >= 3, 'AAA body text 7': r >= 7, 'non-text UI 3': r >= 3 } };
      if (o.json) return JSON.stringify(res, null, 2);
      return `${res.fg} on ${res.bg}: ${res.ratio}:1 (APCA Lc ${res.apca})\n` + Object.entries(res.passes).map(([k, v]) => `  ${v ? 'pass' : 'fail'}  ${k}`).join('\n');
    }
    case 'ramp': {
      if (!rest[0]) throw new PaletteError('PALETTE_E_ARG', 'ramp needs a colour.', 'For example: palette ramp "#C4552B"');
      const r = ramp(rest[0]);
      return o.json ? JSON.stringify(r, null, 2) : r.map((x) => `${swatch(x.hex)}${String(x.step).padEnd(4)} ${x.hex}  ${x.oklch}${x.seed ? '  (your colour)' : ''}`).join('\n');
    }
    case 'cvd': {
      if (!rest.length) throw new PaletteError('PALETTE_E_ARG', 'cvd needs one or more colours.', 'For example: palette cvd "#2F7D4F" "#B4443B"');
      const res = rest.map((c) => ({ color: hex(parse(c)), protan: hex(simulate(c, 'protan')), deutan: hex(simulate(c, 'deutan')), tritan: hex(simulate(c, 'tritan')) }));
      const clashes = cvdClashes(Object.fromEntries(rest.map((c) => [hex(parse(c)), c])));
      if (o.json) return JSON.stringify({ colors: res, clashes }, null, 2);
      return res.map((x) => `${x.color}  protan ${x.protan}  deutan ${x.deutan}  tritan ${x.tritan}`).join('\n') + (clashes.length ? '\n\nMay look alike: ' + clashes.map((c) => `${c.a} and ${c.b} (${c.type})`).join('; ') : '\n\nNo pair collapses under the three simulations.');
    }
    case undefined: case 'help': case '--help': return HELP;
    default: throw new PaletteError('PALETTE_E_ARG', `Unknown command "${cmd}".`, HELP);
  }
}

// Run as a CLI only when this file is the entry point. Compare real paths: skills folders are often symlinks
// (and macOS temp folders sit behind /var -> /private/var), so plain path comparison would silently skip the CLI.
const isEntry = () => { try { return Boolean(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } };
if (isEntry()) {
  try { process.stdout.write(run(process.argv.slice(2)) + '\n'); }
  catch (err) {
    // Every failure leaves with a stable code; an unexpected one is PALETTE_E_INTERNAL, never a raw stack trace.
    const e = err instanceof PaletteError ? err : new PaletteError('PALETTE_E_INTERNAL', 'palette failed unexpectedly.', `${err?.name || 'Error'}: ${err?.message || err}`);
    const o = { error: { code: e.code, message: e.message, detail: e.detail } };
    process.stderr.write(process.argv.includes('--json') ? JSON.stringify(o) + '\n' : `error ${e.code}: ${e.message}\n  ${e.detail || ''}\n`);
    process.exit(2);
  }
}
