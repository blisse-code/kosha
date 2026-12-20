---
name: design-styles
description: "Choose, blend and apply visual styles with taste for any design or creative work, from a sourced knowledge graph of 270+ styles: history, movements, digital UI, lifestyle aesthetics, Indian roots (Madhubani, Warli, Kalamkari, Indo-Saracenic, Indian modernism) and world traditions (kintsugi, Rinpa, shodō, Chinese calligraphy, Iznik, Mexican muralism and more). Use when someone asks for a look, direction, moodboard, art direction, identity, UI style or image prompt, says \"make it feel like...\", \"what style fits?\", \"mix X with Y\" or \"it looks generic\", or names a style. Turns a purpose into an anchor, an accent and a seasoning, translates the blend into type, colour, layout, texture, imagery and motion, and critiques it for clichés, accessibility and respect for living traditions. Reads a brand guide in any format and weaves it with a style: the brand keeps its colours, fonts and rules; the style decides how they are used. Read-only tools, no dependencies."
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Design styles

A style is a set of decisions someone already made, for reasons, at a time and place. Using one well means knowing those reasons: why Bauhaus stripped ornament, why Art Deco loved the machine and the jeweller at once, why a Warli figure is a circle and two triangles. Blending styles well means borrowing those decisions on purpose, not mixing their surfaces until nothing means anything.

This skill gives the agent three things:
1. **An atlas.** A knowledge graph of 270+ styles, each with origin (places, people, institutions, works), principles, signature moves, a step-by-step recipe for making it, what it never does, concrete starting values (colours, typefaces, proportions), visual traits, seven position axes, moods, uses, clichés, accessibility risks, cultural notes, relations to other styles and authoritative sources. The data is in `data/styles/ (index.json, then the <family>-<n>.json file it names)`; readable pages per family are in `references/atlas/`.
2. **A method.** How to read a brief, choose an anchor style, blend it with an accent and a seasoning, translate the result into concrete design decisions in any medium, and critique it.
3. **A tool.** `scripts/style-graph.mjs` searches the atlas, shows a style, walks its relations, finds paths between styles, scores how two styles blend, and shortlists styles for a brief.

## The non-negotiables

1. **Purpose before style.** Name what the work must do, for whom, where, and for how long, before naming any style. A style is chosen because it serves that, never because it is fashionable.
2. **Know the origin.** Before using a style, read its atlas entry: the reasons behind its decisions decide which of them still make sense here.
3. **One anchor.** Every piece has one dominant style that owns its structure. Accents season it; they do not compete with it.
4. **Blend decisions, not surfaces.** Borrow a style's way of deciding (its grid, its attitude to ornament, its relation to the hand) rather than pasting its motifs.
5. **Respect living traditions.** Many styles belong to communities who still practise them. Sacred or community-owned motifs are not decoration; credit, collaborate, or leave them out (`references/cultural-respect.md`).
6. **Clichés are failures of attention.** Every style has a tired version (Art Deco as gold fans, Japandi as beige, vaporwave as a Greek bust). Name it and avoid it.
7. **Accessibility survives the style.** Contrast, legibility, motion safety and clear structure hold in every style. When a style fights them, the style bends.
8. **Show the reasoning.** Every direction comes with why it fits, what it borrows from where, and what it deliberately leaves out.

## Workflow

### 1. Read the brief
Extract, or ask for in one message: the purpose, the audience and their culture, the medium (interface, print, packaging, motion, image, space, product), the brand's existing assets, the constraints (accessibility, performance, production method, budget) and the lifespan (a campaign lasts weeks; a design system lasts years). See `references/method.md`.

### 2. Shortlist
Translate the brief into target moods and axis positions, then shortlist:

```
node scripts/style-graph.mjs suggest --for "meditation app for first-time users" --mood calm,warm,trustworthy --axes ornament=2,volume=2,hand=6
```

Read the top entries in the atlas. Drop any that fail the brief's culture, accessibility or lifespan.

### 3. Choose and blend
Pick one **anchor** (about 70% of the decisions), one **accent** (about 20%) and at most one **seasoning** (about 10%). Check the pair:

```
node scripts/style-graph.mjs blend japandi wabi-sabi
```

Follow the blend grammar in `references/blending.md`: structure from one, surface from another; move along one or two axes at a time; tension only on purpose.

