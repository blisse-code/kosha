# The style graph

`data/styles/ (index.json, then <family>/<id>.json)` is a list of styles. Each style is a node; its `relations` are typed edges to other styles. The readable atlas pages are generated from it, so edit the data, then run `node scripts/build-atlas.mjs`.

## Fields

| Field | Meaning |
|---|---|
| `id` | Kebab-case identifier, used in relations and commands |
| `name`, `aka` | Display name and other names |
| `family` | One of: historic, modern-movements, postwar-postmodern, digital-ui, lifestyle-aesthetics, indian-roots, world-traditions, techniques-type |
| `kind` | movement, period, craft-tradition, aesthetic, ui-style, technique or typographic |
| `era` | Start and end years (negative for BCE, `end: null` if ongoing) and a note, for example on revivals or when an internet aesthetic label was coined |
| `origin` | Places, people, institutions and two to four works to study |
| `summary` | What it is, why it arose and what it believed, in at most about 45 words |
| `principles` | The decisions the style makes |
| `visual` | Palette, type, composition, texture and material, motifs, and how it would move |
| `axes` | Seven positions from 0 to 10 (below) |
| `mood`, `best_for`, `avoid_for` | Effect on an audience; contexts where it serves or misleads |
| `prompt_terms` | Precise words that evoke it for image models and briefs |
| `cliches` | Its tired versions |
| `accessibility` | Contrast, legibility or motion risks |
| `cultural_note` | Respectful use, community ownership, sacred elements |
| `signature_moves` | The two to four decisions that make it recognisable; borrow these first when it is an accent |
| `recipe` | How to make it, step by step: the grid or proportion system, the order of moves, tools and production method |
| `excludes` | What it never does (different from clichés, which are tired versions of what it does) |
| `values` | Concrete starting points: `colors` (hex, role, name), `typefaces` (name, role, free alternative, note), `proportions` (grids, ratios, spacing, stroke weights) |
| `relations` | `influenced_by`, `influenced`, `related`, `contrasts`, `blends_well` |
| `blend_notes` | For each `blends_well` partner: what this style supplies, what the partner supplies, the treatment, and a suggested ratio |
| `sources` | At least two authoritative sources (museums, encyclopaedias, institutions, original texts) |

## Axes

| Axis | 0 | 10 |
|---|---|---|
| `ornament` | Austere | Ornate |
| `geometry` | Organic | Geometric |
| `temperature` | Cool | Warm |
| `time` | Historic | Futurist |
| `hand` | Machined | Handmade |
| `volume` | Quiet | Loud |
| `density` | Sparse | Dense |

Scores are relative to the whole of design history, so a "quiet" historic style and a "quiet" interface style get similar `volume` scores.

## How the tool reasons

- **Path:** breadth-first search over all relation types, treated as undirected, so `path` finds the shortest chain of influence or kinship.
- **Blend score (0 to 100):** 55% axis closeness (Euclidean distance over the seven axes), 25% graph closeness (1 divided by the number of hops), 20% if either style lists the other in `blends_well`.
- **Structure and surface:** the style with the highest `geometry − ornament` is suggested as the structure owner.
- **Suggest:** 45% closeness to the axis targets given, 30% overlap with the requested moods, 25% overlap between the purpose text and the style's uses, summary and moods, minus a penalty when the purpose matches `avoid_for`.

These are aids to judgement, not verdicts. Read the entries.

## Adding or changing a style

1. Add or edit the object in `data/styles/ (index.json, then <family>/<id>.json)`, with every field and at least two authoritative sources you have actually read.
2. Add relations in both directions where they are true (if A influenced B, B was influenced by A).
3. Run `node scripts/style-graph.mjs validate`; fix every error and every unknown relation.
4. Run `node scripts/build-atlas.mjs` and `node --test tests/`.
5. Write the summary in your own words. Never copy text from sources.

## How it was built

The first version was researched in November 2026 from museum collections and essays (MoMA, the V&A, the Met, Tate, Cooper Hewitt, the Design Museum, the Rijksmuseum, the National Gallery of Modern Art and the Chhatrapati Shivaji Maharaj Vastu Sangrahalaya, among others), Britannica and Smarthistory, Sahapedia, the Crafts Council of India, India's Geographical Indications registry, and the founding texts of the movements. It started from the style names in Himanshu Bhardwaj's "50 Design Styles Every Designer Should Know for Better Prompting" (UX Planet, 2025), then traced each style to its origins and extended the list well beyond those fifty. No text from that article or any source is reproduced.
