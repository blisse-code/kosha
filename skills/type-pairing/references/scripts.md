# Pairing across scripts

Most type advice assumes Latin. A product for India, the Gulf, East Asia or Thailand needs a type system built for every script from the start, not a Latin system with fallbacks bolted on. This file covers how to pair Latin with Devanagari and other Indic scripts, CJK, Arabic and Thai.

## Contents
1. The general method
2. Devanagari
3. Other Indic scripts
4. CJK
5. Arabic and Urdu
6. Thai
7. Fallback stacks and CSS

---

## 1. The general method

1. **List the scripts before choosing faces.** Pass them to the tool (`--script devanagari,tamil`). Aliases work: hindi, marathi and nepali give Devanagari; bangla gives Bengali; urdu gives Arabic; cjk gives Japanese, Korean and Simplified Chinese.
2. **Prefer one family that covers every script.** Mukta, Hind, Baloo 2, Tiro Devanagari, Noto, IBM Plex and Anek were drawn as multi-script systems, so their scripts share weight, colour and rhythm.
3. **Otherwise use a matched partner,** from the same superfamily or designer: Anek Latin with Anek Devanagari, IBM Plex Sans with IBM Plex Sans Devanagari, Noto Sans with Noto Sans Tamil. The tool names these.
4. **An unmatched fallback is a decision, not a default.** If no matched partner exists, choose the script face by eye against the Latin one, set both in a mixed sentence, and adjust its size.
5. **Test with real text in each language,** including the hardest words, numerals and punctuation, at body and display sizes.

**Optical height.** Two scripts at the same `font-size` rarely look the same size. Match the main body of the letters: Latin x-height against the Devanagari headline-to-baseline height, the Arabic tooth height, the CJK character face. A face drawn as part of a multi-script family is already matched. For a fallback, adjust the size with `size-adjust` in `@font-face` or with `font-size-adjust`, and check that the two scripts read as one voice in a sentence that mixes them.

## 2. Devanagari

Used for Hindi, Marathi, Nepali, Sanskrit, Konkani, Maithili and others.

- **The shirorekha** is the horizontal headline from which letters hang. It sets the visual top of a word, so the Latin partner's x-height should sit near the shirorekha's lower edge, a little above Latin x-height and below cap height. A Devanagari that looks small next to its Latin usually needs a 5 to 15 per cent size increase.
- **Vertical space.** Matras (vowel signs) and reph rise above the shirorekha, and conjuncts and some vowel signs drop below the baseline. Body text needs a line height of about 1.6 to 1.8, more than Latin's 1.4 to 1.5. Clipped matras in buttons and table cells are the commonest bug: give fixed-height containers room.
- **Never letter-space Devanagari.** Tracking breaks the shirorekha into fragments. Never fake bold or italic either: synthetic bold fills the counters and an oblique slant has no tradition here. Choose faces with real weights; set `font-synthesis: none`.
- **No case.** Devanagari has no capitals, so `text-transform: uppercase` on a mixed string changes only the Latin. Build hierarchy from size and weight.
- **Shaping.** Set `lang="hi"` (or `mr`, `ne`, `sa`) so the browser picks the right forms and line breaks. Test conjuncts such as क्ष, त्र, ज्ञ, श्र, the reph in र्म, and the nukta in ज़ and फ़.
- **Numerals.** Decide between Devanagari digits and Western digits per context, and keep the choice consistent.
- **Good free starting points:** Mukta and Anek (humanist sans, many weights and widths), Hind (sans, by Indian Type Foundry), Tiro Devanagari Hindi, Marathi and Sanskrit (modulated serif), Noto Sans and Serif Devanagari (wide coverage), Baloo 2 (rounded display), Rozha One (high-contrast display), Eczar (expressive serif). Kohinoor Devanagari is ITF's paid relative of Hind and ships on Apple platforms.

## 3. Other Indic scripts

| Script | What to watch | Free starting points |
|---|---|---|
| Bengali (Bangla, Assamese) | A headline like Devanagari's, with gaps; deep conjuncts | Hind Siliguri, Anek Bangla, Tiro Bangla, Noto Sans and Serif Bengali, Galada (display) |
| Gurmukhi (Punjabi) | Headline; vowel signs above and below | Mukta Mahee, Anek Gurmukhi, Tiro Gurmukhi, Baloo Paaji 2 |
| Gujarati | No headline: closer to Latin rhythm | Hind Vadodara, Anek Gujarati, Mukta Vaani, Baloo Bhai 2 |
| Odia | Round tops on most letters; wide | Anek Odia, Noto Sans and Serif Oriya |
| Tamil | Long horizontal letters; words run wide, so measure and wrapping need room | Mukta Malar, Anek Tamil, Tiro Tamil, Hind Madurai, Baloo Thambi 2 |
| Telugu and Kannada | Rounded letters with tall vowel signs above and below; line height 1.7 or more | Hind Guntur, Anek Telugu, Tiro Telugu, Ramabhadra (display); Hind Mysuru, Anek Kannada, Tiro Kannada |
| Malayalam | Tall stacked conjuncts in traditional orthography | Anek Malayalam, Manjari (rounded), Noto Sans and Serif Malayalam |

