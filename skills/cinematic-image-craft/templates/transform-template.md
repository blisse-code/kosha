# Transform Template: The Workhorse Skeleton

Use this template for every prompt transformation. Fill each layer with specifics. Skip a layer only consciously, never by accident.

## The seven-layer build

### Layer 1: Subject and primary action (10–15 words)
Who, what, where, doing what. Concrete. Specific. No adjectives yet.

**Template**: `[subject with one descriptive detail] [verb in present participle] [object or context]`

**Examples**:
- "Elderly Tamil fisherman repairing a torn net"
- "Young South Asian woman in linen kurta standing at a kitchen window"
- "Two boys playing cricket on a flooded street"

### Layer 2: Composition and frame (15–20 words)
Composition grid, camera angle, distance, position in frame, depth layers.

**Template**: `[composition grid choice], [camera angle and height], [shot size], [foreground/midground/background or position in frame]`

**Examples**:
- "Dynamic symmetry diagonal composition, low angle from worm's eye, medium close-up, subject on descending diagonal from upper-left"
- "Centered framing with mirror symmetry, eye level, full body shot, subject filling the geometric heart of the frame"
- "Subject pushed to lower-right quadrant with three-quarters empty foggy sky above, eye level, environmental wide shot"

### Layer 3: Lighting (20–30 words)
Source, direction, quality, modifier, ratio, color temperature.

**Template**: `[source] from [direction], [quality and modifier], [contrast ratio], [color temperature], [optional second light source for mixed temperature]`

**Examples**:
- "Cool north window light from camera-left at 6500K, soft and diffused, 1:4 classical ratio, motivated by visible window"
- "Mixed temperature with warm tungsten practical at 2700K from upper-right and cool blue twilight at 7500K through the doorway, two-source collision on subject's face"
- "Single hard hot top light from directly overhead, eyes falling into shadow, 1:8 dramatic ratio, Robert Richardson signature"

### Layer 4: Camera, lens, aperture (15–20 words)
Body, focal length, aperture, ISO if relevant. The EXIF triad pulls professional photography priors.

**Template**: `shot on [camera body], [focal length] at [aperture], ISO [if specified]`

**Examples**:
- "Shot on Hasselblad H6D-100c medium format, 80mm at f/2.8, ISO 200"
- "Shot on Leica M11 with 35mm lens at f/2.0, ISO 800"
- "Shot on ARRI Alexa Mini LF with 50mm Master Prime at T2.8"

### Layer 5: Color, palette, film stock (15–20 words)
Palette structure, tonal range, film stock or grade reference, grain and texture.

**Template**: `[palette structure], [tonal range], [film stock reference], [grain and texture]`

**Examples**:
- "Restrained palette of cool greys and warm wood with single red accent, low-key tonal range, Kodak Portra 800 grain, slight halation around practical lights"
- "Restricted earth palette in burnt umber and ochre, full midtone range, shot on Kodak Vision3 250D, naturalistic grain"
- "Monochromatic cool blue with single warm window glow, crushed blacks holding detail, CineStill 800T heavy red halation"

### Layer 6: Story residue and props (15–25 words)
One or two specific props that imply narrative. One detail that contradicts the obvious mood.

**Template**: `[primary story prop or environmental detail], [posture and gaze and expression], [optional contradiction element]`

**Examples**:
- "Half-packed suitcase visible in the reflection of the window glass, her gaze fixed on something outside, wedding ring on a chain around her neck rather than her finger"
- "Phone face-down on the table, hands gripped tight at her sides, the laughter does not reach her eyes"
- "Single houseplant thriving in the window light, his hand resting on a closed book, the lamp on but the room dim"

### Layer 7: Style anchor and parameters (10–15 words)
One cinematographer, photographer, or movement reference. Aspect ratio. Model-specific parameters.

**Template**: `[single anchor reference], [aspect ratio], [model-specific parameters]`

**Examples for Midjourney**:
- "Roger Deakins cinematography with motivated practical light --ar 4:5 --style raw --stylize 250"
- "Emmanuel Lubezki natural-only naturalism --ar 21:9 --stylize 100"
- "Gregory Crewdson cinematic tableau --ar 16:9 --style raw --stylize 400"

**Examples for Flux**:
- "Roger Deakins cinematography with motivated practical light, aspect ratio 4:5 vertical"

## The full assembly order

When you write the prompt, assemble in this order. Token weighting in diffusion models means earlier tokens matter more.

```
[Layer 1: Subject and action]
[Layer 2: Composition and frame]
[Layer 3: Lighting]
[Layer 4: Camera, lens, aperture]
[Layer 5: Color and film stock]
[Layer 6: Story residue]
[Layer 7: Style anchor and parameters]
```

## Word count guidance

- **Midjourney v7/v8**: total 60–80 words
- **Flux 2 Pro**: total 150–200 words
- **Flux 1.1 Pro**: total 100–150 words
- **Ideogram v3**: total 80–120 words
- **GPT Image 2**: total 100–150 words

Over budget? Cut adjectives and double-specified items first. Never cut the EXIF triad. Never cut the lighting direction.

## The deliverable: what to return to the user

For every prompt transformation, return:

### 1. The restructured prompt
One coherent prompt assembled in the assembly order. This is the deliverable. The user pastes this into their image model.

### 2. The two-line rationale
Two sentences explaining:
- Sentence 1: the composition grid and pattern interrupt choice you made
- Sentence 2: the lighting move and the story residue choice you made

This teaches the user what to do next time.

### 3. Optional variation note
One or two single-element swaps the user can try without rewriting the whole prompt. For example:
- "Swap to 'Bradford Young cinematography' for a low-key crushed-black version"
- "Swap to '21mm wide' and 'subject in lower-right corner' for an environmental wide alternative"

## What to avoid in every transformation

- Em dashes anywhere
- "Cinematic," "beautiful," "stunning," "masterpiece" as load-bearing words
- More than one cinematographer per prompt
- More than three style references total
- Self-contradicting instructions
- AI marker phrases: "delve," "tapestry," "navigate complexities," "ethereal essence," "embodies the spirit," "in the realm of," "at its core," "leverage," "seamlessly"
- Adjective stacks that lack technical backing

## A finished example using the template

**User prompt**: "A woman in a kitchen, cinematic"

**Your transformation**:

> South Asian woman in unbleached linen kurta standing at a north-facing kitchen window holding an enamel cup, three-quarter back-lit composition with subject on the right vertical third and brass tap blurred in the foreground lower-left, cool north window light as key at 6500K with warm tungsten practical lamp at 2700K creating mixed-temperature collision on her face, shot on Hasselblad H6D-100c medium format 80mm at f/2.8, restrained palette of cool greys and warm pine wood with single saturated red bindi, half-packed suitcase visible in the reflection of the window glass behind her, Roger Deakins cinematography with motivated practical light and deep shadow retaining detail --ar 4:5 --style raw --stylize 250

**Rationale**:
- Composition: subject on right vertical third with foreground occlusion from blurred brass tap creates a frame-within-frame effect and adds depth, pattern interrupt is the unexpected foreground.
- Lighting: mixed color temperature between cool window light and warm practical lamp is the single most cinematic move in still photography, story residue is the suitcase reflected in the window.

**Variation**:
- Swap "Roger Deakins" for "Bradford Young" and "low-key crushed blacks" for a darker version where shadow is the subject.
