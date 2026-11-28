# Building and spending a palette

## Start from the job

Before choosing a single colour, write down:
- what the work must do;
- where it is seen: a phone in sunlight, a projector, newsprint, a dark dashboard at 2 a.m.;
- how long it must last: a campaign for weeks, a product system for years;
- what is fixed already: a brand's colours, a client's sector conventions, a regulator's rules for warnings.

A finance product leans on calm, trusted grounds and saves red for loss. A children's product can afford more hues, but still needs one clear action colour.

## The roles

| Role | Job | Rule of thumb |
|---|---|---|
| ground | the page | Most of the area. Calm: low chroma, very light or very dark. |
| surface | cards, panels, sheets | A small step from the ground. Some systems use a slightly lighter surface; others use the ground with a line. |
| ink | body text | 4.5:1 minimum on ground and surface; aim for 7:1. Near-black of the ground's hue reads softer than pure black. |
| muted | secondary text, captions | 4.5:1 still. Muted is not faint. |
| line | dividers, hairlines | Decorative lines may be faint. Input borders and anything a user must find need 3:1: use muted for those. |
| accent | the brand's voice, highlights, fills | Scarce, about a tenth of the area. |
| accent-ink | links and accent-coloured text | The accent darkened (or lightened on dark) until it reaches 4.5:1. |
| accent-ui | focus rings, icons, toggles, selected states | 3:1 against what is around it. |
| accent-button | the fill of primary buttons | Its label (on-accent) must reach 4.5:1 on it. |
| secondary | a second hue for variety, illustration or a second action family | Optional. Never compete with the accent for the same job. |
| success, warning, danger, info | status | Text-safe on the ground, and always paired with an icon or word. |

## Proportions

The old interior-design rule of 60/30/10 (dominant, secondary, accent) is a useful start, not a law.

Quiet styles such as Swiss, Japandi, Ma and Shibui go nearer 85/10/5. Loud ones such as Memphis, pop art, Y2K and Bollywood hoardings can run 40/30/30, provided text keeps its contrast.

Write the shares into the direction, so the next person keeps them.

## From a style

The atlas gives each style its ground, ink and accent, and often a secondary and a signal colour, with names and contrast notes. `palette from-style <id>` turns them into the full role set. Then read the style's `visual.palette`, `proportions` and `cliches`: the style tells you how colour is spent (gold leaf as a whole ground in Rinpa, a single red in Swiss posters) as well as which colours.

## From loose colours

The tool picks:
- the ground: the lightest colour with little chroma;
- the ink: the darkest colour;
- the accent: the most chromatic colour that is not a signal.

Override any of them. If two colours compete for the accent, test both against the ground and pick the one with a clear job.

## Neutrals

Neutrals are mixed from the palette's own ground and ink in OKLab, so a warm palette gets warm greys and a cool palette cool greys. Greys with a trace of the palette's own hue look intentional; pure mid-grey on a tinted ground looks like a mistake.

## Ramps

Each ramp has 11 steps from 50 to 950 on a fixed lightness scale, so steps of different hues line up (a 600 green and a 600 red are equally dark). The step closest to the seed is the seed itself. Use:
- the light steps (50 to 200) for tinted backgrounds;
- the middle steps (400 to 600) for fills;
- the dark steps (700 to 950) for text on tints and for dark-mode surfaces.

## Data visualisation

- **Categories:** pick series colours at the same lightness step from different hue ramps, then run `palette cvd` on the set. If two series collapse for a colour-vision type, separate them by lightness or add direct labels.
- **Sequences:** use one ramp from light to dark.
- **Diverging scales:** use two ramps that meet at a neutral.

Never use the danger red as an ordinary series colour.

## Checking a palette in use

Numbers are necessary but not enough. Before handing off, look at:
- body text on every surface;
- a primary button in its rest, hover, focus and disabled states;
- a chart;
- an error message;
- the dark theme.

Albers' lesson is that a colour shifts with its neighbours, so check the accent where it actually sits.
