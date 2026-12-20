---
name: type-pairing
description: Choose and justify typefaces for any design work, from a merged library of about 2,250 families (Google Fonts, Fontshare, Fontsource, Adobe Fonts, foundries) with curated classes, scripts, weights, axes and licences. Use whenever someone asks for a font pairing or typography system, says "what font goes with X?", "is this pairing any good?", "our brand font is X", "find a free alternative to Helvetica or Gotham", needs Hindi, Devanagari, Tamil, Bengali, Arabic, Urdu, CJK or Thai type, a type scale, fluid clamp() sizes, display, body and mono faces, a CSS font stack, or licence advice (OFL, Fontshare ITF-FFL, Adobe Fonts, commercial). Keeps a brand's own font and finds companions, names matched script partners, warns about over-used defaults such as Inter, Roboto and Poppins, and works with design-styles and color-palette. Ships a read-only tool, scripts/type-pair.mjs, with no dependencies.
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Type pairing

A type direction is a few decisions made for reasons: which face speaks at large sizes, which one carries reading, which one sets code and figures, how they cover every script the work needs, and how big each level is. This skill makes those decisions explicit and checkable.

It gives the agent three things:
1. **A library.** `data/typefaces/ (one file per name range, see its README.md)`: about 2,250 families from Google Fonts, Fontshare, Fontsource, Adobe Fonts and foundries, each with a class, category, scripts, weights, italic, variable axes, designers, popularity, source, licence, a free flag and a URL. Paid faces carry their closest free relatives.
2. **A method.** Pairing principles, a class compatibility matrix, script-by-script guidance and scale rules, in `references/`.
3. **A tool.** `scripts/type-pair.mjs` pairs, checks, finds, scales and explains, from the command line or as an imported module.

## The non-negotiables

1. **Roles before faces.** Name what display, body and mono must each do, at what sizes, in which scripts and on which platforms, before naming a face.
2. **The brand core wins.** A brand's own face is kept in the role its guide gives it. Find companions for it; never replace it. The style adapts to the brand, not the other way round (`references/brand-fonts.md`).
3. **One disagreement.** Pair faces that contrast in one way (structure, contrast or width) and agree in proportion and mood. Never two faces of the same class from different families.
4. **The body face earns its place.** At least four weights, ideally a true italic, never a display, script, handwriting, blackletter or glyphic face, never a hairline didone without an optical-size axis.
5. **Every script is set by a real font.** Each requested script is covered by the face that sets it, or a matched partner is named (Anek Latin with Anek Devanagari). Fallbacks are stated, never hidden (`references/scripts.md`).
6. **Defaults are not decisions.** Inter, Roboto, Poppins, Montserrat, Open Sans, Lato and Space Grotesk are penalised when chosen by default, and allowed when a brand requires them.
7. **Licence is part of the choice.** Say whether each face can be self-hosted, embedded in an app or used after a subscription ends. Paid faces always come with their closest free relative (`references/sources.md`).
8. **Show the reasoning.** Every direction states why each face fits, what it covers, and what to watch.

## Method

1. **Read the brief.** Purpose, audience, languages and scripts, platforms (web, app, print), the brand's existing fonts and licences, budget (free only, Adobe Fonts subscription, retail licences), and the content (long reading, data, code, headlines).
2. **Fix the anchors.** Brand fonts first. Then any faces a chosen style from `design-styles` names: `for-style <id>` brings them in as candidates, translating paid names to free relatives when the brief is free-only.
3. **Shortlist.** `suggest --brief "..." --script ...` or `pair <brand font>`. Read the reasons and warnings, not only the scores.
4. **Check the finalists.** `check <a> <b> --script ...` for each, and `info <family>` for weights, axes, scripts and licence.
5. **Scale.** `scale` with a ratio that fits the density (`references/scale.md`); add `--max-base` and `--max-ratio` for fluid `clamp()` sizes.
6. **Set real text.** Headings, a paragraph, a caption, a table, a code block, in every script, at real sizes. Adjust the size of script partners until a mixed sentence reads as one voice.
7. **Write the direction** in the format below.

## Output: a type direction

```
Type direction: <short name, e.g. "Editorial Hindi, warm and exact">
Display: <family> (<class>; source; licence) - why it fits, weights used, any optical size or width axis
Body: <family> (<class>; source; licence) - why it fits, weights, italic, variable axes
Mono: <family or none> - for code, data, tabular figures
Scripts: <script: face that sets it, or matched partner; size adjustment if any>
Weights: <the weights actually loaded, per face>
Scale: <base, ratio, steps with sizes and line heights; clamp() values if fluid>
Measure: <line length target>
CSS: <font-family stacks per role, with partners and fallbacks>
Licence: <what each licence allows; free relatives for any paid face>
Reasons: <the two or three reasons the pairing works>
Warnings: <what to watch: missing italic, fallback scripts, over-used faces, licence limits>
```

## The tool

`scripts/type-pair.mjs` needs Node 18 or later and nothing else. It only reads files in `data/` and, for `for-style`, `../../design-styles/data/styles/ (index.json, then the <family>-<n>.json file it names)`: no network, no writes, no child processes. Add `--json` to any command.

