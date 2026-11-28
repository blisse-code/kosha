# Blending styles

## Contents
1. Why blends fail
2. Anchor, accent, seasoning
3. Structure and surface
4. Moving along the axes
5. Compatible, tense and broken blends
6. Using the graph to blend
7. Worked blends
8. Blend checklist

---

## 1. Why blends fail

- **Two loud styles at full volume.** Memphis plus maximal Baroque plus Y2K chrome is noise: nothing leads.
- **Surface soup.** Motifs from four styles pasted onto a layout from none of them.
- **No owner.** Nobody can say which style the piece "is", so nothing is consistent across touchpoints.
- **Contradicting reasons.** Bauhaus's "no ornament for its own sake" and Rococo's "ornament is the point" fighting over the same element.
- **Borrowed without understanding.** Sacred or community motifs used as pattern.

## 2. Anchor, accent, seasoning

| Role | Share of decisions | Owns |
|---|---|---|
| **Anchor** | About 70% | Structure: grid, hierarchy, type system, spacing, the overall attitude to ornament |
| **Accent** | About 20% | One layer of surface or meaning: palette, a motif family, texture, illustration manner, or a typographic voice |
| **Seasoning** | About 10%, optional | One small, specific touch: a single ornament, one colour, one motion signature, one material |

The percentages are a guide to attention. If someone describing the work would name the accent first, the balance is wrong.

## 3. Structure and surface

The most reliable blend: **structure from one style, surface from another.**
- Swiss grid and type hierarchy (structure) with Madhubani line work and palette (surface) makes a clear, rooted editorial system.
- Japandi spacing and restraint (structure) with Art Deco metallic accents and stepped forms used sparingly (surface) makes quiet luxury with a spine.
- Neo-brutalist layout and bold borders (structure) with Kawaii characters (surface) makes a friendly product that still feels direct.

The reverse rarely works: an ornate structure with a minimal surface reads as unfinished.

## 4. Moving along the axes

Each style sits at a position on seven axes (`method.md` section 3). A blend is a movement from the anchor's position.
- **Move one or two axes at a time.** Japandi to "Japandi with warmth" moves temperature up; adding density and volume at once breaks it.
- **Shared axes keep a blend coherent.** Styles that agree on geometry and density can disagree on temperature and still feel like one piece.
- **Opposed axes create tension.** Use it deliberately, and on one axis only: an ornate motif (ornament 9) inside an austere grid (ornament 1) is a strong, memorable contrast; the same contrast on four axes at once is chaos.

## 5. Compatible, tense and broken blends

**Compatible (low risk):** styles connected in the graph by influence or kinship and close on most axes. Bauhaus with Swiss International; Arts and Crafts with Mingei; Wabi-sabi with Japandi; Art Nouveau with Vienna Secession.

**Tense (high reward, needs control):** styles far apart on one or two axes but sharing a principle. Brutalist web with Kawaii (both reject polish); Gothic with Swiss (both are about structure and system); Ukiyo-e with Synthwave (both are about flat colour and an idealised world). These make the most memorable work when the anchor is held firmly.

**Broken (avoid unless the point is irony):** styles that contradict each other's reasons on several axes with no shared principle, and blends that turn a sacred tradition into decoration for an unrelated product.

## 6. Using the graph to blend

```
node scripts/style-graph.mjs blend <anchor> <accent>
```

The tool reports:
- **Score (0 to 100)** from axis closeness, graph distance and listed `blends_well` relations.
- **Shared axes**, where they agree (the blend's common ground).
- **Clashing axes**, where they differ by 5 or more (where tension lives; keep it to one or two).
- **Path**, the chain of influence or kinship that connects them, which often names a third style that bridges them.
- **A suggested split**: which style should own structure and which surface, based on which is more geometric and less ornate.

A low score is not a veto. It means: choose this pairing only as a deliberate tension blend, and say why.

## 7. Worked blends

These show the reasoning. Adapt them to the brief in front of you.

**A fintech app for first-time investors in India.** Anchor: Swiss International (clarity, trust, data hierarchy). Accent: Indian truck art (hand-lettered warmth and colour, used only in illustration and celebration moments). Seasoning: one Kolam-inspired line pattern for empty states, drawn new rather than copied. Leave out: the full truck-art palette in the core interface, ornament on any number a person must read.

**A tea brand from Assam selling abroad.** Anchor: Mingei (honest material, the maker's hand). Accent: Company School botanical painting (precise, documentary plant studies with a colonial history to treat critically). Seasoning: a single gold foil line. Leave out: "exotic India" clichés, elephants and paisley as filler.

**A developer tool launch.** Anchor: Brutalist web (raw structure, monospace, visible system). Accent: Swiss International type hierarchy. Seasoning: one Synthwave gradient in the launch film only. Leave out: neon everywhere, fake terminal typing effects.

**A museum exhibition on monsoon architecture.** Anchor: Indian modernist architecture (Doshi's and Correa's climate-led forms, brick, shade, courtyards). Accent: Bauhaus typography (the exhibition's modernist lineage). Seasoning: Jali patterns as light and shadow in the space, built rather than printed. Leave out: monsoon clichés of grey rain and umbrellas.

## 8. Blend checklist

- [ ] One anchor owns structure; it is named.
- [ ] The accent owns one layer only.
- [ ] Tension, if any, sits on one or two axes and is intended.
- [ ] Each borrowed element's original reason still makes sense here.
- [ ] No sacred or community-held motif is used as decoration.
- [ ] The blend works on the smallest touchpoint (an icon, a favicon, a notification) as well as the hero.
- [ ] Someone could describe it in one sentence.
