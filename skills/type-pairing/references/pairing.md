# Pairing: principles and scoring

A pairing works when every role has one job and the faces disagree about one thing only. A display face carries voice at large sizes. A body face carries reading at small sizes for a long time. A mono face carries code, data and tabular figures. Pairing is choosing that one disagreement on purpose.

## Contents
1. Principles
2. The compatibility matrix
3. How `pairScore` adds up
4. How `suggest` ranks
5. Reading a score

---

## 1. Principles

1. **Contrast of role, not of everything.** Pair faces that differ in structure (serif against sans, high contrast against monoline, condensed against normal width) and agree in proportion, x-height and mood. Two faces that differ in five ways look like an accident.
2. **Never two of a kind from different families.** Two geometric sans from different designers, or two transitional serifs, are too alike to contrast and too different to match. The reader sees a mistake. Either use one family in both roles, or change the class of one role.
3. **Superfamilies first.** Members of one superfamily (IBM Plex Sans, Serif and Mono; Source Sans, Serif and Code; Noto Sans and Noto Serif; Merriweather and Merriweather Sans; Fira Sans and Fira Mono) share skeleton, metrics and intent. They pair cleanly and extend to other scripts. A shared designer earns a smaller bonus for the same reason: one hand, one set of proportions.
4. **The body face does the hard work.** It needs at least four weights (regular, italic or a second roman, medium or semibold, bold), ideally a true italic, open counters and a moderate x-height. It is never a display, script, handwriting, blackletter or glyphic face, and never a hairline didone without an optical-size axis.
5. **Every requested script is set by a real font.** The face that sets a script must contain it, or a matched partner must be named: Anek Latin with Anek Devanagari, IBM Plex Sans with IBM Plex Sans Devanagari, Noto Sans with Noto Sans Tamil. A system fallback is a last resort, and the direction must say so.
6. **Defaults are not decisions.** Inter, Roboto, Poppins, Montserrat, Open Sans, Lato and Space Grotesk are well made and everywhere. Chosen by default they make work look generic, so they carry a penalty and a warning. When a brand requires one, it is the brand's face and the penalty is lifted.
7. **A brand font is kept.** The brand core wins. Find companions for the brand's face; never swap it for something you like more (`brand-fonts.md`).
8. **Licence is part of the choice.** A face you cannot self-host, embed in an app or use after a subscription ends is a constraint on the product, so say it in the direction (`sources.md`).

## 2. The compatibility matrix

`MATRIX` in `scripts/type-pair.mjs` scores each pair of classes from 0 to 100 for use in contrasting roles. It is symmetric and it is design judgement, written down so it can be argued with. The anchors:

| Pair | Score | Why |
|---|---|---|
| old-style serif + humanist sans | 90 | Both come from the pen; the sans is the serif's skeleton without serifs |
| geometric sans + didone, neo-grotesque + didone | 85 | The fashion and editorial classic: cool monoline against hairline contrast |
| transitional serif + grotesque or neo-grotesque | 85 | The newspaper pairing: rational serif, rational sans |
| condensed sans + transitional serif | 75 | Width contrast for headlines over calm text |
| any text face + mono | 70 to 75 | Mono is a utility role; it rarely clashes |
| two serifs of different classes | 40 to 55 | Workable in editorial work, with care |
| two sans of different classes | 30 to 50 | Usually too close; grotesque + neo-grotesque is 30 |
| same class | 5 to 25 | Low on purpose: see principle 2 |
| display, script or blackletter with each other | 5 to 15 | Two voices shouting |

The `display` class covers decorative faces that fit no other class; `script` covers formal scripts and handwriting.

## 3. How `pairScore` adds up

`pairScore(a, b, {roleA, roleB, scripts, brand})` starts from the matrix value for the two classes and adjusts:

| Rule | Change |
|---|---|
| Same family in both roles | Base is 55 instead of the matrix |
| Same class, different families, not one superfamily | −20 and a warning |
| Same superfamily | +15 |
| Shared designer (and not one superfamily) | +8 |
| Body face is display, script, handwriting, blackletter or glyphic | −40 and a warning |
| Body face is a didone or a Display/Headline cut with no `opsz` axis | −15 and a warning |
| Body face is monospaced | −10 and a warning |
| Body face has fewer than 4 weights | −15 and a warning; 6 or more weights +3 |
| Body face has no true italic | −6 and a warning |
| Body face is variable on weight | +2 |
| A requested script is set by a matched partner | −3 per face, partner named |
| A requested script falls back to an unmatched face | −12 for body, −6 for display, with a warning |
| Nothing covers a requested script | −25 and a warning |
| An overused face not required by a brand | −10 and a warning |
| A paid or non-open licence | A warning that names the licence's limits and, for paid faces, the closest free relatives |
| A class inferred rather than curated | A warning to check it by eye |

The score is clamped to 0 to 100. When no roles are given, the more display-like face (by class, then category) takes the display role, and ties go by name, so `pairScore(a, b)` always equals `pairScore(b, a)`. With roles given, `pairScore(a, b, {roleA: 'display', roleB: 'body'})` equals `pairScore(b, a, {roleA: 'body', roleB: 'display'})`.

## 4. How `suggest` ranks

`suggest()` builds a display pool and a body pool (curated faces plus the 300 most popular Google families that pass the `free` and `sources` filters), with faces favoured when they suit the brief, cover a requested script or are named by a style. It scores every display and body pair with `pairScore`, then adds +8 for each face a style names for that role and +4 for each face whose class the brief favours. It keeps any one face to two appearances, so the list shows real alternatives. With an `anchor`, every pairing contains the anchor. With `mono` in the roles, or a brief about code or products, it adds a mono face, preferring one from the body or display face's superfamily.

The default is free faces from any source. `free: false` gives only paid faces, and every paid face carries its free relatives. `free: 'any'` mixes them.

## 5. Reading a score

- **85 and above:** a sound pairing; the reasons say why.
- **70 to 84:** workable; read the warnings, they usually name one fixable thing (a missing italic, a fallback script).
- **50 to 69:** a tension pairing; use it only if the brief wants that tension, and say so.
- **Below 50:** a mistake, or a single-family system that needs size and weight to do the work.

A score is a filter, not a verdict. Set real text in both faces at real sizes before deciding: a paragraph, a heading, a caption, a table, and every script you need.
