# Voices on colour palettes and type pairing

Reference for the Kosha `color-palette` and `type-pairing` skills. Every principle is paraphrased; sources are pages that were opened during research on 2026-11-29. Confidence is **high** when the source is the voice's own page, book or institution, **medium** when only reporting or an interview carried it.

62 principles from 35 voices, 9 tensions, 11 dropped items. The same principles, with their ids, are in `data/principles.json` of the color-palette skill (install it beside this one).

## Colour

### Josef Albers

- **A colour has no fixed appearance; its neighbours, ground and quantity change how it reads, so judge colours only in the company they will keep.** (`albers-colour-is-relative`, colour, high)
  - Decision: Never approve a swatch in isolation. Preview every palette colour on its real backgrounds and beside its real neighbours before locking it.
  - Sources: <https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/>, <https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color/>
- **Train the eye by experiment rather than by colour-wheel rules; a harmony formula is a starting hypothesis that perception must confirm.** (`albers-perception-over-system`, colour, high)
  - Decision: Treat complementary or triadic generators as drafts. Render the result in context and adjust by eye; record the adjustment rather than defending the formula.
  - Sources: <https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/>, <https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color/>
- **Working with a deliberately small set of colours produces more varied, considered results than an open palette.** (`albers-constraint-breeds-range`, colour, medium)
  - Decision: Start a palette with very few hues (for example, one accent plus neutrals) and add a hue only when a named role needs it.
  - Sources: <https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color/>

### Johannes Itten

- **Colour relationships fall into a small set of contrast types (hue, light-dark, warm-cool, complementary, saturation, extension and one more); pick which contrast does the work.** (`itten-name-the-contrast`, colour, high)
  - Decision: State which contrast carries hierarchy in the palette (usually light-dark for UI) and which carries mood (warm-cool, saturation). Do not let hue alone carry meaning.
  - Sources: <https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color/>, <https://en.wikipedia.org/wiki/Johannes_Itten>
- **Colours balance by area as well as by hue: a strong colour needs less surface than a weak one to hold its own.** (`itten-contrast-of-extension`, colour, medium)
  - Decision: Assign area budgets: saturated accents get small areas (buttons, highlights); neutrals and muted tones take the large surfaces.
  - Sources: <https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color/>, <https://en.wikipedia.org/wiki/Johannes_Itten>

### Refactoring UI (Adam Wathan, Steve Schoger)

- **Define a fixed set of shades per colour in advance (about nine, plus 8 to 10 greys) instead of generating lighter or darker variants on the fly.** (`refactoringui-define-shades-up-front`, colour, high)
  - Decision: Output a named scale (100 to 900 or similar) for each hue and forbid ad-hoc lighten()/darken() in code.
  - Sources: <https://www.refactoringui.com/previews/building-your-color-palette>
- **Pick the base shade first (one that works as a button fill), then the darkest and lightest in real components, then fill the middle gaps.** (`refactoringui-edges-then-gaps`, colour, high)
  - Decision: Build scales from three anchors tested in a real component (button, alert, text) and interpolate only after the anchors pass by eye.
  - Sources: <https://www.refactoringui.com/previews/building-your-color-palette>

### Radix Colors (WorkOS)

- **Each step of a 12-step scale has a job: 1-2 backgrounds, 3-5 component fills by state, 6-8 borders, 9-10 solid fills, 11-12 text.** (`radix-steps-have-jobs`, colour, high)
  - Decision: Map tokens to scale steps by role, not by taste: hover is the next step up, borders come from the border band, text only from the top two steps.
  - Sources: <https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale>
- **Steps 11 and 12 are tuned to reach set APCA contrast on step 2 of the same scale; some bright hues need dark rather than white text on step 9.** (`radix-contrast-guaranteed-by-step`, colour, high)
  - Decision: When a hue is yellow, lime, amber, mint or sky, put dark text on its solid fill; check foreground choice per hue, not once per palette.
  - Sources: <https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale>

### Material Design 3 (Google)

- **Derive key colours from one source colour into tonal palettes, then expose paired roles (primary and on-primary, container and on-container) rather than raw values.** (`m3-roles-not-values`, colour, high)
  - Decision: Ship every fill token with its matching 'on' token so foreground and background change together across light, dark and user-derived themes.
  - Sources: <https://developer.android.com/develop/ui/views/theming/dynamic-colors>, <https://github.com/material-foundation/material-color-utilities/blob/main/concepts/color_spaces.md>
