# Brand intake: from any brand guide to brand.json

When someone brings a brand style guide, start by reading it into one small file, `brand.json`. Every Kosha tool reads that file:
- `brand-weave` connects the brand to the style atlas;
- `color-palette` builds its palette;
- `type-pairing` keeps its fonts and finds companions;
- `design-system` builds its tokens.

## The shape

```json
{
  "name": "Riverleaf Tea",
  "colors": [
    { "hex": "#0F5C4D", "name": "Leaf green", "role": "accent", "usage": "logo, primary actions" },
    { "hex": "#FAF7F0", "name": "Paper", "role": "ground" },
    { "hex": "#1B1F1D", "name": "Ink", "role": "ink" },
    { "hex": "#E3A72F", "name": "Marigold", "usage": "highlights" }
  ],
  "fonts": [
    { "family": "Fraunces", "role": "display", "weights": [400, 700], "source": "google" },
    { "family": "Instrument Sans", "role": "body" }
  ],
  "scripts": ["latin", "devanagari"],
  "mood": ["calm", "crafted", "warm"],
  "voice": ["plain", "unhurried"],
  "rules": ["Logo on Paper or Leaf green only", "Marigold never for text"],
  "sources": ["Brand book v3.pdf, pages 12-19"]
}
```

**Fields:**
- **Roles:** `ground`, `surface`, `ink`, `accent`, `secondary`, `success`, `warning`, `danger`, `info`, or none. Font roles are `display`, `body` and `mono`.
- **Mood and voice:** use the guide's own words where it has them.
- **Rules:** copy them as written. They outrank anything a style suggests.

## By format

| Brand guide arrives as | How to read it |
|---|---|
| Design tokens (DTCG, Tokens Studio, Style Dictionary), a Figma variables export, CSS/SCSS/LESS, Markdown, plain text, CSV/TSV, HTML or SVG | `node scripts/brand-read.mjs <files...> --name "<brand>" > brand.json`. It merges every file, guesses roles from token and variable names, and lists warnings. Review the roles it guessed. |
| Excel or Google Sheets | Export the colour sheet as CSV, then use brand-read. |
| PDF brand book | Read the pages that hold colour, type and logo rules. Copy hex values exactly. If the PDF gives only CMYK or Pantone, record those in `name` and ask for the screen values; converting Pantone by eye is guesswork. |
| Slides (PowerPoint, Keynote, Google Slides) | The theme colours and theme fonts are the brand's real system: read them from the theme or master slides, not from one slide's overrides. |
| Images or screenshots of a guide | Read swatches only where a hex or RGB value is printed. A colour sampled from a photo or a compressed screenshot is approximate: mark it `"approx": true` and confirm it with the owner. |
| Google Docs, Notion, Confluence | Read the text, or export it to Markdown and use brand-read. |
| A live website | Read the site's CSS for custom properties and `font-family` declarations, either with a fetch tool or by saving the CSS file and using brand-read. Expect one-off values: keep the colours that are repeated and named. |
| A Figma file | With the Figma connector, read the file's variables and styles (colour and text). Otherwise export the variables as JSON and use brand-read. |

## Check before weaving

- Every colour is a real six-digit hex, not a guess from a photo, or else it is marked approximate.
- Roles make sense: exactly one ground and one ink, and the accent is the colour the brand leads with.
- Fonts are named as the brand names them. Note whether each is licensed for web, app or print. type-pairing's `references/brand-fonts.md` covers licences.
- The guide's rules are copied into `rules`.
- Anything unclear is a question for the brand owner, asked in one message, not an assumption.

## Then

```
node scripts/brand-weave.mjs match brand.json      # which styles the brand already sits near
node scripts/brand-weave.mjs weave brand.json <id> # the brand woven with a chosen style
```