| Command | Does |
|---|---|
| `pair <family> [--role display\|body] [--script devanagari,tamil] [--mono]` | Keeps the family and ranks companions for it |
| `check <a> <b> [--roles display,body] [--script ...]` | Scores one pairing, with reasons, warnings and script partners |
| `suggest [--brief "text"] [--style <id>] [--script ...] [--mono] [--avoid a,b]` | Ranked pairings for a brief, a style or both |
| `for-style <style-id>` | A design-styles style's typefaces, resolved to library families, with suggestions |
| `find [--class x] [--script y] [--min-weights n] [--italic] [--category c]` | Lists families that match |
| `scale [--base 16] [--ratio 1.25\|major-third] [--steps -2..6] [--max-base 20 --max-ratio 1.333]` | A modular scale with line heights, and fluid `clamp()` values |
| `info <family>` | One family in full: class, scripts, weights, axes, licence, partners, CSS stack, free relatives |

Filters on `pair`, `suggest`, `for-style` and `find`: `--free` (free faces only; the default for suggestions), `--paid` (paid only, each with its free relatives), `--any` (both), `--source google,fontshare,fontsource,adobe,foundry`, `--brand <list>` (faces a brand requires, exempt from the over-used penalty).

Errors carry a stable code, a plain message and a detail line, on stderr (as JSON with `--json`): `TYPE_E_FAMILY` (unknown family), `TYPE_E_STYLE` (unknown style), `TYPE_E_DATA` (missing or unreadable data, including an absent design-styles skill), `TYPE_E_USAGE` (a bad argument or command; exit code 2).

### As a module

```js
import { load, classify, pairScore, suggest, scale, forStyle } from './scripts/type-pair.mjs';
load();                                    // { faces, byName, classes, commercial }
classify('Gotham');                        // a face record, a commercial mapping (with free_alternatives), or null
pairScore('Fraunces', 'Source Sans 3', { roleA: 'display', roleB: 'body', scripts: ['devanagari'] });
                                           // { score 0..100, reasons[], warnings[], roles, partners[] }
suggest({ anchor: 'Söhne', scripts: ['hindi'], free: true, sources: ['google', 'fontshare'], limit: 5 });
                                           // [{ display, body, mono?, score, reasons, warnings, partners, relatives?, css }]
scale({ base: 16, ratio: 1.25, steps: '-2..6', maxBase: 19, maxRatio: 1.333 });
forStyle('art-deco');                      // { style, typefaces, candidates, suggestions }
```

`suggest` also takes `style`, `brief`, `roles` (add `'mono'`), `role` (the anchor's role), `avoid`, `brand` and `free: true | false | 'any'`. Further exports: `cssStack`, `findPartner`, `expandScripts`, `readBrief`, `info`, `find`, `MATRIX`, `CLASSES`, `OVERUSED`, `LICENCE_NOTES`.

## Links to other skills

- **design-styles.** A style's `values.typefaces` come in as candidates through `for-style <id>` or `suggest({ style })`: faces it names for a role get a bonus for that role, and paid names are translated to their free relatives when the brief is free-only. The design-styles brand connector imports this module directly.
- **color-palette.** Type and colour are decided together: thin weights and hairline didones need darker text colours to pass contrast, and display faces at large sizes can carry lighter or brighter colours. Hand the chosen weights and sizes to color-palette when checking contrast pairs.
- **Brand guides.** When a brand guide names fonts, those are the anchors: run `pair` on them, keep them in every direction, and let the style change only the companions, scale and setting.

## Reference files

| File | Read when |
|---|---|
| `references/pairing.md` | Choosing or judging a pairing; how the score adds up |
| `references/classification.md` | What each class means; changing a class |
| `references/scripts.md` | Any work beyond Latin: Devanagari and other Indic scripts, CJK, Arabic, Thai; fallback stacks |
| `references/scale.md` | Sizes, ratios, fluid `clamp()`, line height, line length |
| `references/brand-fonts.md` | A brand's own or commercial fonts, licences, web fallbacks, missing scripts |
| `references/sources.md` | Where faces come from, their licences, how to load or self-host them |

## Data, and what is judgement

- `data/typefaces/ (one file per name range, see its README.md)` is built by `scripts/build-typefaces.mjs` from public snapshots of Google Fonts, Fontshare and Fontsource (fetched 2026-11-29; the raw snapshots are not committed), merged with the hand-curated files below. Facts such as scripts, weights, axes and designers come from the snapshots as published.
- **Curated classes are design judgement.** `data/classes.json` assigns a class by hand to about 600 free families (the 300 most popular Google families, every library family that design-styles names, key Indic, CJK and Arabic families, and notable Fontshare and Fontsource families). Every other family's class is inferred from its category and name and has no `curated` flag; the tool warns when it relies on one.
- **Curated faces are judgement.** `data/curated-faces.json` lists 61 Adobe Fonts families and 83 foundry families (Klim, Grilli Type, Commercial Type, Dinamo, Pangram Pangram, Typotheque, Monotype and Linotype, Hoefler&Co, ITF retail, Velvetyne, Collletttivo), with class, scripts, licence and a note. Their weights are not recorded; confirm them, and script coverage, on the foundry's site before licensing.
- **Free relatives are judgement.** `data/commercial-alternatives.json` maps about 200 paid, system and unlisted faces to the closest free families by build and feel, never exact matches. Every relative exists in the library and is free; the build and the tests check that.
- **The compatibility matrix and the scoring weights are judgement,** written down in `references/pairing.md` so they can be argued with.
- Licence notes are a practical summary, not legal advice: read the licence that ships with the font.