### 4. Translate
Turn the blend into decisions per medium: type pairing, palette, grid and density, shape language, imagery and illustration direction, texture, iconography, motion personality, copy tone. See `references/translation.md`. For motion, map the blend to a personality bundle in the `motion-design` skill.

### 5. Write the direction
Deliver it in the format below, with two or three alternatives when the brief is open.

### 6. Critique
Run the rubric in `references/taste.md` and the cultural checks in `references/cultural-respect.md`. Revise until it passes. If an image model is involved, also give the prompt and the negative prompt.

## Working with a brand

When a brand guide exists, the brand core wins and the style adapts: the brand's colours, fonts and rules stay exactly as given; the style decides structure, layout, texture, imagery, motion and how the brand's colours and type are spent.

1. Read the guide, in whatever form it comes, into `brand.json` (`references/brand-intake.md`; `scripts/brand-read.mjs` reads tokens, CSS, Markdown, CSV, HTML and SVG directly).
2. `node scripts/brand-weave.mjs match brand.json` ranks the styles the brand already sits near, by colour, type and mood.
3. `node scripts/brand-weave.mjs weave brand.json <style-id>` writes the weave: what the brand keeps, what the style brings, how each style colour role maps onto a brand colour, the full light and dark palette, the type pairing with companions for empty roles, and the conflicts with how to settle each one.

brand-weave uses the sibling skills `color-palette` and `type-pairing` when they are available beside this one.

## Output: a style direction

```
Direction: <a short name for the blend, e.g. "Monsoon Bauhaus">
Anchor: <style> (why it fits the purpose, which of its decisions you keep)
Accent: <style> (what you borrow: surface, motif, colour, attitude)
Seasoning: <style or none> (one small, specific touch)
Leave out: <the clichés and decisions you deliberately reject>
Type: <display + body pairing, with reasons>
Colour: <palette with roles and contrast notes>
Layout and density: <grid, spacing, rhythm>
Shape, texture, imagery: <specifics>
Motion: <personality bundle and one signature move>
References: <3-5 real works from the atlas entries to study>
Cultural note: <credit, collaboration or restraint needed, or none>
Accessibility: <the risks of this style and how they are handled>
Prompt (if generative): <one paragraph> | Negative: <what to exclude>
```

## Reference files

| File | Read when |
|---|---|
| `references/method.md` | Reading a brief, turning purpose into moods and axes, choosing between candidates |
| `references/blending.md` | Combining styles: the grammar, ratios, compatible and tense pairs, worked blends |
| `references/translation.md` | Turning a style or blend into type, colour, layout, imagery, motion and copy decisions per medium |
| `references/taste.md` | Critiquing work: what separates award-level work from competent work, the rubric, cliché checks |
| `references/cultural-respect.md` | Any style rooted in a living community, Indian and other traditions, sacred motifs, crediting artisans |
| `references/atlas/index.md` | The full list of styles by family, with one line each |
| `references/atlas/<family>.md` or `<family>-<n>.md` | Full entries for one family (large families are split into numbered parts) |
| `references/graph.md` | How the graph is built, its fields and axes, and how to add a style |
| `references/brand-intake.md` | Reading a brand guide in any format into brand.json, before weaving it with a style |

## The graph tool

`scripts/style-graph.mjs` needs Node 18 or later and nothing else. It only reads `data/styles/ (index.json, then the <family>-<n>.json file it names)`: no network, no writes, no child processes.

| Command | Does |
|---|---|
| `list [--family <id>] [--kind <kind>]` | List styles |
| `find <words>` | Search names, aliases, moods, motifs and summaries |
| `show <id>` | One style in full |
| `related <id>` | Its influences, descendants, relatives, contrasts and good blends |
| `path <a> <b>` | The shortest chain of influence or kinship between two styles |
| `blend <a> <b> [<c>]` | Compatibility score, shared and clashing axes, the bridging path, the treatment and ratio for listed pairs, the anchor's recipe, and what to borrow from and keep out of each accent |
| `suggest --for <text> [--mood <list>] [--axes k=v,...] [--avoid <ids>]` | A ranked shortlist for a brief |
| `families` | Families with counts |
| `validate` | Checks every entry and every relation in the data |

Add `--json` to any command for machine output.
