# Where the faces come from

`data/typefaces/ (one file per name range, see its README.md)` merges five sources. Every record carries `source`, `license`, `free` and `url`. This file says what each source is, how to load or self-host its faces, and what it is good for. Snapshot counts are from 2026-11-29.

| Source | Records | Licence | Free |
|---|---|---|---|
| `google` | 1937 | OFL-1.1 for nearly all; Apache-2.0 for Arimo, Tinos, Cousine; UFL-1.0 for Ubuntu | Yes |
| `fontshare` | 65 (100 in the library; 35 are also on Google and kept as Google records with `also: ["fontshare"]`) | ITF-FFL, or OFL-1.1 | Yes |
| `fontsource` | 112 non-Google open-source families | OFL-1.1 for most; also Apache-2.0, MIT, CC0, Unlicense | Yes |
| `adobe` | 61 hand-curated Adobe Fonts families | adobe-cc | No |
| `foundry` | 83 hand-curated foundry families | commercial; OFL for Velvetyne and Collletttivo | Mostly no |

## Google Fonts

**What it is:** the largest free library, with strong coverage of Indic, CJK, Arabic, Thai and many minority scripts (the Noto project), and families drawn by Indian foundries such as Indian Type Foundry (Hind, Kalam, Karma, Khand, Rajdhani, Teko, Poppins), Ek Type (Mukta, Anek, Baloo) and Tiro Typeworks (Tiro Devanagari, Tamil, Bangla and others).

**Licence:** the metadata snapshot has no licence field. The build marks every family OFL-1.1 except the known Apache and Ubuntu exceptions; check the family page before redistributing a font file.

**Loading:** the CSS API, `https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&display=swap`, serves sliced files by `unicode-range`. Requests send the visitor's IP address to Google, which has led to rulings against embedding it in some EU jurisdictions; self-hosting avoids that.

**Self-hosting:** download from the family page, or install through Fontsource (`npm install @fontsource/mukta`), which packages Google families for self-hosting.

**Strengths:** breadth, variable fonts, multi-script families and Indic coverage.

## Fontshare

**What it is:** Indian Type Foundry's free library at fontshare.com: 100 families, including General Sans, Satoshi, Switzer, Clash Display, Cabinet Grotesk, Gambetta, Zodiak, Erode, Sentient and Boska.

**Licence:** most are under the ITF Free Font Licence (FFL): free for personal and commercial work, but not open source. You may not redistribute, resell or modify the font files. Some are OFL-1.1, and most of those are also on Google Fonts.

**Loading:** the CSS API, `https://api.fontshare.com/v2/css?f[]=satoshi@400,700&display=swap`. Self-hosting downloaded files for your own site is allowed; read the FFL before putting the files in an app bundle, a template for sale or a public repository.

**Strengths:** contemporary display and text sans and serifs with personality, a good antidote to over-used Google defaults. **Script coverage:** every family in the snapshot lists Latin only. ITF's Indic strength reaches free users through its Google Fonts families (above), and through its paid retail library (Kohinoor and others).

## Fontsource

**What it is:** an open-source project that packages fonts for self-hosting through npm. Most of its catalogue mirrors Google Fonts; the build imports only its 119 "other" families, the open-source faces that are not on Google: Commit Mono, DejaVu Sans, Serif and Mono, FiraGO, Cooper Hewitt, Bagnard, Iosevka, the Monaspace family, iA Writer, Metropolis, Pretendard, OpenDyslexic and others. Seven of them (the Redaction family) are also on Google and are kept as Google records.

**Loading:** `npm install @fontsource/commit-mono` (or `@fontsource-variable/<id>`), then `import '@fontsource/commit-mono';`. Files are served from your own bundle.

**Licence:** as listed per family, mostly OFL-1.1.

**Caution:** Fontsource's subset list for some "other" families is incomplete (FiraGO and LXGW WenKai cover more scripts than their listing shows), so confirm script coverage on the project page.

## Adobe Fonts

