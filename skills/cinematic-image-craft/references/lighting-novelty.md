# Lighting Novelty: Beyond Three-Point and Golden Hour

Most prompts request lighting in two ways: "golden hour" or "cinematic lighting." Both are dead phrases. The model has been overfed them. Here is what to specify instead.

## The five layers of a lighting prompt

For any image, specify these five things:

1. **Source** (what is making the light)
2. **Direction** (where it comes from relative to the subject)
3. **Quality** (hard, soft, diffused, specular)
4. **Modifier** (what shapes the light)
5. **Ratio** (how much fill versus key, how deep the shadows)

Skip any of these and the model fills in defaults. Defaults are average.

## Source: what is making the light

- **Sun direct** (high contrast, hard shadows, color temp shifts with time)
- **Open shade** (soft, even, cool, no shadows, fashion editorial default)
- **Overcast sky** (giant softbox, diffused, slightly cool, painterly)
- **Window light** (north window = soft and cool, south window = warm and shifting)
- **Practical lamps** (table lamp, floor lamp, ceiling pendant, neon sign, sconce)
- **Candle or fire** (warm, flickering, low, intimate, low CRI)
- **Streetlamp** (sodium vapor amber, mercury vapor cool green, modern LED neutral)
- **Headlight or screen glow** (cool, direct, modern, isolating)
- **Mixed sources** (the most cinematic move, see below)

## Direction: where it comes from

Naming the lighting direction is the single highest-yield specificity move you can make in a prompt.

- **Front-flat**: even, healthy-looking, unglamorous (Avedon white background portrait)
- **Three-quarter front**: classical portrait, dimensional, the default of beauty
- **Side**: high drama, half-face in shadow, character (Rembrandt territory)
- **Three-quarter back (kicker)**: rim around hair and shoulder, subject pops from background
- **Backlit (rim/silhouette)**: glow around the edge, the Lubezki Tree of Life move
- **Top-down (hard top)**: noir, threatening, eyes in shadow (Caravaggio chiaroscuro)
- **Underlit**: horror, supernatural, faces lit from below (campfire ghost story)
- **Bounced**: light reflected off a surface, indirect, soft wraparound

## Quality: hard versus soft

- **Hard light**: small source, sharp shadows, defined edges. Direct sun, bare bulb, single flash. Reads as: harsh, honest, brutalist, document.
- **Soft light**: large source relative to subject, gradient shadows, gentle falloff. Diffused window, overcast sky, softbox, bounce. Reads as: gentle, fashion, beauty, painterly.
- **Specular**: hard light on shiny surfaces creating bright highlights with sharp edges. Reads as: jewelry, water, sweat, metal, glamor.
- **Diffused**: light passed through a scrim or fabric. Soft but directional. Reads as: editorial, cinematic, intentional.
- **Dappled**: light broken by leaves, lattice, blinds. Reads as: organic, intimate, observational.
- **Raking**: light running across a textured surface at an extreme angle to reveal texture. Reads as: archaeological, fine art, dimensional.

## Modifier: what shapes the light

This is where you signal "this was lit by someone who knew what they were doing":

- **Large softbox**: cosmetic-grade beauty light, wraps the subject, no harsh edges
- **Octabox**: round catchlight in the eyes, fashion default
- **Strip light**: tall narrow light, used as rim or edge separation
- **Beauty dish**: hard-edged but flattering, slight specularity, fashion editorial
- **Scrim**: large diffusion panel, sun made soft
- **China ball / paper lantern**: 360-degree soft, naturalistic, Lubezki on Revenant
- **Bounce card**: bounced light from a white or silver card, naturalistic fill
- **Black flag / negative fill**: black panel that absorbs light, deepens shadows, adds drama
- **Cove lighting on unbleached muslin**: Roger Deakins signature. Light bounced off muslin overhead, wraparound natural illumination, deep shadow detail. The cleanest non-flashy cinematic look in existence.
- **Practical sources only**: no movie lights, just what is in the scene. Lubezki on Birdman.

## Ratio: contrast control

The ratio of key light to fill light decides how much shadow detail you keep.

- **1:1 (high-key)**: barely any shadow, fashion beauty, editorial brightness
- **1:2 (low contrast)**: gentle dimension, classical beauty portrait
- **1:4 (classical)**: clearly defined shadow side with detail still readable, Deakins default
- **1:8 (dramatic)**: deep shadow with limited detail, noir territory
- **1:16+ (chiaroscuro)**: near-black shadow, single bright accent, Caravaggio, Bradford Young

## The cinematic moves to name in prompts

### Motivated practical lighting (Deakins signature)
Every light in the scene appears to come from a source visible or implied in the frame: a lamp, a window, a streetlight, a fire. Nothing looks artificial. The audience never asks "what is lighting them?" because the answer is on screen.