- **Brand or semantic colours that must survive a dynamic theme can be kept, but shifted in hue toward the theme so they sit with it.** (`m3-harmonize-brand-colours`, colour, high)
  - Decision: Mark which colours are fixed (brand, status) and which follow the theme; harmonise fixed ones slightly rather than letting them clash.
  - Sources: <https://developer.android.com/develop/ui/views/theming/dynamic-colors>
- **HCT separates hue, chroma and tone; tone tracks perceived lightness (L*), and out-of-gamut colours keep their tone while chroma is reduced.** (`m3-hct-keep-tone-reduce-chroma`, colour, high)
  - Decision: Hold tone fixed when a colour must be clipped to sRGB; give up saturation, never lightness, because lightness carries contrast.
  - Sources: <https://github.com/material-foundation/material-color-utilities/blob/main/concepts/color_spaces.md>

### Adobe Leonardo (Nate Baldwin)

- **Generate colours from a target contrast ratio against the background, so accessibility is an input to the palette rather than an audit after it.** (`leonardo-contrast-first`, colour, high)
  - Decision: Specify each swatch by its intended contrast against a named background (for example 3:1, 4.5:1, 7:1) and derive the colour from that.
  - Sources: <https://raw.githubusercontent.com/adobe/leonardo/main/README.md>
- **Because colours are defined by contrast relationships, a palette can be regenerated for new brightness or contrast settings and keep its intent.** (`leonardo-adaptive-themes`, colour, high)
  - Decision: Store contrast targets, not hex values, as the source of truth so dark mode and high-contrast modes are regenerated rather than hand-patched.
  - Sources: <https://raw.githubusercontent.com/adobe/leonardo/main/README.md>

### Stripe (Daryl Koopersmith, Wilson Miner)

- **Put every hue on the same perceptual lightness curve, so equal scale levels mean equal contrast whatever the hue.** (`stripe-uniform-lightness-curve`, colour, high)
  - Decision: Build scales in a perceptual space (CIELAB or OKLCH) with shared lightness per step; accept that some hues, like dark yellow, cannot exist at some steps.
  - Sources: <https://stripe.com/blog/accessible-color-systems>
- **With aligned lightness, a fixed step distance guarantees contrast: in Stripe's scale five levels apart met small-text contrast, four met icons and large text.** (`stripe-level-distance-rule`, colour, high)
  - Decision: Publish a step-distance rule for your own scale (verified by calculation) so designers pick legal pairs without a checker.
  - Sources: <https://stripe.com/blog/accessible-color-systems>

### IBM Carbon

- **Name colour tokens by role (text-secondary, border-subtle, support-error), keep names across themes, and step layers one grade per elevation.** (`carbon-role-tokens-and-layers`, colour, high)
  - Decision: Never reference palette grades directly in components; reference role tokens and let each theme resolve them.
  - Sources: <https://carbondesignsystem.com/elements/color/overview/>
- **Interaction states move by defined grade steps (hover half a step, selected one, active two) so states stay consistent across hues.** (`carbon-state-steps`, colour, high)
  - Decision: Derive hover, selected and active colours by a fixed step offset on the scale rather than picking each by eye.
  - Sources: <https://carbondesignsystem.com/elements/color/overview/>

### Evil Martians (Andrey Sitnik) and Lea Verou

- **HSL lightness lies across hues; OKLCH and LCH lightness match perception, so equal L gives similar contrast and palettes can be generated by formula.** (`oklch-perceptual-lightness`, colour, high)
  - Decision: Author palettes in OKLCH: fix L per step, vary hue and chroma, and derive hover states with relative colour syntax.
  - Sources: <https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl>, <https://lea.verou.me/blog/2020/04/lch-colors-in-css-what-why-and-how/>
- **OKLCH can express P3 colours that hex and HSL cannot, but out-of-gamut values get clipped, so supply an sRGB base and gamut-map deliberately.** (`oklch-wide-gamut-with-fallback`, colour, high)
  - Decision: Give each vivid colour an sRGB value plus an optional P3 value under a color-gamut media query; check the clipped sRGB result separately.
  - Sources: <https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl>, <https://lea.verou.me/blog/2020/04/lch-colors-in-css-what-why-and-how/>

### W3C WCAG 2.2

