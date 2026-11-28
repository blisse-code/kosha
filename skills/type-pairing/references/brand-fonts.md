# Working with brand fonts

A brand's typeface is part of its identity, often bought, sometimes commissioned. The job is to build around it, never to replace it.

## Contents
1. The rule
2. Finding companions
3. Licences, and what each one lets you do
4. Web fallbacks
5. Missing scripts
6. Prototyping with free relatives
7. Writing it down

---

## 1. The rule

**The brand core wins and the style adapts.** If a brand guide names a face, that face stays in the role the guide gives it. A style direction from `design-styles` can change the companions, the scale, the weights in use and the way type is set, but not the brand face. Pass it as the anchor:

```
node scripts/type-pair.mjs pair "Söhne" --role display
node scripts/type-pair.mjs pair "Kohinoor Devanagari" --script devanagari --any
```

The anchor appears in every suggestion, is exempt from the free filter and from the overused penalty (a brand may require Inter or Montserrat), and its licence limits are stated. If the brand face is unsuitable for a role, say so and suggest a companion for that role; do not swap it quietly.

When a brand names two faces, check the pair with `check` and set only what is missing (usually a mono, a script partner or a scale).

## 2. Finding companions

1. **Ask the brand's foundry first.** Many brand faces have siblings: a serif, a mono, a condensed or script extension. A sibling beats any outside pairing.
2. **Then the matrix.** `pair` ranks companions by class contrast, body suitability and script coverage. A humanist sans brand face usually wants an old-style or transitional serif; a geometric brand face wants a didone or transitional serif for editorial work, or a humanist sans for long UI text.
3. **Match the brand's era and intent.** A 1920s geometric sits well with a classical serif, not a 1970s soft one.
4. **Test in the brand's real content:** its headlines, its product names, its numerals, every language it publishes in.

## 3. Licences, and what each one lets you do

| Licence | Web self-hosting | App embedding | Modify or subset | Main limit |
|---|---|---|---|---|
| OFL-1.1 (most Google, Fontsource, Velvetyne, League faces) | Yes | Yes | Yes; a modified version must drop any Reserved Font Name | Cannot sell the fonts on their own |
| Apache-2.0 (Arimo, Tinos, Cousine) | Yes | Yes | Yes | Keep the notice |
| UFL-1.0 (Ubuntu) | Yes | Yes | Yes, renamed | Keep the licence |
| ITF-FFL (Fontshare's ITF faces) | Free for commercial work | Read the licence before bundling | No | Not open source: no redistribution, resale or modification, so it cannot go into an open-source repository or a template you sell |
| adobe-cc (Adobe Fonts) | No: web only through an Adobe-hosted web project | Not covered | No | Needs an active subscription; desktop sync and web projects stop when it ends |
| commercial (foundry retail) | Only with a web licence, often priced by traffic | Only with an app licence | Per licence | Desktop, web, app, broadcast and logo rights are separate purchases |

Practical points:
- **Self-hosting is the default for products.** It avoids third-party requests and privacy questions, and keeps working offline. OFL and Apache faces allow it; adobe-cc never does.
- **Apps and games need explicit embedding rights.** Adobe Fonts does not grant them; many foundry desktop licences do not either.
- **Logos and wordmarks** made from a typeface are usually fine under OFL and most retail licences, but check the foundry's terms when the wordmark will be trademarked.
- **Trials are not licences.** Pangram Pangram, Klim, Grilli Type and others offer trial fonts for testing only.
- **Record the licence** in the type spec: who bought it, which uses, and which domains or apps.

The tool attaches these limits to its warnings, so a direction built on a paid face always says what it costs and where it can be used.

## 4. Web fallbacks

Every brand font needs a fallback that holds the layout while it loads and covers any reader without it.

1. List the brand face, then its closest free relative, then system faces and a generic family. The tool does this:
   ```
   font-family: "Söhne", Switzer, system-ui, sans-serif;
   ```
   Load the free relative only if you self-host it; otherwise drop it from the stack.
2. Match metrics to prevent layout shift: define a fallback `@font-face` over a local system font with `size-adjust`, `ascent-override` and `descent-override` tuned to the brand face.
3. Use `font-display: swap` for body text and `optional` for decorative display faces.
4. Preload only the one or two files the first screen needs.

## 5. Missing scripts

When the brand face lacks a script the product needs:
1. Check whether its foundry sells a matched extension (Fedra Sans has Arabic, Devanagari and Hebrew members; Graphik has Graphik Arabic; Kohinoor has Bangla, Telugu and Gujarati).
2. Otherwise choose a partner whose structure matches (`pair <brand> --script <script>` names one) and adjust its size so the two scripts look the same size in a mixed sentence.
3. Write the partner into the brand's type spec, so the next team does not choose another.

## 6. Prototyping with free relatives

`data/commercial-alternatives.json` maps about 200 paid, system and unlisted faces to their closest free relatives. These are judgement, never exact matches:
- Use them for prototypes, pitches and when the licence is pending.
- Never ship a free relative as if it were the brand face: metrics, details and spacing differ.
- When a relative is listed as loose (Palatino, Univers, Century Schoolbook), say that the substitute is approximate.

## 7. Writing it down

A type spec for a brand states, for each role: the face and weights, the licence and who holds it, the scripts and their partners, the CSS stack, the scale with sizes and line heights, and the rules (no tracking on Devanagari, real italics only, minimum sizes). The output format in SKILL.md is the short version of that spec.
