#!/usr/bin/env node
// motion-audit: finds motion defects that static analysis can see, in CSS, SCSS, HTML, JS, JSX, TS, TSX, Vue and Svelte.
// Read-only. No dependencies, no network, no child processes, no writes. Node 18 or later.
//   node motion-audit.mjs <files or folders...> [--json] [--fail-on high|medium|low] [--list]
import fs from 'node:fs';
import path from 'node:path';

const RULES = {
  'MA001-layout-property': { severity: 'medium', why: 'Animating a layout property recalculates geometry every frame and can shift neighbouring content.', fix: 'Animate transform or opacity instead; for size changes use FLIP or scale, and keep any layout animation short and contained.' },
  'MA002-transition-all': { severity: 'medium', why: '`transition: all` (or a shorthand with no property) animates properties you did not intend, including layout ones.', fix: 'List the properties: `transition: transform 250ms var(--easing-standard), opacity 150ms linear`.' },
  'MA003-no-reduced-motion': { severity: 'high', why: 'The scanned files animate but never check for reduced motion.', fix: 'Add `@media (prefers-reduced-motion: reduce)` that removes spatial motion and replaces it with short fades; read the preference live in script.' },
  'MA004-zero-kill-switch': { severity: 'medium', why: 'A blanket 0s duration removes all feedback, including spinners and progress, and a 0s transition never fires `transitionend`, so code waiting on it hangs.', fix: 'Design reduced versions per pattern; if you keep a safety net, use 0.01ms with `animation-iteration-count: 1`, and exempt progress and loading indicators.' },
  'MA005-endless-no-pause': { severity: 'medium', why: 'An endless animation with no way to pause it breaks WCAG 2.2.2 when it starts by itself and runs over 5 seconds next to other content. A reduced-motion query alone does not meet that criterion.', fix: 'Give it a visible pause control (toggling `animation-play-state`), pause it off screen, and remove it under reduced motion.' },
  'MA006-flash-risk': { severity: 'high', why: 'An endless animation cycling faster than 3 times a second that changes brightness or colour can exceed the flash threshold (WCAG 2.3.1).', fix: 'Slow it to at least 333ms per cycle, reduce the contrast of the change, or remove it.' },
  'MA007-duplicate-view-transition-name': { severity: 'medium', why: 'The same `view-transition-name` on more than one element at capture time makes the browser skip the transition.', fix: 'Assign the name dynamically to the one element that morphs, or make each name unique.' },
  'MA008-blocking-scroll-listener': { severity: 'medium', why: 'A wheel or touch listener without `{ passive: true }` makes the browser wait for it before scrolling.', fix: 'Add `{ passive: true }` unless the handler must call preventDefault(); prefer CSS scroll-driven animations or IntersectionObserver for motion.' },
  'MA009-unguarded-hover-motion': { severity: 'low', why: 'Hover motion with no `(hover: hover)` guard sticks after a tap on touch screens.', fix: 'Wrap hover motion in `@media (hover: hover) and (pointer: fine)`.' },
  'MA010-hidden-until-script': { severity: 'medium', why: 'Content hidden by CSS until an animation script runs stays invisible when script is slow, fails or motion is off.', fix: 'Keep content visible by default; hide it only behind a class that script adds, or inside `@supports (animation-timeline: view())`.' },
  'MA011-ease-in-entrance': { severity: 'low', why: '`ease-in` on an entrance makes the element slowest when the person is waiting to see it.', fix: 'Use a decelerate curve for entrances, such as `cubic-bezier(0.05, 0.7, 0.1, 1)`; keep ease-in for exits.' },
  'MA012-linear-spatial': { severity: 'low', why: '`linear` timing on spatial movement looks mechanical.', fix: 'Use the standard curve for moves and decelerate for entrances; keep linear for progress, scrubbing and loops.' },
  'MA013-broad-will-change': { severity: 'low', why: '`will-change` on many elements or many properties holds GPU memory permanently and can make performance worse.', fix: 'Set will-change only on the element about to animate, just before it animates, and remove it afterwards.' },
  'MA014-long-ui-transition': { severity: 'low', why: 'A UI transition over 1000ms makes the interface feel slow.', fix: 'Keep routine UI transitions under 400ms; reserve longer durations for one authored moment.' },
  'MA015-interval-animation': { severity: 'low', why: 'setInterval-driven style changes drift, ignore refresh rate and keep running in hidden tabs.', fix: 'Use CSS, the Web Animations API, or requestAnimationFrame with its timestamp.' },
  'MA017-scroll-handler-animation': { severity: 'low', why: 'Animating from a scroll event handler runs on the main thread and lags behind the scroll.', fix: 'Use CSS scroll-driven animations (`animation-timeline: scroll()` or `view()`), or IntersectionObserver for triggers; if script must run, write in requestAnimationFrame.' },
  'MA016-scale-from-zero': { severity: 'low', why: 'Scaling from 0 makes things appear from nowhere and makes text unreadable mid-animation.', fix: 'Start from 0.9–0.97 together with opacity.' },
};