- **Text needs at least 4.5:1 against its background, large text (18pt, or 14pt bold) 3:1; ratios are not rounded, and logotypes are exempt.** (`wcag-text-contrast-floor`, both, high)
  - Decision: Treat 4.5:1 as a hard floor for body and UI text; 4.49:1 fails. Allow lower contrast only for logotypes and genuinely decorative text.
  - Sources: <https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html>
- **Control boundaries, state indicators, focus rings and meaningful graphics need 3:1 against adjacent colours; disabled controls and logos are exempt.** (`wcag-non-text-contrast`, colour, high)
  - Decision: Check borders of inputs, checkbox states, focus rings and chart marks at 3:1, not just text; pale hairline input borders usually fail.
  - Sources: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>

### APCA (Andrew Somers, Myndex)

- **Readable contrast depends on font size and weight; WCAG 2 math overstates contrast for dark colours, which misleads dark-mode design.** (`apca-size-weight-dependent`, both, high)
  - Decision: For dark themes and thin or small type, also check APCA Lc (about 90 preferred for body, 75 minimum, 60 other text, 45 headlines) alongside WCAG 2.
  - Sources: <https://git.apcacontrast.com/documentation/WhyAPCA>, <https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale>

## Type

### Massimo Vignelli

- **A handful of well-made classic faces covers almost every job; what you do with type, and the structure around it, matters more than which face.** (`vignelli-economy-of-typefaces`, type, high)
  - Decision: Default to one or two proven families and spend the effort on grid, scale and spacing. Add a face only when a role cannot be served by the existing ones.
  - Sources: <https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf>
- **Keep to about two type sizes per page and make the contrast decisive, roughly double; mark subheads with bold and space, not new sizes.** (`vignelli-two-sizes-double-contrast`, type, high)
  - Decision: Collapse near-duplicate heading sizes. When a level needs emphasis, change weight or spacing before adding another size step.
  - Sources: <https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf>
- **Text size and leading are chosen relative to column width: narrow columns get smaller type with tight leading, wide columns larger type.** (`vignelli-size-follows-column`, type, high)
  - Decision: Set body size and line height from the container width, and re-check both at each breakpoint rather than fixing one size everywhere.
  - Sources: <https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf>

### Jan Tschichold

- **The champion of sans-serif, asymmetric New Typography later returned to classical serif book typography, judging that long-form reading needs different rules.** (`tschichold-doctrine-yields-to-content`, type, medium)
  - Decision: Choose the typographic style by the reading task: a modernist sans system suits interfaces and posters; long reading may call for a serif text face and classical proportions.
  - Sources: <https://www.bu.edu/research/magazine/2011/04-3-typography.html>, <https://en.wikipedia.org/wiki/Penguin_Composition_Rules>
