// Figma Plugin API script: builds variable collections (with Light/Dark and density modes), aliases, text styles and
// effect styles from `ds tokens --format figma`. Run it through the Figma connector (use_figma) or as a development
// plugin. Paste the JSON output into FIGMA_TOKENS. Re-running creates new collections; delete old ones first.
const FIGMA_TOKENS = /* paste ds tokens --format figma here */ { collections: [], textStyles: [], effectStyles: [] };

async function build(T) {
  const byName = new Map();
  const pending = [];
  // 1. Create every variable first, with its own resolved type, so aliases can point anywhere.
  for (const c of T.collections) {
    if (!c.variables.length) continue;
    const col = figma.variables.createVariableCollection(c.name);
    col.renameMode(col.modes[0].modeId, c.modes[0]);
    const modeIds = [col.modes[0].modeId, ...c.modes.slice(1).map((m) => col.addMode(m))];
    for (const v of c.variables) {
      const variable = figma.variables.createVariable(v.name, col, v.type);
      byName.set(v.name, variable);
      c.modes.forEach((m, i) => pending.push({ variable, modeId: modeIds[i], value: v.values[m] }));
    }
  }
  // 2. Set values; aliases resolve by variable name.
  const problems = [];
  for (const { variable, modeId, value } of pending) {
    if (value && typeof value === 'object' && 'alias' in value) {
      const target = byName.get(value.alias);
      if (!target) { problems.push(`${variable.name}: no variable ${value.alias}`); continue; }
      if (target.resolvedType !== variable.resolvedType) { problems.push(`${variable.name}: type ${variable.resolvedType} cannot alias ${target.resolvedType}`); continue; }
      variable.setValueForMode(modeId, figma.variables.createVariableAlias(target));
    } else if (variable.resolvedType === 'FLOAT') variable.setValueForMode(modeId, Number(value));
    else variable.setValueForMode(modeId, value);
  }
  // 3. Text styles. Fonts must be loaded first; a style name that the font lacks falls back to Regular.
  for (const s of T.textStyles || []) {
    if (!figma.createTextStyle) break;
    const style = figma.createTextStyle();
    style.name = `Text/${s.name}`;
    const weightName = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }[s.fontWeight] || 'Regular';
    let fontName = { family: s.fontFamily, style: weightName };
    try { await figma.loadFontAsync(fontName); } catch { fontName = { family: s.fontFamily, style: 'Regular' }; try { await figma.loadFontAsync(fontName); } catch { problems.push(`text style ${s.name}: font ${s.fontFamily} is not available in this file`); continue; } }
    style.fontName = fontName;
    style.fontSize = s.fontSize;
    style.lineHeight = { unit: 'PERCENT', value: s.lineHeightPercent };
    style.letterSpacing = { unit: 'PIXELS', value: s.letterSpacingPx };
    const size = byName.get(String(s.binds?.fontSize || '').replace(/[{}]/g, '').replace(/\./g, '/'));
    if (size && style.setBoundVariable) style.setBoundVariable('fontSize', size);
  }
  // 4. Effect styles for elevation (transparent shadows in borders-elevation systems are skipped).
  for (const e of T.effectStyles || []) {
    if (!figma.createEffectStyle || !e.shadow || e.shadow.a === 0) continue;
    const style = figma.createEffectStyle();
    style.name = `Elevation/${e.name}`;
    style.effects = [{ type: 'DROP_SHADOW', color: { r: e.shadow.r, g: e.shadow.g, b: e.shadow.b, a: e.shadow.a }, offset: { x: e.shadow.x, y: e.shadow.y }, radius: e.shadow.blur, spread: e.shadow.spread, visible: true, blendMode: 'NORMAL' }];
  }
  figma.notify(`Created ${byName.size} variables${problems.length ? `; ${problems.length} problem(s), see the console` : ''}`);
  if (problems.length) console.log(problems.join('\n'));
}

build(FIGMA_TOKENS);