**Prompt**: "lit entirely by motivated practical sources, the table lamp on the bedside creating the key, faint cool moonlight through the curtain as fill, deep natural shadow on the unlit side"

### Cove lighting (Deakins signature)
Lights pointed up at unbleached muslin overhead, creating a circular wraparound glow that mimics overcast daylight indoors. Deep shadow detail. Soft but directional. Used in Skyfall, Blade Runner 2049, Sicario.

**Prompt**: "lit with Cove lighting bounced off unbleached muslin overhead, soft wraparound illumination, deep shadows retaining detail, Roger Deakins naturalism"

### Mixed temperature (the single most cinematic move)
Two light sources of different color temperatures collide in the frame. Warm interior tungsten (2700–3200K) versus cool exterior daylight or moonlight (6500–10000K). The contrast between the two is doing all the emotional work.

**Prompt**: "mixed color temperature with warm interior tungsten practical at 2700K and cool exterior moonlight at 7500K through the window, the two temperatures colliding on the subject's face"

### Short lighting (psychology of concealment)
Key light hits the narrow side of the face (the side turned away from camera). The broader side facing camera falls into shadow. Used in Prisoners. Reads as: hiding, untrustworthy, half-known.

**Prompt**: "short lighting on subject, key light striking the far narrow side of the face, broader camera-side cheek in shadow, psychology of concealment"

### Broad lighting (psychology of openness)
Opposite of short. Key light hits the broad side facing camera. Subject reads as open, honest, vulnerable. Reads as: confessional, honest portrait.

### Lubezki natural-only (Revenant / Tree of Life)
Available light only, no movie lights, no fill. Backlit by sun whenever possible to create a halo around the subject. Magic hour and blue hour preferred.

**Prompt**: "available natural light only, backlit by low winter sun creating a halo of light around the figure, no artificial fill, Emmanuel Lubezki naturalism"

### Bradford Young low-key
Underexposed by intention. Dark skin tones rendered with luminous shadow detail rather than burned highlights. Crushed blacks held just shy of pure black. Used in Selma, Arrival, Solo.

**Prompt**: "low-key exposure intentionally underexposed by 1.5 stops, luminous shadow detail on dark skin, blacks crushed to near-black but holding subtle gradation, Bradford Young restraint"

### Robert Richardson hot top light
Single hard light from directly above subject, creating a hotspot. Eyes go into shadow. Used in JFK, Kill Bill, Once Upon a Time in Hollywood.

**Prompt**: "single hard hot top light from directly overhead, hotspot on the crown of the head and shoulders, eyes falling into shadow, Robert Richardson signature top light"

## Time-of-day shorthand the model recognizes

- **Civil dawn**: 30 min before sunrise. Soft purple-blue sky, no sun yet, the moment before color.
- **Sunrise / golden hour**: first 60 min after sunrise. Warm, low-angle, long shadows, the most overused light in prompts.
- **Mid-morning**: still warm but harder. Reportage default.
- **High noon**: top-down, hard, contrasty. Most photographers avoid it. Use it for confrontational portraits.
- **Magic hour**: last 60 min before sunset. The other "golden hour."
- **Blue hour / twilight**: 20–40 min after sunset. Deep cobalt sky, practical lights begin to dominate, the most cinematic time of day.
- **Civil dusk**: full darkness setting in but slight ambient. Practical lights take over.
- **Night with practicals**: full darkness, only streetlights, neon, headlights, windows.

The two underused choices: **blue hour** and **civil dawn**. Both produce instant atmospheric prompts.

## Color of light (Kelvin temperature)

Be specific about Kelvin to push the model:
- 2700K candle, tungsten, warm interior
- 3200K halogen, warm practical
- 4000K mixed indoor/outdoor, neutral fluorescent
- 5600K daylight, midday sun
- 6500K cloudy, cool daylight
- 7500K open shade, deep cool
- 10000K twilight blue, north sky

## Common lighting mistakes in flat prompts

Replace these:
- "Cinematic lighting" → specify direction, modifier, ratio
- "Golden hour" → "low warm sun at 4000K, raking from camera-right, long shadows"
- "Dramatic lighting" → specify which drama: chiaroscuro? backlit silhouette? mixed temperature?
- "Studio lighting" → specify the setup: beauty dish on axis, kicker behind, white seamless backdrop?
- "Natural light" → specify the source: north window, overcast sky, dappled forest, blue hour
- "Moody" → specify the mood mechanism: low-key 1:8 ratio? Single practical lamp? Deep negative fill?

## The lighting test for any prompt

Ask: "If I were on set tomorrow, could I light this with the instructions in my prompt?" If the answer is no, you have not specified enough.