- **Space letters by how they look, not by equal measured units; at Penguin he asked compositors to equalise letter-spaces by visual value.** (`tschichold-optical-spacing`, type, medium)
  - Decision: When tracking caps or display lines, adjust by eye (or use the font's kerning) instead of applying one mechanical letter-spacing value.
  - Sources: <https://en.wikipedia.org/wiki/Penguin_Composition_Rules>

### Tim Brown

- **Choose one anchor face first, ideally the body text face, because it carries most content and must survive the widest range of settings.** (`brown-anchor-typeface`, type, high)
  - Decision: Pick and test the body face before the display face, then choose companions against it.
  - Sources: <https://blog.typekit.com/wp-content/uploads/2016/04/combiningtypefaces.pdf>, <https://adobe.design/ideas/three-secrets-to-font-pairing>
- **Stock rules (one family, a superfamily, one period, one designer) yield adequate pairs but hide why a pair works; real project goals should eliminate options.** (`brown-pairing-rules-are-shortcuts`, type, high)
  - Decision: Write the pairing rationale against the brief's goals and content, not against a rule of thumb; reject pairs that are fine in general but wrong for this text.
  - Sources: <https://blog.typekit.com/wp-content/uploads/2016/04/combiningtypefaces.pdf>
- **Faces combine well when their proportions are compatible (x-height, extender length, width, aperture, stroke contrast), even if their surface shapes differ.** (`brown-compatible-proportion`, type, high)
  - Decision: Compare candidate pairs on x-height, width and aperture side by side before judging style; reject pairs whose proportions fight.
  - Sources: <https://blog.typekit.com/wp-content/uploads/2016/04/combiningtypefaces.pdf>
- **Judge a combination with real content at several distances: squint for texture, then rhythm, proportion and shape; a heading whose grey matches the body fails.** (`brown-judge-texture-by-squinting`, type, high)
  - Decision: Render a real page and blur or squint it; if headings do not read as a distinctly lighter or darker grey than body, change weight or size.
  - Sources: <https://blog.typekit.com/wp-content/uploads/2016/04/combiningtypefaces.pdf>
- **Derive sizes from a modular scale: a base (body size) multiplied by a ratio, optionally with a second important number; round or improvise where needed.** (`brown-modular-scale`, type, high)
  - Decision: Record the base and ratio of the type scale so others can reproduce it; treat the scale as a tool, not a law.
  - Sources: <https://alistapart.com/article/more-meaningful-typography/>

### Matthew Butterick

- **Mixing is optional; most documents can take a second font, few a third, almost none four. A full family's weights and styles go far.** (`butterick-fewer-fonts`, type, high)
  - Decision: Cap a pairing at two families by default; justify any third with a distinct role.
  - Sources: <https://practicaltypography.com/mixing-fonts.html>
- **Fonts mixed must be clearly different, though serif-with-sans is not required; give each a consistent job and switch fonts only at paragraph breaks.** (`butterick-clear-difference-clear-role`, type, high)
  - Decision: Assign each face a role (body, headings, UI chrome) and never switch faces inside a paragraph or run of text.
  - Sources: <https://practicaltypography.com/mixing-fonts.html>
- **Fonts by the same designer tend to combine well, a dependable shortcut when unsure.** (`butterick-same-designer-shortcut`, type, high)
  - Decision: When no pair stands out, try companions from the anchor face's designer or foundry first.
  - Sources: <https://practicaltypography.com/mixing-fonts.html>, <https://blog.typekit.com/wp-content/uploads/2016/04/combiningtypefaces.pdf>

### Robert Bringhurst (via Richard Rutter's web adaptation)

- **Never set type without a scale: a modest set of distinct, related sizes, traditional or devised, rather than arbitrary values.** (`bringhurst-compose-with-a-scale`, type, high)
  - Decision: Define the size set before styling; every text style must take a size from it.
  - Sources: <https://webtypography.net/3.1.1>
- **A single-column text measure of about 45 to 75 characters is comfortable, about 66 ideal; multi-column text runs narrower, about 40 to 50.** (`bringhurst-comfortable-measure`, type, high)
  - Decision: Cap body text width in ch or em (for example max-width near 66ch) so the measure survives font-size changes.
  - Sources: <https://webtypography.net/2.1.2>

### Richard Rutter

- **On the web, set type and measure in relative units so readers can resize text without breaking the designed proportions.** (`rutter-relative-units-for-reader-control`, type, high)
  - Decision: Use rem or em for font sizes and ch or em for text widths; avoid px-only type scales.
  - Sources: <https://webtypography.net/3.1.1>, <https://webtypography.net/2.1.2>

### Erik Spiekermann

- **The right typeface depends on the job: size, page, readership, production method and amount of text, not loyalty to a favourite or one's own fonts.** (`spiekermann-type-fits-the-job`, type, medium)
  - Decision: List the job conditions (sizes, medium, reader, text length) before shortlisting faces, and drop any that fail them however attractive.
  - Sources: <https://www.myfonts.com/pages/fontshop-at-home-with-erik-spiekermann>

### Tobias Frere-Jones

- **Type behaves differently at different sizes; faces built for small sizes need altered proportions and details, so pick a cut drawn for the size used.** (`frere-jones-design-for-the-size`, type, medium)
  - Decision: Use optical-size or text/display cuts where available; do not set small UI or tabular text in a display cut.
  - Sources: <https://eyeondesign.aiga.org/tobias-frere-jones-finishes-retina-the-font-hes-been-designing-for-15-years/>
- **Letterforms are corrected for the eye, not for measurement; size, weight, contrast and spacing interact, so there is no exact formula.** (`frere-jones-optical-not-mathematical`, type, medium)
  - Decision: When two faces share a line, match them by visual size and weight, adjusting point size if needed, rather than trusting equal numeric values.
  - Sources: <https://www.printmag.com/featured/do-you-see-what-i-see-the-illusion-of-typeface-mechanics/>

### Google Fonts Knowledge (Oliver Schöndorfer, after Indra Kupferschmid)

- **Describe faces by skeleton (dynamic, rational, geometric) and flesh (contrast, serifs); pair faces sharing a skeleton, and avoid look-alikes with different skeletons.** (`font-matrix-share-skeleton`, type, medium)
  - Decision: Classify each candidate's form model before pairing. Prefer same skeleton, different flesh; reject near-twins built on different skeletons.
  - Sources: <https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_based_on_their_construction_using_the_font_matrix>, <https://pimpmytype.com/font-matrix>

### Adobe Design (Jake Giltsoff)

- **A companion should share at least one trait with the anchor (weight, x-height or mood) and differ clearly in another (width or classification).** (`giltsoff-one-shared-trait-one-clear-difference`, type, high)
  - Decision: Name the shared trait and the contrasting trait in the pairing record; if you cannot name both, the pair is either a clash or a near-duplicate.
  - Sources: <https://adobe.design/ideas/three-secrets-to-font-pairing>

### Typotheque (Peter Biľak) and Indian Type Foundry (Satya Rajpurohit)

- **A companion script should match the Latin in height and tonal colour, not copy its letter shapes; dense Devanagari may need to be drawn lighter.** (`bilak-rajpurohit-match-colour-not-shapes`, type, high)
  - Decision: Pair scripts by even page colour and aligned body height in mixed text; accept differing shapes and judge from a bilingual sample.
  - Sources: <https://designobserver.com/peter-bilak-satya-rajpurohit-interview-on-typography/>
- **Designing the Indic script first, then the Latin, frees the Indic forms from a style set by Latin conventions.** (`bilak-rajpurohit-indic-first`, type, high)
  - Decision: For India-first products, choose the Indic face first and fit the Latin to it, or use a family designed multi-script from the start.
  - Sources: <https://designobserver.com/peter-bilak-satya-rajpurohit-interview-on-typography/>

### Indian Type Foundry

- **Multi-script families stay cohesive through a shared construction and stroke logic applied to each script's own shapes, not identical forms.** (`itf-shared-dynamic-not-sameness`, type, medium)
  - Decision: Prefer a single multi-script family (shared stroke and module logic) over stitching unrelated per-script fonts together.
  - Sources: <https://eyeondesign.aiga.org/akhand-multiscript-11-indian-language-typefaces-drawn-by-11-designers/>

### Ek Type (Girish Dalvi, Noopur Datye)

- **In multi-script families one script's features often dominate the others; balance similarities and differences so each script stays itself.** (`ektype-no-script-dominates`, type, medium)
  - Decision: Check bilingual samples for a script that looks foreign or subordinate; switch to a family drawn for both scripts if one dominates.
  - Sources: <https://prathambooks.org/ek-mukta-free-and-open-source-fon/amp/>

### Bethany Heck (Font Review Journal)

- **A neutral face is a deliberate voice, useful when the type should carry an idea without asserting itself; it is not a safe absence of choice.** (`heck-neutrality-is-a-choice`, type, high)
  - Decision: When choosing a neutral sans, state what job the neutrality does (calm counterpart, label, system text); if nothing, the brief probably wants a face with character.
  - Sources: <https://fontreviewjournal.com/untitled-sans/>, <https://fontreviewjournal.com/about/>
- **A family's range of weights and styles limits what it can do; a face with few weights may lack the exact weight a hierarchy needs.** (`heck-check-family-range`, type, high)
  - Decision: Before committing, list the weights and styles the hierarchy requires and confirm the family has each, including the italics and the UI weights.
  - Sources: <https://fontreviewjournal.com/untitled-sans/>
- **Adopting a typeface means committing to its underlying idea; set it in real work before deciding, since the concept constrains every later choice.** (`heck-try-before-committing`, type, high)
  - Decision: Prototype the candidate in a real layout (headline, body, label) before writing it into the pairing record.
  - Sources: <https://fontreviewjournal.com/untitled-sans/>

### Jessica Hische

- **Lettering is a one-off drawing of specific words; type is a reusable system of letters. Each suits different jobs.** (`hische-lettering-vs-type`, type, medium)
  - Decision: Use drawn lettering or a modified wordmark for a fixed logo or headline; use a typeface for anything that must set new text.
  - Sources: <https://www.smashingmagazine.com/2013/01/understanding-difference-between-type-and-lettering/>

## Trends and identity practice

### Pantone Color Institute

- **Color of the Year is an editorial reading of the cultural mood, chosen by Pantone's experts from year-round observation, not a usability or brand recommendation.** (`pantone-coty-is-cultural-signal`, colour, medium)
  - Decision: Use a Color of the Year only for seasonal campaigns, mood boards or limited editions; never as grounds to change a core brand or UI palette.
  - Sources: <https://www.designboom.com/design/pantone-interview-laurie-pressman-12-08-2017/>, <https://www.mentalfloss.com/posts/leatrice-eiseman-pantone-color-of-year>

### WGSN and Coloro

- **WGSN and Coloro forecast key colours about two years ahead through a cross-industry workshop, and a pick must work across fashion, interiors, beauty and tech.** (`wgsn-coloro-cross-industry-forecast`, colour, medium)
  - Decision: When a brief asks for 'on-trend' colour, cite the forecast year and source, and test the colour in your medium; forecasts target products, not screens.
  - Sources: <https://www.countryandtownhouse.com/interiors/how-to-choose-colour-of-year/>, <https://fashionunited.com/news/fashion/wgsn-and-coloro-name-radiant-earth-colour-of-the-year-for-2028/2026031971270>

### Pentagram (Junki Jung; Paula Scher)

- **When an identity must keep generating new names or sub-brands, a custom or modified typeface beats fixed lettering because it lets owners make marks that stay cohesive.** (`pentagram-typeface-for-evolving-systems`, type, medium)
  - Decision: For multi-unit brands, specify a typeface and rules for generating marks, not a set of hand-made lockups.
  - Sources: <https://type-01.com/mastering-the-in-between-pentagrams-junkis-jungs-approach-to-typography/>, <https://www.pentagram.com/work/ozy?setKey=4>

### Pentagram (Junki Jung)

- **A brand's type can work as a palette: an experimental face for key moments, a conventional one for everyday messages, reducing the risk of alienating audiences.** (`pentagram-type-palette`, type, medium)
  - Decision: If a pairing includes an expressive display face, ration it to defined moments and give everyday text to the conventional face.
  - Sources: <https://type-01.com/mastering-the-in-between-pentagrams-junkis-jungs-approach-to-typography/>

### Pentagram (Harry Pearce team, Philharmonia)

- **An established brand colour with heritage is refreshed, not replaced; the Philharmonia's long-held red was warmed rather than swapped.** (`pentagram-keep-colour-equity`, colour, medium)
  - Decision: When a brand already owns a colour, tune its tone and roles before proposing a new hue; a replacement needs an explicit equity argument.
  - Sources: <https://www.pentagram.com/work/philharmonia>

### RGD (Amelia Nash)

- **The 2025 default of muted pastels, generous white space and rounded grotesks made brands interchangeable; uniform calm erased distinction.** (`rgd-soft-minimal-sameness`, both, medium)
  - Decision: If a palette is muted pastel and the type a rounded grotesk, check against category competitors; add one owned, distinctive colour or type decision.
  - Sources: <https://rgd.ca/articles/2026-top-5-branding-trends-of-2025-we-should-stop-repeating-in-2026>
- **Earth tones, recycled textures and organic type became a stock sustainability look, often without the operational change to back it.** (`rgd-sustainability-look-needs-substance`, both, medium)
  - Decision: Do not default to earth tones and organic type for an eco brand; choose them only if the brand can substantiate the signal.
  - Sources: <https://rgd.ca/articles/2026-top-5-branding-trends-of-2025-we-should-stop-repeating-in-2026>

### Creative Boom (Bentzion Goldman, Mother Design)

- **The risk in identity work now is the merely okay brand; push as far as the audience will accept (Loewy's MAYA) rather than sanding work down.** (`creativeboom-maya-over-okay`, both, medium)
  - Decision: Offer at least one palette or pairing option that is clearly more distinctive than category norms, and say what audience acceptance test it must pass.
  - Sources: <https://www.creativeboom.com/insight/how-being-weird-can-save-branding-in-2026/>

### AIGA Eye on Design (Emily Gosling)

- **Brands increasingly commission custom typefaces to stand out on small touchpoints, and variable fonts let one family cover many sizes and contexts.** (`eyeondesign-custom-and-variable-type`, type, medium)
  - Decision: For large identity systems, consider a variable family (one file, many weights and widths) and note when a custom face is worth its cost.
  - Sources: <https://eyeondesign.aiga.org/what-these-4-key-type-design-trends-mean-for-the-future-of-fonts/>

### Asian Paints ColourNext

- **Running since 2003, ColourNext builds an India-focused colour forecast from media analysis, focus groups, expert interviews and workshops on Indian lifestyles.** (`colournext-india-specific-forecast`, colour, medium)
  - Decision: For South Asian audiences, prefer a regional forecast like ColourNext over a global one when a brief asks for trend-led colour, and cite its year.
  - Sources: <https://www.asianpaints.com/colour-next/about-us.html>

## Tensions

### wcag2-vs-apca

- Between: W3C WCAG 2.2, APCA (Andrew Somers), Radix Colors
- Issue: WCAG 2 ratios (4.5:1, 3:1) are the legal and audited standard but overstate contrast for dark colours and ignore font weight; APCA Lc is perceptually better but is not a ratified standard.
- How to decide: Pass WCAG 2.2 AA as the hard floor in every theme, because that is what audits and law test. Then use APCA as a second check for dark mode, thin weights and small text, and raise contrast where APCA says the WCAG pass is weak. Never ship a pair that passes APCA but fails WCAG 2.

### few-typefaces-vs-expressive-pairing

- Between: Massimo Vignelli, Matthew Butterick, Tim Brown, Pentagram (Junki Jung), Creative Boom (Bentzion Goldman)
- Issue: Vignelli and Butterick push economy (a handful of classics, rarely more than two fonts); Brown, Pentagram and recent identity critics argue pairings and type palettes give voice that one face cannot, and that safe sameness is now the bigger risk.
- How to decide: Product UI, documents and long reading: default to one or two families. Brand and editorial expression: a third, expressive face is allowed when it has a named role and rationed moments. Write the role of every face in the pairing record; a face without a role is cut.

### trend-colour-vs-brand-longevity

- Between: Pantone Color Institute, WGSN and Coloro, Asian Paints ColourNext, Pentagram (Philharmonia), RGD (Amelia Nash)
- Issue: Forecasters publish a colour per year; identity practice protects owned colour equity for decades, and critics note trend-following makes brands interchangeable.
- How to decide: Core brand and UI palettes are chosen for longevity, contrast and distinctiveness, never because of a Color of the Year. Trend colours may enter as a seasonal or campaign accent with an end date. Cite the forecast and its year if you use one.

### eye-vs-formula

- Between: Josef Albers, Refactoring UI, Tim Brown, Stripe, Adobe Leonardo, Evil Martians
- Issue: Albers, Refactoring UI and Brown insist the eye decides and formulas are starting points; Stripe, Leonardo and OKLCH advocates generate palettes from perceptual maths and contrast targets.
- How to decide: Use the formula for what maths does well (equal lightness steps, guaranteed contrast, theme regeneration). Use the eye for what it does well (hue character, warmth, pairing feel, how colours interact in layout). The formula sets the floor; perception tunes within it without breaking the contrast guarantees.

### fixed-shades-vs-generated-scales

- Between: Refactoring UI, Adobe Leonardo, Evil Martians (relative colour syntax)
- Issue: Refactoring UI says define shades up front and never generate them on the fly; Leonardo and OKLCH relative colour derive colours at build time or run time.
- How to decide: Generation is fine when it happens once, in a controlled tool, and outputs a fixed, named scale stored as tokens. Ad-hoc lighten()/darken() in components is not. Run-time generation is acceptable only for user-adjustable themes, from stored contrast targets.

### similar-vs-contrasting-pairs

- Between: Google Fonts Knowledge (font matrix), Tim Brown, Matthew Butterick, Adobe Design (Jake Giltsoff)
- Issue: The font matrix favours a shared skeleton; Butterick says any clearly different fonts can mix and that lower contrast sometimes works better; Giltsoff asks for one shared trait and one clear difference.
- How to decide: Require both: one structural kinship (skeleton, x-height or proportion) and one visible difference (serif, weight, width or texture). Reject near-twins with different skeletons outright, since they read as a mistake.

### dynamic-colour-vs-fixed-brand

- Between: Material Design 3, Brand identity practice (Pentagram)
- Issue: Material 3 derives the scheme from a user's wallpaper or source colour; brands want their own colour everywhere.
- How to decide: Classify every colour as brand-fixed, semantic-fixed (error, success) or theme-following. Keep brand and semantic colours fixed and harmonise their hue slightly toward the theme; let surfaces and containers follow the theme.

### latin-first-vs-script-first

- Between: Typotheque and Indian Type Foundry, Ek Type, Google Fonts Noto
- Issue: Most families are Latin-first with other scripts added; Biľak and Rajpurohit say Indic-first gives better Indic forms; Ek Type warns one script tends to dominate.
- How to decide: Choose the family by the product's primary reading script. For India-first or bilingual products, start from a family designed multi-script and judge bilingual samples for even colour and height; do not pair a Latin face with an unrelated Indic face by name or style alone.

### neutral-vs-distinctive

- Between: Bethany Heck, RGD (Amelia Nash), Creative Boom (Bentzion Goldman)
- Issue: Heck values neutral faces as a deliberate voice; trend critics say neutrality has become invisibility.
- How to decide: Neutral type is right when something else in the system carries the identity (colour, imagery, a distinctive display face). If neutral type sits with a muted pastel palette and nothing else owns the brand, add one distinctive decision.

## Dropped or unverified

- **Refactoring UI: tint greys toward the brand's temperature (blue for cool, yellow or orange for warm)**: The section ('Greys don't have to be grey') is in the paid book only. The official preview page does not cover it; the only copies found were an unlicensed flipbook and third-party summaries. Not cited.
- **Material Design 3: a tone difference of 40 or 50 guarantees 3:1 or 4.5:1 contrast**: m3.material.io pages render empty to the fetcher and the material-color-utilities doc opened does not mention contrast deltas. Unverified, left out.
- **Ellen Lupton (Thinking with Type): mixing typefaces guidance**: thinkingwithtype.com returns a WAF block (HTTP 405) to automated clients; the book section (p.54, 2nd ed.) was not readable; only secondary summaries found. Voice left out rather than paraphrased from summaries.
- **Robert Bringhurst: Choosing and Combining Type chapter (pairing by historical period and designer)**: Primary text not reachable; webtypography.net only adapts chapters 2 and 3. Bringhurst is represented only by the scale and measure rules that Rutter quotes.
- **Armin Vit / Brand New on current colour and type trends**: Brand New reviews are behind a subscription wall; the visible review page was by another writer. No Vit-authored principle could be verified. RGD, Creative Boom and Eye on Design stand in for trend commentary.
- **Erik Spiekermann: typefaces-as-clothes analogy and pairing advice from Stop Stealing Sheep**: Book text not reachable; only a shoe-matching exercise was reported second-hand. Kept only the interview-sourced fit-for-the-job principle.
- **Tobias Frere-Jones essays on frerejones.com**: frerejones.com returned HTTP 403 (bot protection). Principles taken from Print and Eye on Design reporting instead, marked medium.
- **Google Fonts Knowledge multi-script / Noto mixing guidance (match weight and width, adjust size per script)**: fonts.google.com Knowledge and Noto pages render client-side; content seen only in search snippets. Not cited.
- **Traditional Indian colour symbolism (festival, regional and ritual colour meanings)**: No well-sourced design-practice source found in the time available; left out to avoid stereotyped claims.
- **Pantone primary pages**: pantone.com returned HTTP 403 to every fetch; principle rests on a Designboom interview with Laurie Pressman and a Mental Floss profile of Leatrice Eiseman (medium).
- **WGSN primary blog**: wgsn.com returned HTTP 403; principle rests on Country and Town House (quoting WGSN colour strategist Clare Smith) and FashionUnited (medium).

## Epistemic notes

- Itten's seventh contrast is listed as "analogous" by the Getty Research Institute and as "simultaneous" by Wikipedia; principles here avoid naming it.
- Pantone, WGSN, Coloro and Asian Paints describe their own processes in promotional terms; none publishes its weighting or validation, so forecasts are treated as cultural signals, not evidence.
- APCA is a candidate method for WCAG 3, which is still a draft; its thresholds come from its author's documentation, not a ratified standard.
- Bringhurst principles reach us through Richard Rutter's web adaptation, which quotes Bringhurst's rule headings; treat them as Bringhurst-as-adapted.
- Several type voices (Frere-Jones, Hische, Spiekermann) rest on a single interview or report each.
