---
name: color-palette
description: "Build, check and hand off colour palettes for any interface, brand, illustration, deck or print work, from a design style, a brand guide or a few colours. Use whenever someone asks for a palette, colour scheme, brand colours, dark mode, tints and shades, a colour ramp, design tokens for colour, \"is this accessible?\", \"what goes with this colour?\", \"make it feel warmer\", or when a brand's colours must become a working UI palette. Keeps a brand's colours exactly and derives everything else: ground, surface, ink, muted text, lines, accent for text, for UI and for buttons, secondary and the four signal colours, in light and dark, each checked against WCAG 2.2 (with APCA as guidance) and simulated for protan, deutan and tritan colour vision. Exports CSS custom properties and Design Tokens (DTCG). Works with the design-styles atlas (a style's colours become a full palette) and type-pairing. Ships a read-only tool, scripts/palette.mjs, with no dependencies."
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Colour palette

A palette is a set of decisions about roles, not a row of pretty swatches. Ground, ink, accent: which colour holds the page, which one carries the words, which one asks for attention, and how much of each. Josef Albers showed that a colour changes with its neighbours, its ground and its quantity, so a palette is only judged in use: text on its ground, a button on its page, a chart's series beside each other, in light and in dark.

This skill gives the agent:
1. **A method** for building a palette from a purpose, a style or a brand, and for spending colour well (`references/method.md`).
2. **A tool**, `scripts/palette.mjs`, that turns a style, a brand or loose colours into a full role palette in light and dark, with ramps, contrast checks, colour-vision checks and CSS or token output.
3. **The standards** it is judged by: contrast (`references/contrast.md`), dark mode (`references/dark-mode.md`), colour vision (`references/color-vision.md`), and working with a brand's own colours (`references/brand-colours.md`). What the people who shape colour practice say, and where they disagree, is in `references/voices.md`.

## The non-negotiables

1. **Roles before swatches.** Every colour gets a job: ground, surface, ink, muted, line, accent, secondary or a signal. A colour without a job is decoration and goes to illustration, not the interface.
2. **The brand core is kept exactly.** A brand's colours appear as given; anything the brand lacks is derived from them. When a brand colour fails contrast as text, it stays for fills and marks, and a text-safe variant is derived and named. Nothing from the brand is discarded.
3. **Contrast is measured, never eyeballed.** Body text 4.5:1 at least (7:1 is better), large text 3:1, UI parts and focus rings 3:1 (WCAG 2.2, 1.4.3 and 1.4.11). Judge the rounded hex that ships.
4. **Colour never carries meaning alone.** Success, warning, danger and info come with an icon, a label or a pattern, because a red and a green can look the same to one reader in twelve men.
5. **Dark mode is designed, not inverted.** Ground and ink swap ends, keep their hues, and the accent is re-checked against the dark ground.
6. **Spend the accent.** It works because it is scarce: about a tenth of the area, on what matters. Raise its area only when the style asks for loud (pop art, Memphis, Y2K) and say so.
7. **Perceptual, not mathematical.** Ramps and mixes are made in OKLCH/OKLab, so equal steps look equal and a yellow ramp does not fall off a cliff.

## Workflow

### 1. Find the anchors
From a **style**: `palette from-style <id>`; the atlas entry already names its ground, ink and accent.
From a **brand**: read the guide (any format; see design-styles' `references/brand-intake.md`), write `brand.json`, then `palette from-brand brand.json`.
From **loose colours**: `palette from-hex "#F6F1E7" "#1D2B3A" "#C4552B"`; the tool picks the lightest calm colour as ground, the darkest as ink and the most chromatic as accent. Override with `--ground`, `--ink`, `--accent`, `--secondary`.

### 2. Build and check
The tool returns the light and dark role sets, an 11-step ramp for the accent (and secondary), neutrals mixed from the ground and ink so they keep the palette's temperature, a contrast table and colour-vision notes. Read every note: each one is a decision the tool made for you and why.

### 3. Spend it
Decide proportions for the medium (`references/method.md`): how much ground, how much accent, where the secondary appears, what charts use. For data, pick series colours from the ramps at the same lightness and check them with `palette cvd`.

### 4. Hand off
`--css` for custom properties in the light, dark-by-preference and dark-by-toggle pattern; `--tokens` for Design Tokens (DTCG) that Figma (Tokens Studio, variables), Style Dictionary and the `design-system` skill read.

## Output: a colour direction

```
Palette: <name> (from <style | brand | colours>)
Roles, light: ground, surface, ink, muted, line, accent, accent-ink, accent-ui, accent-button, on-accent, secondary, success, warning, danger, info
Roles, dark: the same roles
Proportions: <ground / accent / secondary shares, and where the accent is allowed>
Checks: <every pair and ratio; anything that needed a derived variant, and why>
Colour vision: <pairs that collapse, and the non-colour cue that carries them>
Brand: <colours kept exactly; colours kept but moved to illustration or charts>
Tokens: <CSS or DTCG block>
```

## The tool

`scripts/palette.mjs` needs Node 18 or later and nothing else. It reads `../design-styles/data/styles/ (index.json, then the <family>-<n>.json file it names)` when that skill is available beside it, and the files you name; it writes only to stdout. No network.

| Command | Does |
|---|---|
| `from-style <id>` | A full palette from a design-styles entry |
| `from-hex <colours...>` or `--ground --ink --accent [--secondary]` | A palette from loose colours |
| `from-brand <brand.json>` | Keeps the brand's colours, derives the rest |
| `check <fg> <bg>` | WCAG ratio, APCA Lc, and which thresholds it passes |
| `ramp <colour>` | An 11-step OKLCH ramp that contains the colour exactly |
| `cvd <colours...>` | The colours as protan, deutan and tritan readers see them, and which pairs collapse |

Add `--json`, `--css` or `--tokens` to any palette command. Errors carry a code (`PALETTE_E_COLOR`, `PALETTE_E_ARG`, `PALETTE_E_ANCHORS`, `PALETTE_E_BRAND`, `PALETTE_E_STYLE`, `PALETTE_E_STYLES`), a message and what to do.

## Works with

- **design-styles**: a style's colours become a full palette; `brand-weave` uses this tool to keep a brand's colours while a style decides how they are spent.
- **type-pairing**: the type direction sits on the same ground and ink; check heading colours there too.
- **design-system**: the `--tokens` output is its colour layer.
