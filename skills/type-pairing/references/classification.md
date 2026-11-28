# Classification

The tool uses fifteen classes. They are coarser than a historian would like and finer than a font library's "serif, sans, display". They exist to predict how a face behaves next to another face.

## The classes

| Class | How to recognise it | Examples in the data |
|---|---|---|
| `humanist-sans` | Pen-derived proportions, open apertures, some stroke modulation, a true italic | Source Sans 3, Fira Sans, Mukta, Hind, Anek Latin, Cabin, Frutiger |
| `geometric-sans` | Built from circles and straight lines; round o, single-storey a common | Jost, Outfit, Figtree, DM Sans, General Sans, Satoshi, Futura |
| `grotesque-sans` | 19th and early 20th-century grotesques and their heirs: some irregularity, tighter apertures | Work Sans, Archivo, Schibsted Grotesk, IBM Plex Sans, Switzer, Söhne |
| `neo-grotesque-sans` | The mid-century rationalised grotesque: even, closed, neutral | Inter, Roboto, Arimo, Instrument Sans, Helvetica, Univers |
| `rounded-sans` | Rounded terminals and corners | Nunito, Quicksand, Varela Round, Baloo 2, M PLUS Rounded 1c |
| `condensed-sans` | Narrow widths drawn for headlines and tight spaces | Oswald, Bebas Neue, Barlow Condensed, Anton, Druk |
| `old-style-serif` | Diagonal stress, low contrast, bracketed serifs (Venetian, Aldine, Garalde) | EB Garamond, Cardo, Crimson Pro, Lora, Fraunces, Tiro Devanagari Hindi |
| `transitional-serif` | Vertical stress, more contrast, crisper serifs (Baskerville to Times and modern text serifs) | Libre Baskerville, Source Serif 4, Literata, Merriweather, Newsreader |
| `didone` | Extreme contrast, hairline serifs, vertical stress | Playfair Display, Bodoni Moda, Libre Bodoni, Abril Fatface, Boska |
| `slab` | Heavy, low-bracket or unbracketed serifs | Roboto Slab, Zilla Slab, Arvo, Bitter, Rockwell |
| `glyphic` | Carved or flared letters, often capitals only | Cinzel, Marcellus, Trajan, Optima |
| `script` | Formal scripts, casual scripts and handwriting | Great Vibes, Caveat, Kalam, Pacifico, Pinyon Script |
| `blackletter` | Broken, gothic forms | UnifrakturMaguntia, Grenze Gotisch, Pirata One |
| `mono` | Every glyph the same width | JetBrains Mono, IBM Plex Mono, Commit Mono, Geist Mono |
| `display` | Decorative or experimental faces that fit no other class | Bungee, Monoton, Clash Display, Unbounded, Press Start 2P |

## Curated and inferred

`data/classes.json` assigns a class by hand to about 600 free families: the 300 most popular Google families, every library family that `design-styles` names, the Indic, CJK and Arabic families most often needed, and the notable Fontshare and Fontsource families. `data/curated-faces.json` does the same for 144 Adobe Fonts and foundry families. These are **design judgement**: a reader can disagree, and an argued correction is welcome.

Every other family gets a class inferred from its library category and name (`Mono` or `Code` gives mono, `Condensed` or `Narrow` gives condensed-sans, `Slab` gives slab, serif gives transitional-serif, sans gives neo-grotesque-sans), with `curated` absent. `pairScore` warns when it uses an inferred class. The commonest error in inferred classes is a humanist or geometric sans read as neo-grotesque, so check it by eye.

## Faces in other scripts

A class describes a face's Latin, or, for a face whose primary script is not Latin, the nearest Latin role:
- Naskh and Nastaliq text faces (Noto Naskh Arabic, Amiri, Gulzar, Noto Nastaliq Urdu) sit with transitional serifs; Kufi faces (Reem Kufi, Noto Kufi Arabic) with geometric sans.
- Mincho, Myeongjo and Song faces sit with serifs; Gothic, Dotum and Hei faces with sans; Kai and brush faces with scripts.
- Indic faces follow their stroke: a modulated, pen-driven Devanagari such as Tiro Devanagari is old-style; a monolinear one such as Mukta or Anek is humanist sans.

## Deciding a class

1. Look at the lowercase a, e, g and o at text size, and the italic.
2. Ask where the stress sits: diagonal (old-style), vertical (transitional, didone), none (sans).
3. Look at apertures: open (humanist), closed (neo-grotesque), in between (grotesque).
4. Ask what the designer drew it for. A face built for headlines is display, condensed or didone, whatever else it shares.
5. When torn between two classes, choose the one that predicts its pairing behaviour better, and note why.

To change a class, move the family between lists in `data/classes.json` (or edit `data/curated-faces.json`) and rebuild with `scripts/build-typefaces.mjs`.
