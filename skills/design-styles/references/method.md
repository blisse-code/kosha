# Method: from a brief to a style

## Contents
1. The brief questions
2. From purpose to moods
3. From moods to axes
4. Shortlisting
5. Choosing between candidates
6. Giving alternatives
7. When to use no recognisable style at all

---

## 1. The brief questions

Ask these in one message, with example answers, and infer what you can:

| Question | Why it matters |
|---|---|
| What must this make people do, think or feel? | The style serves that, or it is decoration |
| Who sees it, where, and what is their visual culture? | A style reads differently in Jaipur, Berlin and São Paulo, and across generations |
| What is the medium? | Interface, print, packaging, motion, image, environment, product; each limits which decisions transfer |
| What exists already? | Logo, colours, type, past campaigns; a style that ignores them breaks the brand |
| How long must it last? | Trend aesthetics (Y2K, coquette) date fast; movements with principles (Swiss, Bauhaus, Mingei) last |
| What constraints apply? | Accessibility level, performance budget, print method, budget, regulation |
| Whose traditions might it touch? | Community-held crafts and sacred motifs need care (see `cultural-respect.md`) |

## 2. From purpose to moods

Write three to five mood words that describe the effect on the audience, not the look. "Trustworthy, calm, quietly expert" is a mood; "beige and rounded" is a look.

Common purposes and the moods they usually need:

| Purpose | Moods |
|---|---|
| Ask for money or health data | Trustworthy, calm, precise, warm enough to feel human |
| Sell something luxurious | Restrained, confident, crafted, unhurried |
| Get a young audience to try something | Playful, surprising, direct, a little irreverent |
| Teach or explain | Clear, patient, structured, friendly |
| Mark a cultural or festive moment | Celebratory, rooted, generous, specific to the occasion |
| Signal technical power | Precise, fast, unornamented, confident |
| Build a community | Inclusive, handmade, warm, open |

## 3. From moods to axes

Every style in the atlas has seven positions from 0 to 10. Choose targets for the ones that matter and leave the rest open.

| Axis | 0 | 10 | Ask |
|---|---|---|---|
| `ornament` | Austere | Ornate | How much decoration does the purpose tolerate? |
| `geometry` | Organic | Geometric | Should it feel grown or constructed? |
| `temperature` | Cool | Warm | Clinical and distant, or close and human? |
| `time` | Historic | Futurist | Rooted in the past or pointing forward? |
| `hand` | Machined | Handmade | Industrial precision or visible craft? |
| `volume` | Quiet | Loud | Does it whisper or shout? |
| `density` | Sparse | Dense | Lots of space or lots of content? |

Two or three firm targets are enough. Fixing all seven over-constrains the search.

## 4. Shortlisting

Run `node scripts/style-graph.mjs suggest` with the purpose text, moods and axis targets. It ranks styles by axis distance, mood overlap and purpose overlap with `best_for`, and drops any whose `avoid_for` matches the purpose.

Then read the top five or so entries in full. For each, ask:
- Do the reasons behind this style match this purpose? (Bauhaus was about mass production for ordinary people; that fits a public service, less so a perfume.)
- Will this audience read it the way we intend? (Gothic blackletter reads as heavy metal to some, as heritage beer to others, as a newspaper masthead to others.)
- Will it last as long as the work must?
- Does it carry a cultural or political history that matters here?

## 5. Choosing between candidates

Score each surviving candidate from 1 to 5 on:
1. **Fit:** serves the purpose and moods.
2. **Distinctiveness:** competitors are not already using it in this category.
3. **Range:** it can stretch across every touchpoint needed (a screen, a box, a poster, a motion sting).
4. **Feasibility:** the team, the budget and the production method can execute it well.
5. **Longevity:** it will not date before the work's end of life.

Choose the anchor with the highest total, breaking ties on fit.

## 6. Giving alternatives

When the brief is open, give three directions that differ in a meaningful way, not three colourways of one idea:
- **The expected-done-brilliantly:** the category's natural style, executed with unusual craft.
- **The adjacent:** a style one or two steps away in the graph that reframes the product.
- **The bold:** a deliberate tension blend that would be memorable if the client is brave.

Each gets the full direction format from SKILL.md and one sentence on the risk it carries.

## 7. When to use no recognisable style at all

Some work should not look like any style: public safety information, medical instructions, legal notices, core product interfaces used for hours a day. There, choose clarity conventions (the platform's own interface conventions, plain editorial typography) and let a style appear only in small, controlled places (an illustration, a launch moment).