The Anek superfamily by Ek Type covers Latin and nine Indic scripts with one design and width axis: it is the quickest way to a consistent multi-script system.

## 4. CJK

- **Fixed em square.** Han characters, kana and hangul sit in full-width boxes. Latin and proportional punctuation fit between them, so pair the CJK face with a Latin face whose x-height and weight match its character face; most CJK families ship a basic Latin that is worth replacing.
- **Put the Latin face first in the stack,** then the CJK face, so Latin glyphs come from the Latin font: `font-family: "Source Serif 4", "Noto Serif JP", serif;`.
- **Pick the right regional face.** Simplified Chinese, Traditional Chinese, Japanese and Korean use different glyph shapes for the same code points. Mark the language (`lang="ja"`, `lang="zh-Hans"`, `lang="ko"`) and use a face for that region: Noto Sans JP is not a Chinese font.
- **No italics.** Emphasise with weight, colour, or `text-emphasis` dots. Line height for body is about 1.7 to 1.8; slight positive letter-spacing (0.02 to 0.05em) helps at small sizes.
- **Line breaking.** Japanese uses kinsoku rules (`line-break: strict`); Korean breaks at spaces (`word-break: keep-all`).
- **File size.** CJK fonts run to many megabytes. Google Fonts serves them in slices by `unicode-range`; when self-hosting, subset or slice them, and use `font-display: swap`.
- **Free starting points:** Noto Sans and Serif JP, SC, TC, KR; Zen Kaku Gothic New, Shippori Mincho, M PLUS 1 and 2 (Japanese); IBM Plex Sans JP and KR; LXGW WenKai TC (Traditional Chinese kai) and Ma Shan Zheng (Simplified Chinese brush, display only); Gowun Batang and Nanum Myeongjo (Korean serif).

## 5. Arabic and Urdu

- **Direction.** Set `dir="rtl"` and mirror the layout; keep Latin runs and numerals in their own direction with `dir` or `unicode-bidi: isolate`.
- **Joining.** Arabic letters connect, so never letter-space Arabic text; it breaks the joins. Justification, where used, stretches with kashida, not spacing.
- **Size and line height.** Arabic at the same point size looks smaller than Latin and has deep descents and tall ascenders. Body text often needs 10 to 20 per cent more size and a line height of about 1.6 to 1.8. Nastaliq (the Urdu style, as in Noto Nastaliq Urdu and Gulzar) cascades diagonally and needs a line height of 2 or more.
- **Style matches role.** Naskh for running text (Noto Naskh Arabic, Amiri); Kufi for geometric display and signage (Reem Kufi, Noto Kufi Arabic); sans designs for interfaces (IBM Plex Sans Arabic, Noto Sans Arabic, Vazirmatn, Cairo, Tajawal); Ruqaa and Thuluth for display only (Aref Ruqaa).
- **No italics**; use weight. Decide between Arabic-Indic and Western digits per market.
- **Pairing logic carries across:** a Naskh pairs with a humanist or grotesque Latin sans as a serif does; a Kufi pairs like a geometric sans.

## 6. Thai

- **Looped and loopless.** Traditional Thai letters have loops (Noto Sans Thai Looped, Sarabun, IBM Plex Sans Thai Looped); modern loopless designs look like Latin sans (Noto Sans Thai, Kanit, Prompt). Use looped faces for long text and formal or government work; loopless for branding, headlines and short UI labels.
- **Stacked marks.** Vowels and tone marks stack above and below; line height about 1.6 to 1.8.
- **No spaces between words.** Browsers break lines with a dictionary when `lang="th"` is set; never insert spaces to force breaks.
- **Free starting points:** Sarabun, Noto Sans Thai and Thai Looped, IBM Plex Sans Thai, Taviraj and Noto Serif Thai (serif), Kanit and Prompt (loopless display and UI), Charm (script).

## 7. Fallback stacks and CSS

A multi-script stack lists the Latin face, the matched partner for each script, the system faces that carry each script, then a generic family. The tool writes one for each suggestion:

```css
font-family: "Anek Latin", "Anek Devanagari", "Kohinoor Devanagari", "Nirmala UI", Mangal, system-ui, sans-serif;
```

- Load partners with `unicode-range` so each file downloads only when its script appears.
- Match fallback metrics with `@font-face` descriptors (`size-adjust`, `ascent-override`, `descent-override`) to reduce layout shift; current Chromium, Firefox and Safari support `size-adjust`, but test the overrides in each.
- Set `font-synthesis: none` so the browser never fakes bold or italic in a script that has none.
- Always mark language with `lang` on the element, not only on `<html>`, when scripts mix.