const SEV = { high: 3, medium: 2, low: 1 };
const EXT_CSS = new Set(['.css', '.scss', '.less', '.pcss']);
const EXT_MARKUP = new Set(['.html', '.htm', '.vue', '.svelte', '.astro']);
const EXT_SCRIPT = new Set(['.js', '.mjs', '.cjs', '.jsx', '.ts', '.tsx', '.mts', '.cts']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', '.svelte-kit', 'coverage', 'vendor', '.cache']);
const MAX_BYTES = 2 * 1024 * 1024;
const REDUCED = /prefers-reduced-motion|useReducedMotion|reducedMotion|accessibilityReduceMotion|isReduceMotionEnabled|areAnimatorsEnabled/;
const LAYOUT = /(?<![\w-])(width|height|min-height|max-height|min-width|max-width|top|left|right|bottom|inset|margin(?:-[a-z]+)?|padding(?:-[a-z]+)?|font-size|border-width|grid-template-rows|grid-template-columns)(?![\w-])/g;

function usage(code) {
  console.log('Usage: node motion-audit.mjs <files or folders...> [--json | --brief] [--fail-on high|medium|low] [--list]');
  process.exit(code);
}

function collect(target, out) {
  let st;
  try {
    st = fs.lstatSync(target);
  } catch {
    console.error(`motion-audit: cannot read ${target}`);
    process.exitCode = 2;
    return;
  }
  if (st.isSymbolicLink()) return;
  if (st.isDirectory()) {
    let names;
    try {
      names = fs.readdirSync(target).sort();
    } catch {
      console.error(`motion-audit: cannot read ${target}`);
      process.exitCode = 2;
      return;
    }
    for (const name of names) {
      if (SKIP_DIRS.has(name) || name.startsWith('.')) continue;
      collect(path.join(target, name), out);
    }
    return;
  }
  const ext = path.extname(target).toLowerCase();
  if (!st.isFile() || st.size > MAX_BYTES) return;
  if (EXT_CSS.has(ext) || EXT_MARKUP.has(ext) || EXT_SCRIPT.has(ext)) out.push({ file: target, ext });
}

// Blank out comments while keeping every newline, so indexes still map to the right lines.
function stripComments(text, kind, ext) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  let t = text.replace(/\/\*[\s\S]*?\*\//g, blank);
  if (kind !== 'css' || ext === '.scss' || ext === '.less') t = t.replace(/(^|[^:'"`\\])\/\/[^\n]*/g, (m, p) => p + blank(m.slice(p.length)));
  if (kind === 'markup') t = t.replace(/<!--[\s\S]*?-->/g, blank);
  return t;
}

// CSS regions of a file: the whole file for stylesheets, <style> blocks for markup.
function cssRegions(text, ext) {
  if (EXT_CSS.has(ext)) return [{ css: text, offset: 0 }];
  if (!EXT_MARKUP.has(ext)) return [];
  const regions = [];
  for (const m of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) regions.push({ css: m[1], offset: m.index + m[0].indexOf(m[1]) });
  return regions;
}

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

// Rules as { selector, body, start } with nesting flattened; at-rule preludes are kept on the selector.
function cssRules(css) {
  const rules = [];
  const stack = [];
  let last = 0;
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '{') {
      stack.push({ selector: css.slice(last, i).trim(), start: i + 1 });
      last = i + 1;
    } else if (c === '}') {
      const open = stack.pop();
      if (open) rules.push({ selector: open.selector, body: css.slice(open.start, i), start: open.start, parents: stack.map((s) => s.selector) });
      last = i + 1;
    } else if (c === ';' && stack.length) {
      last = i + 1;
    }
  }
  return rules;
}

// Only the rule's own declarations: nested blocks are blanked so their declarations are not counted twice.
function ownBody(body) {
  let depth = 0;
  let out = '';
  for (const ch of body) {
    if (ch === '{') depth++;
    out += depth > 0 && ch !== '\n' ? ' ' : ch;
    if (ch === '}') depth--;
  }
  return out;
}

function declarations(body, start) {
  const out = [];
  for (const m of ownBody(body).matchAll(/(^|[;{\s])([a-z-]+)\s*:\s*([^;{}]+)/g)) out.push({ prop: m[2], value: m[3].trim(), index: start + m.index + m[1].length });
  return out;
}

const TIMING = /^(\d*\.?\d+m?s|ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|allow-discrete|normal|[a-z-]+\(.*\))$/;
// A transition segment applies to every property when it names `all` or names no property at all.
function impliesAll(seg) {
  const tokens = seg.replace(/^-webkit-/, '').match(/[a-z-]+\([^)]*\)|[^\s]+/g) || [];
  if (!tokens.length) return false;
  return tokens[0] === 'all' || tokens.every((t) => TIMING.test(t));
}

// Splits a list value on commas that are not inside parentheses.
function splitTop(value) {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (const ch of value) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function durationsMs(value) {
  return [...value.matchAll(/(?<![\w.-])(\d*\.?\d+)(ms|s)\b/g)].map((m) => (m[2] === 's' ? parseFloat(m[1]) * 1000 : parseFloat(m[1])));
}

function auditFile({ file, ext }, findings, state) {
  let raw;
  try {
    raw = fs.readFileSync(file, 'utf8');
  } catch {
    console.error(`motion-audit: cannot read ${file}`);
    state.readError = true;
    return;
  }
  const kind = EXT_CSS.has(ext) ? 'css' : EXT_MARKUP.has(ext) ? 'markup' : 'script';
  const text = stripComments(raw, kind, ext);
  const add = (rule, index, detail, severity = RULES[rule].severity) => {
    const line = lineOf(text, index);
    if (findings.some((f) => f.rule === rule && f.file === file && f.line === line)) return;
    findings.push({ rule, severity, file, line, detail, why: RULES[rule].why, fix: RULES[rule].fix });
  };
  if (REDUCED.test(text)) state.reduced = true;

  for (const { css, offset } of cssRegions(text, ext)) {
    const rules = cssRules(css);
    const keyframes = new Map();
    for (const r of rules) {
      const m = r.selector.match(/^@(?:-webkit-)?keyframes\s+([\w-]+)/);
      if (m) keyframes.set(m[1], r);
    }
    const hasPlayState = /animation-play-state/.test(css) || /animationPlayState|\.pause\(\)/.test(text);
    const hasGate = /@supports\s*\(\s*animation-timeline|\.js[\s.:{>]|html\.js|:root\.js|\.no-js|\[data-js|\.is-visible|\.in-view|\.is-revealed|\.revealed|\.animate-in/.test(css);
    const vtNames = new Map();

    for (const r of rules) {
      const sel = r.selector;
      const inKeyframes = r.parents.some((p) => /^@(?:-webkit-)?keyframes/.test(p));
      const inReduced = [sel, ...r.parents].some((p) => /prefers-reduced-motion\s*:\s*reduce/.test(p));
      for (const d of declarations(r.body, offset + r.start)) {
        const v = d.value.toLowerCase();
        if (/^(-webkit-)?transition(-property)?$/.test(d.prop) || d.prop === 'transition') {
          state.motion = state.motion || { file, index: d.index, text };
          if (d.prop !== 'transition-property' && splitTop(v).some(impliesAll)) add('MA002-transition-all', d.index, `${d.prop}: ${d.value}`);
          if (d.prop === 'transition-property' && /\ball\b/.test(v)) add('MA002-transition-all', d.index, `${d.prop}: ${d.value}`);
          const layout = [...new Set([...v.matchAll(LAYOUT)].map((m) => m[1]))].filter((p) => !(p === 'height' && /interpolate-size|calc-size/.test(css)));
          if (layout.length && !inReduced) add('MA001-layout-property', d.index, `transitions ${layout.join(', ')}`, layout.every((p) => p.startsWith('grid-template')) ? 'low' : undefined);
          if (d.prop === 'transition' && !/progress|scrub|marquee|ticker|loop/.test(sel) && splitTop(v).some((seg) => /\blinear\b(?!\()/.test(seg) && /^(transform|translate|top|left|right|bottom|inset)\b/.test(seg))) add('MA012-linear-spatial', d.index, d.value);
          if (d.prop === 'transition' && !inReduced) {
            const longest = Math.max(0, ...durationsMs(v));
            if (longest > 1000) add('MA014-long-ui-transition', d.index, `${Math.round(longest)}ms`);
          }
        }
        if (/^(-webkit-)?animation(-name)?$/.test(d.prop) && v !== 'none') state.motion = state.motion || { file, index: d.index, text };
        if ((inReduced || /(^|[\s,>+~])\*/.test(sel)) && (d.prop === 'animation-duration' || d.prop === 'transition-duration') && /^0(\.0+)?(s|ms)?(\s*!important)?$/.test(v)) add('MA004-zero-kill-switch', d.index, `${d.prop}: ${d.value}`);
        if (/^(-webkit-)?animation$/.test(d.prop) || d.prop === 'animation-iteration-count') {
          if (/\binfinite\b/.test(v) && !inReduced) {
            if (!hasPlayState && !/spin|load|progress|skeleton|shimmer|busy|pending/.test(v + ' ' + sel)) add('MA005-endless-no-pause', d.index, d.value);
            const durs = d.prop === 'animation' ? durationsMs(v) : durationsMs(r.body.match(/animation-duration\s*:\s*([^;]+)/)?.[1] || '');
            const name = (d.prop === 'animation' ? v.split(/[\s,]+/).find((t) => keyframes.has(t)) : r.body.match(/animation-name\s*:\s*([\w-]+)/)?.[1]) || null;
            const kf = name && keyframes.get(name);
            const changesLight = kf ? /\b(opacity|visibility|background|background-color|color|fill|filter|box-shadow)\s*:/.test(kf.body) : null;
            if (durs.length && durs[0] > 0 && durs[0] < 333 && changesLight !== false) add('MA006-flash-risk', d.index, `${d.value} (${Math.round(durs[0])}ms per cycle${kf ? '' : '; its keyframes are in another file, so check what they change'})`, kf ? undefined : 'medium');
          }
          if (d.prop === 'animation' && /\bease-in\b(?!-out)/.test(v)) {
            const name = v.split(/[\s,]+/).find((t) => keyframes.has(t)) || v.split(/[\s,]+/)[0];
            if (/(^|-)(in|enter|appear|show|reveal|open)(-|$)|fade-?in|slide-?in|zoom-?in/.test(name)) add('MA011-ease-in-entrance', d.index, d.value);
          }
        }
        if (d.prop === 'view-transition-name' && !/^(none|auto|match-element)$/.test(v)) {
          const list = vtNames.get(v) || [];
          list.push({ index: d.index, sel });
          vtNames.set(v, list);
        }
        if (d.prop === 'will-change') {
          const props = v.split(',').map((s) => s.trim()).filter(Boolean);
          if (/^(\*|html|body|:root)$/.test(sel) || props.length >= 3 || props.includes('contents')) add('MA013-broad-will-change', d.index, `${sel} { will-change: ${d.value} }`);
        }
        if (inKeyframes && /^(from|0%)$/.test(sel) && ((d.prop === 'transform' && /scale\(\s*0(\.0+)?\s*[,)]/.test(v)) || (d.prop === 'scale' && /^0(\.0+)?$/.test(v)))) add('MA016-scale-from-zero', d.index, `${d.prop}: ${d.value}`);
        if (inKeyframes && !inReduced) {
          const layout = d.prop.match(/^(width|height|max-height|top|left|right|bottom|margin(?:-[a-z]+)?|padding(?:-[a-z]+)?|font-size)$/);
          if (layout) add('MA001-layout-property', d.index, `keyframes animate ${layout[1]}`);
        }
        if (/:hover/.test(sel) && !r.parents.some((p) => /hover\s*:\s*hover/.test(p)) && /^(transform|translate|scale|rotate)$/.test(d.prop)) add('MA009-unguarded-hover-motion', d.index, `${sel} { ${d.prop}: ${d.value} }`);
        if (!hasGate && /(reveal|animate|aos|fade-?in|scroll-?in|data-animate|data-aos|will-animate)/i.test(sel) && !/(\.is-|\.in-view|\.visible|\.revealed|\.active|\.animated|\.show|\.loaded)/.test(sel) && ((d.prop === 'opacity' && /^0(\.0+)?$/.test(v)) || (d.prop === 'visibility' && v === 'hidden')) && !inKeyframes) add('MA010-hidden-until-script', d.index, `${sel} { ${d.prop}: ${d.value} }`);
      }
    }
    for (const [name, list] of vtNames) {
      const sels = new Set(list.map((x) => x.sel));
      if (sels.size > 1) add('MA007-duplicate-view-transition-name', list[1].index, `"${name}" on ${[...sels].join(' and ')}`);
    }
  }

  if (kind === 'script' || kind === 'markup') {
    for (const m of text.matchAll(/addEventListener\(\s*['"`](scroll|wheel|mousewheel|touchstart|touchmove)['"`]/g)) {
      const tail = text.slice(m.index, m.index + 400);
      const call = tail.slice(0, tail.indexOf(')\n') > 0 ? tail.indexOf(')\n') + 1 : tail.length);
      if (m[1] === 'scroll') {
        if (/\.style\b|\.setProperty\(|transform|translate/.test(tail)) add('MA017-scroll-handler-animation', m.index, 'scroll listener changes styles');
      } else if (!/passive\s*:\s*true/.test(call)) add('MA008-blocking-scroll-listener', m.index, `${m[1]} listener`);
    }
    for (const m of text.matchAll(/setInterval\s*\(/g)) {
      if (/\.style\b|\.setProperty\(|classList\./.test(text.slice(m.index, m.index + 400))) add('MA015-interval-animation', m.index, 'setInterval changes styles');
    }
    for (const m of text.matchAll(/\.animate\(\s*\[|gsap\.(?:to|from|fromTo|timeline)\(|<motion\.|useAnimate|useSpring\(|animate=\{/g)) state.motion = state.motion || { file, index: m.index, text };
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) usage(0);
  if (args.includes('--list')) {
    for (const [id, r] of Object.entries(RULES)) console.log(`${r.severity.toUpperCase().padEnd(7)}${id}\n       ${r.why}\n       Fix: ${r.fix}`);
    return;
  }
  const json = args.includes('--json');
  const brief = args.includes('--brief');
  const fi = args.indexOf('--fail-on');
  const failOn = fi > -1 ? args[fi + 1] : 'high';
  if (!SEV[failOn]) usage(2);
  const targets = args.filter((a, i) => !a.startsWith('--') && !(fi > -1 && i === fi + 1));
  if (!targets.length) usage(2);

  const files = [];
  for (const t of targets) collect(t, files);
  const findings = [];
  const state = { reduced: false, motion: null, readError: false };
  for (const f of files) auditFile(f, findings, state);
  if (state.motion && !state.reduced) {
    findings.push({ rule: 'MA003-no-reduced-motion', severity: 'high', file: state.motion.file, line: lineOf(state.motion.text, state.motion.index), detail: 'first motion found here', why: RULES['MA003-no-reduced-motion'].why, fix: RULES['MA003-no-reduced-motion'].fix });
  }
  findings.sort((a, b) => SEV[b.severity] - SEV[a.severity] || a.file.localeCompare(b.file) || a.line - b.line);

  const counts = { high: 0, medium: 0, low: 0 };
  for (const f of findings) counts[f.severity]++;
  if (json) {
    console.log(JSON.stringify({ files: files.length, counts, findings }, null, 2));
  } else {
    // Text from scanned files may carry terminal escape sequences; strip control characters before printing.
    const safe = (t) => String(t).replace(/[\x00-\x08\x0b-\x1f\x7f\x9b]/g, '');
    for (const f of findings) console.log(brief ? `${f.severity.toUpperCase().padEnd(7)}${f.rule.padEnd(38)}${safe(f.file)}:${f.line}` : `${f.severity.toUpperCase().padEnd(7)}${f.rule.padEnd(38)}${safe(f.file)}:${f.line}\n       ${safe(f.detail)}\n       ${f.why}\n       Fix: ${f.fix}\n`);
    console.log(`motion-audit: ${files.length} file(s), ${findings.length} finding(s): ${counts.high} high, ${counts.medium} medium, ${counts.low} low. Static checks only; review the motion moving, with reduced motion on, before calling it done.`);
  }
  if (state.readError || process.exitCode === 2) process.exitCode = 2;
  else if (findings.some((f) => SEV[f.severity] >= SEV[failOn])) process.exitCode = 1;
}

main();
