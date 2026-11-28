// The `kosha list` screen as styled segments, shared by the CLI (ANSI colours) and the README terminal picture (SVG).
// Each line is an array of [style, text] pairs; style is one of plain, bold, dim, ok, warn.

export function firstSentence(s, max) {
  const one = (s.match(/^(.+?[.!?])(\s|$)/) || [, s])[1];
  if (one.length <= max) return one;
  const cut = one.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:(/-]+$/, '') + '…';
}

export const NAME_COL = 50;

export function listLines(cat, layers, stateFor, width, where) {
  const lines = [];
  lines.push([['bold', 'kosha'], ['plain', ` ${cat.kosha}  `], ['dim', `${cat.skills.length} skills in ${cat.layers.length} layers`]]);
  lines.push([]);
  for (const l of layers) {
    lines.push([['bold', l.label], ['plain', '  '], ['dim', `${l.sanskrit}, ${l.gloss}`]]);
    for (const n of l.skills) {
      const s = cat.skills.find((x) => x.name === n);
      const st = stateFor(n);
      const mark = st === 'current' ? ['ok', '●'] : st === 'available' ? ['dim', '·'] : ['warn', '↑'];
      lines.push([['plain', '  '], mark, ['plain', ' ' + n.padEnd(NAME_COL)], ['dim', firstSentence(s.description, Math.max(20, width - NAME_COL - 5))]]);
    }
    lines.push([]);
  }
  lines.push([['dim', `● installed in ${where}   ↑ update available or edited   · not installed`]]);
  lines.push([['dim', 'Install one: kosha add <skill>    a layer: kosha add --layer <id>    all: kosha add --all']]);
  return lines;
}