**What it is:** the font service included with Creative Cloud: Adobe Originals (Minion, Myriad, Garamond Premier, Adobe Devanagari, Adobe Arabic), and families licensed from foundries such as Mark Simonson, HVD, exljbris, TypeTogether, Dalton Maag, Font Bureau, URW and Emigre.

**Licence (adobe-cc):** needs an active subscription. Desktop fonts sync through the Creative Cloud app; web use only through an Adobe-hosted web project (`<link rel="stylesheet" href="https://use.typekit.net/<kit>.css">`), never self-hosted; app embedding and broadcast are not covered. Fonts stop working when the plan ends.

**Strengths:** a large licensed catalogue with no per-font cost for subscribers; good for design work and marketing sites. Weak for products that must self-host or embed.

The 61 families here are hand-curated; the `url` is an Adobe Fonts search link rather than a guessed page address.

## Foundries

Commercial faces are licensed per use from the foundry. The data holds a hand-curated set:

| Foundry | Families here | Notes |
|---|---|---|
| Klim Type Foundry | Söhne, Söhne Mono, Founders Grotesk, National 2, Calibre, Untitled Sans, Tiempos Text and Headline, Domaine Display, Signifier | Desktop, web and app licences sold separately; trial fonts for testing |
| Grilli Type | GT America and Mono, GT Walsheim, GT Sectra, GT Super, GT Alpina, GT Maru | Trial fonts available |
| Commercial Type | Graphik, Graphik Arabic, Atlas Grotesk, Canela, Lyon Text, Publico Text, Austin, Druk, Guardian Egyptian | Strong editorial range |
| Dinamo | ABC Diatype, Favorit, Monument Grotesk, Whyte, Oracle, Arizona | Contemporary grotesques |
| Pangram Pangram | PP Neue Montreal, Editorial New, Neue Machina, Mori, Formula | Free trial for personal use; paid licence for commercial work |
| Typotheque | Fedra Sans and Serif, Greta Text, Lava, Nara | Deep non-Latin work: Arabic, Devanagari, Hebrew, Armenian and Indic members; confirm each script's licence |
| Monotype and Linotype | Neue Helvetica, Helvetica Now, Univers Next, Frutiger, Avenir Next, Futura Now, Optima nova, Gill Sans, DIN Next, Times New Roman, Baskerville, Bembo Book, Sabon Next, Palatino nova, Linotype Didot, Rockwell | The classic library |
| Hoefler&Co | Gotham and Gotham Rounded, Whitney, Ideal Sans, Mercury Text, Chronicle Text, Hoefler Text, Sentinel, Archer, Operator Mono | Now part of Monotype |
| Indian Type Foundry (retail) | Kohinoor Devanagari, Bangla, Telugu, Gujarati | Indic retail families; Kohinoor ships on Apple platforms, but web and app use need a licence |
| Velvetyne | Le Murmure, Sporting Grotesque, Avara, Basteleur, Karrik, Terminal Grotesque, Compagnon, VG5000 | Free, OFL-1.1; download from velvetyne.fr |
| Collletttivo | Ortica, Mazius Display, Necto Mono | Free; check the licence file shipped with each family |
| The League of Moveable Type | League Gothic, League Spartan, Raleway, Orbitron, Ostrich Sans, Junction and others | Free, OFL; these already arrive through Google Fonts or Fontsource, so the build only adds the foundry name |

For non-Latin retail work, Typotheque and Indian Type Foundry are the strongest foundries here.

## Rebuilding

```
node scripts/build-typefaces.mjs <google-metadata.json> <fontshare.json> <fontsource.json>
```

- Google: `https://fonts.google.com/metadata/fonts`
- Fontshare: `https://api.fontshare.com/v2/fonts` (paged; join the pages)
- Fontsource: `https://api.fontsource.org/v1/fonts`

The build is the only script that writes files. It checks every class, every curated face and every free relative, and refuses to write if a paid face has no free relative or a relative is missing or not free. Do not commit the raw snapshots.
