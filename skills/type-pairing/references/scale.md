# Type scales, fluid sizing and line length

## Modular scales

A modular scale multiplies a base size by a ratio, step by step: step 0 is the body size, step 1 is base × ratio, step −1 is base ÷ ratio. Choosing a ratio is choosing how loud the hierarchy is.

| Ratio | Name | Use |
|---|---|---|
| 1.067 | minor second | Dense tools, data tables |
| 1.125 | major second | Product UI, dashboards |
| 1.2 | minor third | General interfaces, documentation |
| 1.25 | major third | Marketing sites, light editorial |
| 1.333 | perfect fourth | Editorial, long-form reading with strong headings |
| 1.414 | augmented fourth | Expressive editorial |
| 1.5 | perfect fifth | Posters, landing pages, few levels |
| 1.618 | golden | Very few levels, big contrast |

```
node scripts/type-pair.mjs scale --base 16 --ratio major-third --steps -2..6
```

- Use as few steps as the content needs; most interfaces need five or six sizes.
- A large ratio on a small screen makes headings too big. Use a smaller ratio on mobile and a larger one on desktop, which is what fluid sizing does.
- Round to whole or half pixels in a design file; keep the exact rem values in code.
- Line height falls as size rises: about 1.5 for body, 1.3 for subheads, 1.1 to 1.2 for large headings. The tool suggests a value for each step. Scripts with tall marks need more (`scripts.md`).
- Display sizes usually want slightly tighter letter-spacing; all-caps labels want 5 to 10 per cent more. Never track Devanagari or Arabic.

## Fluid sizing with clamp()

A fluid step grows from a minimum size at a small viewport to a maximum size at a large one:

```
size = clamp(min, intercept + slope × 100vw, max)
slope = (max − min) / (maxViewport − minViewport)
intercept = min − slope × minViewport
```

Give the tool a minimum scale (`--base`, `--ratio`) and a maximum scale (`--max-base`, `--max-ratio`); it writes the `clamp()` for every step, in rem, between 360px and 1280px viewports by default:

```
node scripts/type-pair.mjs scale --base 16 --ratio 1.2 --max-base 19 --max-ratio 1.333 --steps -1..5
```

- **Keep a rem term in the middle value.** A size in pure `vw` does not grow when the reader zooms text, which fails WCAG 1.4.4 (Resize Text). `intercept rem + slope vw` keeps zoom working.
- Use rem, never px, for the bounds, so user font-size settings apply. The tool assumes the browser default of 16px for 1rem; never set the root font size in px.
- Body text can stay fixed (or grow only slightly) while headings grow a lot.

## Line length

- Body text reads best at about 45 to 75 characters per line; 60 to 70 is a good target. Set it with `max-width: 65ch` on the text column, not on the page.
- Captions, sidebars and cards: 30 to 45 characters.
- Long lines need more line height; short lines need less.
- Wide scripts (Tamil, Malayalam) and CJK fit fewer words per line: check measure in each language rather than reusing the Latin setting.
- Justified text needs hyphenation (`hyphens: auto` with a correct `lang`) or it opens rivers; ragged right is safer on screens.

## Minimums

- Body text on the web at 16px or more; 14px only for secondary UI text in a face with a large x-height.
- Never below 12px for anything people must read.
- Check contrast at every size: thin weights and hairline didones need darker colours to pass.
