---
name: cinematic-image-craft
description: Transform any text-to-image prompt into an award-worthy, scroll-stopping, cinematically composed version. Articulates camera angle, focal length, aperture, subject posture, expression, props, lighting direction and quality, color palette, film stock, composition grid (dynamic symmetry, golden ratio, centered, asymmetric), depth layers, and pattern interrupt mechanics for the 1.3-second scroll test. Use whenever the user asks for a cinematic prompt, award-worthy image, scroll-stopping visual, magazine cover, editorial shot, or any image that needs gallery-worthy presence on Midjourney v7/v8, Flux 1.1 or 2 Pro, Ideogram v3, GPT Image 2, Imagen, or similar models. Trigger phrases include "cinematic version", "award worthy", "scroll stopping", "this looks flat", "feels like stock", "editorial", "magazine cover", "gallery worthy", "shoot this like Deakins", or any brief pairing subject with mood. Built from Sony World Photography Awards, World Press Photo, and ASC cinematographer studies.
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Cinematic Image Craft

A skill for transforming text-to-image prompts into award-worthy, scroll-stopping, cinematically composed instructions that get pro results from Midjourney, Flux, Ideogram, GPT Image, and similar models.

## What this skill is for

The user has a prompt. It is flat, generic, or reads like stock. They want it to look like it could win at Sony World Photography Awards, World Press Photo, or stop a thumb mid-scroll on Instagram. This skill turns the flat brief into a layered, technically specific, compositionally novel prompt that pulls professional photography priors out of the model.

## Core principle

Generic adjectives produce generic outputs. "Beautiful," "stunning," "cinematic" are noise to the model: every prompt has them. What pulls award-quality from a diffusion model is specificity, technical vocabulary, and unexpected pattern. A model trained on millions of EXIF-tagged professional photos has learned that "shot on Hasselblad H6D-100c, 80mm at f/2.8, side-lit by north-facing window, Cove lighting bounced off unbleached muslin" is the language of expensive photography. It renders accordingly.

Three things separate scroll-stopping work from feed-blurring work:

1. **Pattern interrupt** before composition. The brain has 1.3 seconds to decide whether to keep scrolling. Spatial novelty, unusual cropping, off-center placement, unexpected color, or extreme close-up break autopilot.
2. **Technical specificity** before adjectives. Replace "cinematic lighting" with the lighting setup, direction, modifier, and ratio. Replace "shallow depth of field" with the lens, aperture, and distance.
3. **Single-frame story** before mood. The viewer should be able to write a one-sentence story about what happened just before this frame. Without that, the image is wallpaper.

## The transformation workflow

When you receive a prompt to transform, work through these six layers. You do not have to use every layer for every image, but you must consciously skip one rather than forget it.

### Layer 1: Intent and anchor

Read the user's prompt. Identify:
- The subject (what or who)
- The implied mood or vibe (what feeling the user wants)
- The platform or use case (magazine cover, Instagram feed, gallery print, editorial spread, ad campaign)
- The aspect ratio implied or stated

Pick one **anchor reference** to ground the look. This can be a named cinematographer (Roger Deakins, Emmanuel Lubezki, Bradford Young, Robert Richardson, Greig Fraser), a film stock (Kodak Portra 400, Fuji Pro 400H, CineStill 800T, Kodak Vision3 250D), a publication signature (i-D editorial, Aperture, National Geographic, Saturdays Magazine, Vogue Italia), or a movement (New Topographics, Magnum street, Dutch Golden Age painting). One anchor only. Two anchors fight each other in latent space.

See `references/cinematographer-references.md` for palette signatures.
See `references/color-and-film.md` for film stock signatures.

### Layer 2: Composition and frame

Pick a composition grid intentionally. Rule of thirds is the default and the model already defaults to it. Choose something else when possible:

- **Dynamic symmetry** for rhythm and dynamism (diagonal grid, key elements on diagonals)
- **Golden ratio** for classical beauty (1:1.618)
- **Centered framing** for confrontation, order, uncanny perfection (Wes Anderson, Kubrick)
- **Asymmetric weighting** for energy and unease
- **Negative space dominance** for isolation, vulnerability, scale
- **Extreme close-up or extreme wide** for pattern interrupt

Then specify depth layers explicitly: what is in foreground, midground, background. Award images almost always have three distinct planes.

See `references/composition-mastery.md` for the full grid system and depth choreography.

### Layer 3: Camera, lens, and viewpoint

This is where most flat prompts fail. State:

- **Camera body** (Hasselblad H6D-100c, Phase One XF, ARRI Alexa, Canon R5, Leica M11, Sony A1, Fujifilm GFX 100)
- **Focal length in mm** (24mm wide, 35mm reportage, 50mm natural, 85mm portrait compression, 135mm isolation, 200mm telephoto compression)
- **Aperture** (f/1.4 razor-thin focus, f/2.8 portrait, f/5.6 environmental, f/11 deep focus, f/16 hyperfocal landscape)
- **Angle and height** (worm's eye, low angle, eye level, high angle, bird's eye, Dutch tilt)
- **Distance from subject** (extreme close-up, medium close-up, medium, full body, wide environmental, extreme wide)

Roger Deakins shoots at T4–5.6 because that aperture renders light best. The model knows this. Use it.

