# Working with a brand's colours

The rule across Kosha: **the brand core wins, and the style adapts.**

## What "kept exactly" means

- **Logos, brand marks and hero moments** use the brand's colours exactly as specified.
- **Every brand colour** appears in the palette, either in a role (ground, ink, accent, secondary, a signal) or as a named extra for illustration, charts and campaigns. The tool lists any colour that did not take a role, so nothing silently disappears.
- **Derived colours** (tints, a text-safe accent, a dark-mode step) are named as derived, so a reviewer can tell brand from system.

## When a brand colour fails

| Problem | What the tool does | What to tell the brand owner |
|---|---|---|
| The accent is under 4.5:1 as text | Keeps it for fills, marks and large type, and derives accent-ink for text | "Your colour stays everywhere it can; small text uses a darker shade of it." |
| The accent is under 3:1 against the ground | Derives accent-ui for focus rings, icons and borders | Same, for controls. |
| White text fails on the brand colour | Darkens the button fill (accent-button), and keeps the brand colour for marks | "Buttons use a deeper shade so the label is readable." |
| The brand ink is too light for body text | Keeps it for display type and rules, and derives a darker body ink | "Headlines keep your grey; paragraphs use a darker version." |
| The brand has no dark mode | Builds one from the brand's hues | Offer it for approval; do not ship it as brand-approved without sign-off. |

## Missing roles

If a style asks for a colour the brand lacks (Rinpa's azurite blue, Memphis's second and third hues), use the nearest brand colour in that role, or a tint from its ramp. Adding a genuinely new hue is the brand owner's decision: propose it, show it, and wait.

## Reading a brand guide

Brand guides arrive as PDFs, slides, images, Markdown, spreadsheets, Google Docs, websites, Figma files or token files. design-styles' `references/brand-intake.md` explains how to get each one into `brand.json`. From there, `palette from-brand brand.json` builds the palette, and `brand-weave` connects it to a style.
