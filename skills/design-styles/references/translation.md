# Translating a style into decisions

A style becomes real only as decisions. This file turns an atlas entry (or a blend) into the choices each medium needs.

## Contents
1. The decision sheet
2. Interfaces
3. Print, packaging and editorial
4. Brand identity
5. Motion
6. Image and video generation
7. Spaces and environments
8. Copy and tone

---

## 1. The decision sheet

Fill this for the anchor, then adjust each line for the accent and seasoning.

| Decision | Read from the atlas | Decide |
|---|---|---|
| Type | `visual.type`, period and place | A display face and a body face; free or licensed; scripts needed (Latin, Devanagari, Bengali, Tamil...) |
| Colour | `visual.palette` | Roles (ground, ink, accent, signal), contrast pairs, dark mode |
| Layout | `visual.composition`, `axes.density` | Grid, margins, rhythm, symmetry or asymmetry |
| Shape | `axes.geometry`, `visual.motifs` | Corner radii, line weights, the dominant forms |
| Texture and material | `visual.texture_material`, `axes.hand` | Flat, printed, woven, carved, glossy; digital or real |
| Imagery | `visual.motifs`, `origin.works` | Photography, illustration manner, iconography |
| Motion | `visual.motion`, `axes.volume` | Personality bundle and one signature move |
| Voice | `mood` | How the words sound |

## 2. Interfaces

- **Structure first.** Most styles must bend to interface conventions: navigation, form controls, focus states and error states stay recognisable. Apply the style to type, colour, imagery, illustration, empty states and moments, and keep controls conventional.
- **Density follows use.** A dense, ornate style can live in a marketing page; a tool used daily needs the anchor's quietest version.
- **UI-native styles have known costs:** glassmorphism and liquid glass reduce text contrast over busy backgrounds (add a solid fallback and test contrast on real content); neumorphism makes controls hard to distinguish (avoid for interactive elements); skeuomorphism ages fast; neo-brutalism's heavy borders and offsets crowd small screens.
- **Scripts and languages.** If the style comes from a region with its own scripts, design the type system for them from the start (Devanagari, Bengali, Tamil and Urdu have different vertical metrics and need their own faces; Noto, Mukta, Hind, Tiro and Anek families cover many).

## 3. Print, packaging and editorial

- Production method shapes the style: letterpress, risograph, screen print, foil, emboss and offset each have their own honest look; a style that needs a technique the budget cannot afford should be adapted, not faked.
- Packaging is seen at arm's length and across a shop: the style's motif must read at small size and from two metres.
- Editorial carries long reading: the anchor's body type must be comfortable for paragraphs, whatever the display face does.

## 4. Brand identity

- An identity needs range: a style must work on a favicon, a vehicle, a document template and a campaign. Test the smallest and the largest use first.
- Ownability: take the style's way of deciding, then make one decision no one else in the category has made (a colour, a shape, a typographic habit).
- Identities that draw on a living craft tradition should involve or credit the craft community (`cultural-respect.md`).

## 5. Motion

Map the blend to a personality bundle in the `motion-design` skill:

| Style character | Bundle |
|---|---|
| Swiss, Bauhaus, Brutalist, Utilitarian | Precise |
| Japandi, Wabi-sabi, Scandinavian, Mingei, Light Academia | Calm |
| Memphis, Kawaii, Pop Art, Y2K, Indian truck art | Lively |
| Baroque, Art Deco, Synthwave, Mughal court painting, festive Indian work | Expressive, at the chosen moments only |

Give each direction one signature move rooted in the style: a Bauhaus geometric build, a Japandi slow reveal with long settle, an Art Deco symmetric unfold from the centre, a Madhubani line that draws itself.

## 6. Image and video generation

A good prompt is a style direction in compressed form:
1. **Subject and action** in plain words.
2. **Anchor style** by its precise name, plus two or three `prompt_terms` from its entry.
3. **Accent** as one or two specific traits, not a second style name at full strength.
4. **Medium and technique** (gouache on handmade paper, risograph two-colour print, 35 mm photograph, isometric vector).
5. **Composition and light**.
6. **Palette** with two to four colours named.
7. **Negative prompt:** the entry's `cliches`, plus anything that would misuse a cultural element.

Avoid naming living artists as style instructions; describe the qualities instead.

## 7. Spaces and environments

Styles born in architecture and craft (Gothic, Indo-Saracenic, Brutalism, Indian modernism, Mingei, Japandi) carry ideas about light, climate, material and how bodies move. In exhibitions, retail and events, use those ideas (shade and filtered light from Jali, the courtyard, the honest material) rather than printing the style onto walls.

## 8. Copy and tone

Words carry style too. A Swiss direction wants short, plain sentences; Art Deco wants confident, polished phrasing; Kawaii wants warmth and play; Brutalist wants blunt, literal labels. Write one example headline and one interface message in the direction's voice.