See `references/lens-and-camera-specifics.md` for focal length character and the EXIF triggers that pull professional priors.

### Layer 4: Lighting (the most underused lever)

Most prompts say "golden hour" or "cinematic lighting" and stop. Specify:

- **Source type** (motivated practical, natural window, sun, candle, sodium streetlamp, fluorescent overhead, neon, mixed)
- **Direction** (front, three-quarter front, side, three-quarter back, back/rim, top, underlit, bounced)
- **Quality** (hard, soft, diffused, specular, dappled, broken, raking)
- **Modifier** (large softbox, scrim, china ball, bounce card, black flag negative fill, Cove lighting on unbleached muslin)
- **Contrast ratio** (low-key 1:8 deep shadow, classical 1:4, balanced 1:2, high-key 1:1.5)
- **Color temperature** (warm 2700K tungsten, neutral 5600K daylight, cool 7500K shade, or mixed temperature where two different sources collide)

The single most cinematic move is **mixed temperature**: warm interior practical against cool exterior daylight through a window. That's Blade Runner 2049, Sicario, every Lubezki frame in Birdman.

See `references/lighting-novelty.md` for setups beyond three-point.

### Layer 5: Color, palette, and processing

Restricted palettes win awards. The model defaults to vibrant rainbow palettes which read as AI. Force restraint:

- **Two-color tension** (warm subject against cool environment, or vice versa)
- **Monochromatic with one accent** (desaturated grey-blue scene, single red object)
- **Complementary split** (teal and amber is overused but works; magenta and chartreuse is rarer and stronger)
- **Tonal range** (low-key crushed blacks, high-key blown highlights, full-range with detail across)
- **Film stock reference** (Kodak Portra for warm skin, Fuji Pro 400H for cool naturalism, CineStill 800T for tungsten halation, Kodachrome for saturated nostalgia)
- **Grain and texture** (35mm grain, medium-format clarity, large-format detail, halation around highlights)

See `references/color-and-film.md` for the full palette and stock library.

### Layer 6: Subject, props, expression, story residue

The subject is rarely just standing there. Specify:

- **Posture** (the line their body makes, weight distribution, asymmetric or symmetric)
- **Hands** (where they are, what they touch, tension or rest)
- **Gaze** (direction, focus, what they are looking at or past)
- **Expression** (specific, not "happy" or "sad", micro-expression at FACS level if emotion matters)
- **Wardrobe** (texture and material, not brand, not vague)
- **Props as story residue** (one object that implies what happened before or after the frame: a half-finished glass, a closed door behind them, rain on the window, a phone face-down)

The single most powerful storytelling move: include one element that contradicts or complicates the obvious mood. A woman laughing with mascara streaks. A man in a tuxedo holding a single grocery bag. That contradiction is what makes the image stick.

See `references/context-and-storytelling.md` for narrative density techniques.

## Assembly

Once the layers are decided, assemble in this order. This order matters because diffusion models weight earlier tokens more heavily:

1. Subject and primary action (10–15 words)
2. Composition and framing (camera angle, distance, position in frame)
3. Lighting (source, direction, quality, ratio)
4. Camera and lens (body, focal length, aperture)
5. Color palette and film stock
6. Mood and story residue (one or two props or details)
7. Style anchor (cinematographer, publication, era)
8. Aspect ratio and platform-specific flags

Keep total prompt under roughly 60–80 words for Midjourney, under 200 words for Flux 2 Pro (which rewards density), and under 100 words for Ideogram v3. Over-stuffing dilutes. See `references/model-specific-guidance.md` for per-model patterns.

## Pattern interrupt check

Before submitting the prompt, ask: where is the spatial novelty? If the answer is "nowhere," the image will be skippable. Add one of:

- Off-center to extreme degree (subject in corner, vast empty space)
- Unusual crop (subject half out of frame, only hands visible, only reflection visible)
- Extreme close-up of texture or detail
- Dutch tilt (Hold to subtle angles, 5–15 degrees, not more)
- Backlit silhouette
- Foreground occlusion (something blurred in front of the subject)
- Reflection or refraction as primary subject view

See `references/scroll-stopping-mechanics.md` for the full pattern interrupt repertoire.

## What this skill refuses to do

- Use "cinematic," "stunning," "beautiful," "masterpiece" as load-bearing words. They are filler.
- Recommend prompts longer than the model can process meaningfully.
- Recommend more than one cinematographer anchor per prompt (they fight in latent space).
- Use em dashes anywhere in output.
- Use AI marker phrases ("delve," "tapestry," "navigate complexities," "ethereal essence," "embodies the spirit," "in the realm of," "at its core," "leverage," "seamlessly").
- Stack five style references hoping one sticks. Pick one and commit.

## What this skill ships

For every prompt the user gives you, return:

1. **One restructured prompt** assembled in the assembly order above. This is the deliverable.
2. **A two-line rationale** explaining the composition grid, the lighting move, and the pattern interrupt. The user wants to learn, not just copy.
3. **An optional variation note** suggesting one or two single-element swaps the user can try (different cinematographer anchor, different lens, different time of day).

Use `templates/transform-template.md` as the assembly skeleton.
See `examples/transformations.md` for worked before/after pairs.
See `examples/platform-recipes.md` for ready-to-go formulas for common use cases.
