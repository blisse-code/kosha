# Transformations: Before and After

Five worked examples showing how to transform flat prompts into cinematic, scroll-stopping, award-worthy versions.

## Example 1: Generic portrait

### Before
> "Beautiful woman in a city, cinematic, professional, high quality"

### What is wrong
- Adjective stack with no technical backing
- No subject specificity (who? what doing? what feeling?)
- No composition direction
- No lighting direction
- No camera or lens
- No color palette
- No story residue
- "Cinematic" doing all the load-bearing work

### After
> Indian woman in her late twenties in a cropped white shirt and dark jeans, walking past a closing roller shutter shopfront at blue hour, her hand briefly touching the metal as she passes, subject on the right vertical third with three-quarters of the frame the empty wet street stretching to vanishing point, sodium streetlamps at 3000K creating warm pools against the cool ambient 7500K of blue hour sky, single hard backlight rim from a flickering neon shop sign behind her, shot on Leica M11 with 35mm lens at f/2.0 ISO 1600, restrained palette of cool blue and warm sodium amber with single saturated cyan reflection in a puddle, CineStill 800T grain with heavy red halation around the sign, her gaze fixed forward not at camera, Bradford Young cinematography with low-key exposure and luminous shadow detail --ar 2:3 --style raw --stylize 300

### Rationale
- Composition: subject on right vertical third with vanishing-point empty street creates fall-line tension and depth in three planes; the pattern interrupt is the empty street as the real subject.
- Lighting: mixed-temperature collision between sodium streetlamps and blue hour sky is the most cinematic urban move; story residue is the hand briefly touching the closing shutter.

### Variation
- Swap "Bradford Young" for "Christopher Doyle" for more saturated handheld urban energy
- Swap "blue hour" for "civil dawn" for a quieter loneliness

---

## Example 2: Editorial fashion brief

### Before
> "Fashion editorial photo of a woman in a designer dress in a desert at sunset, dramatic lighting, stunning"

### What is wrong
- "Designer dress" is meaningless (specify material, cut, color)
- "Desert at sunset" is the most generic editorial setting in existence
- "Dramatic lighting" specifies nothing
- "Stunning" is filler

### After
> South Asian model in floor-length raw silk slip dress the color of dried blood, standing motionless on cracked salt flats at civil dusk just after sunset, her head turned three-quarters away from camera so only her jawline catches the light, asymmetric composition with subject pushed to the bottom-left third leaving vast deep cobalt sky above, last band of warm horizon glow at 3500K rim-lighting her right shoulder against cool 7000K twilight sky, foreground heat shimmer barely visible at the lower edge of the frame, shot on Phase One XF IQ4 medium format 100MP, 110mm at f/4.0 ISO 200, restricted earth palette of bone white salt and dried-blood red with cool twilight blue, Fuji Pro 400H cool clean rendering with fine grain, her hands hanging open at her sides not posed, a single small bare footprint behind her in the salt the only evidence of human presence, Greig Fraser cinematography with atmospheric haze and IMAX-scale framing --ar 4:5 --style raw --stylize 350

### Rationale
- Composition: subject in bottom-left third with vast sky above creates scale and isolation, pattern interrupt is the single footprint and the open empty hands; this is asymmetric weighting territory.
- Lighting: rim from the last warm horizon glow against cool twilight sky is mixed temperature on an environmental scale; story residue is the footprint suggesting she walked here alone.

### Variation
- Swap "civil dusk" for "civil dawn" for a quieter ceremonial feel
- Swap "Greig Fraser" for "Vittorio Storaro" for richer color saturation

---

## Example 3: Magazine cover with text

### Before
> "Magazine cover with a model and the text APERTURE on top"

### What is wrong
- No model specificity
- No composition for the cover (where does subject sit? where does text go?)
- No lighting
- No model choice (this needs Ideogram for text)

### After (Ideogram v3 prompt)
> Editorial magazine cover featuring South Asian woman in her thirties in profile against a soft grey paper backdrop, her gaze cast slightly down at something out of frame, wearing an unstructured cream linen jacket with one sleeve rolled to the elbow, asymmetric portrait composition with her on the right vertical third leaving room for text on the left. The cover includes the masthead "APERTURE" in classic Bodoni serif at the top in bold black capitals, issue number "No. 256, Spring 2026" small italic top-right, and the headline "The Quiet Hour" rendered in condensed sans-serif lowercase across the lower-left third in matte white. Lit by soft north window light from camera-left at 6500K acting as key with subtle 1:4 ratio and natural fill from a white bounce, shot on Hasselblad H6D-100c 80mm at f/2.8, restrained palette of cream linen and cool grey with the warm bronze of her skin as the only saturated element, fine medium-format grain, Peter Lindbergh naturalistic restraint without retouching. Aspect ratio 4:5 vertical.

### Rationale
- Composition: subject on right third leaving left third available for editorial text is the magazine cover formula; pattern interrupt is the absence of direct eye contact which most covers default to.
- Lighting: soft north window light with no harsh shadow is the Peter Lindbergh signature, story residue is the unbuttoned rolled sleeve suggesting work or comfort.

### Variation
- For a starker cover, swap "soft north window light" for "single hard backlight against grey paper backdrop, deep silhouette across one side of the face"
- For text in a different position, swap layout to "centered masthead with headline across the bottom"

---

## Example 4: Documentary street

### Before
> "Indian street photography, vibrant, colorful, busy market"

### What is wrong
- "Vibrant" and "colorful" produce the AI default rainbow saturation
- "Busy market" is the most overused India trope
- No subject, no story, no specific street

### After
> Elderly Tamil woman selling jasmine garlands from a small woven basket at the edge of a Chennai temple market, her hands occupied threading a fresh garland, mid-action posture leaning forward into her work, subject in the center-left of the frame with foreground out-of-focus jasmine flowers heaped in the lower-third blocking part of her hands, midground her sharp focused face and torso, background soft blur of pilgrims' feet passing on the wet street, single shaft of morning light at 4500K coming from camera-right between two buildings creating raking light across her face and hands, fill from natural bounce off the wet pavement, shot on Leica M11 35mm at f/4.0 ISO 400, restrained palette of cream jasmine, faded saffron sari, and cool wet grey pavement with single saturated accent of vermillion sindoor in her hair parting, Kodak Portra 400 warm skin rendering with fine grain, her expression neutral and absorbed in the work not performed for camera, a small framed photograph of her late husband visible at the corner of the basket, Henri Cartier-Bresson decisive moment Magnum reportage --ar 3:2 --style raw --stylize 200

### Rationale
- Composition: foreground occlusion from out-of-focus jasmine creates the three-plane depth that separates documentary from snapshot, pattern interrupt is the small framed photograph in the corner of the basket.
- Lighting: single shaft of raking morning light is the most cinematic ambient light available in tropical street photography, story residue is the photograph of the late husband.

### Variation
- For a different cinematographer feel, swap "Henri Cartier-Bresson" for "Steve McCurry" for more saturated National Geographic palette
- For a lower angle, swap to "low angle from the level of the jasmine basket looking up at her face"

---

## Example 5: Surreal editorial concept

### Before
> "Surreal woman with a flower for a head in a field"

### What is wrong
- Surrealism without commitment to specifics produces generic AI surrealism
- "Field" is too vague
- No lighting, no composition, no palette
- No conceptual contradiction (just one weird element instead of a layered surrealism)

### After
> South Asian woman in her late twenties wearing a tailored ivory linen suit standing in an abandoned indoor wheat field that has grown through the floorboards of a derelict ballroom, her head replaced by a single fully bloomed white peony where her face should be, the peony tilted slightly downward as if listening, asymmetric composition with subject in the right-third of the frame and the empty cracked dance floor stretching to the left, foreground a single fallen petal on the parquet, midground the subject, background the broken windows of the ballroom letting in afternoon light, mixed temperature with cool blue sky light at 7500K through the broken windows colliding with warm interior glow at 3500K from a single working chandelier overhead with a few bulbs still lit, shot on Hasselblad H6D-100c medium format, 80mm at f/4.0 ISO 200, restricted palette of ivory, dusty pale wheat, peeled wallpaper rose, and cool sky blue, fine medium-format grain, her hands held quietly clasped in front of her, the surreal element of the peony-head matched by the surreal element of wheat growing through the floor, Tim Walker surrealist editorial composition --ar 4:5 --style raw --stylize 400

### Rationale
- Composition: subject in right third with empty dance floor stretching left is asymmetric weighting; the pattern interrupt is compound: peony head plus indoor wheat field plus chandelier in a derelict ballroom.
- Lighting: mixed temperature between cool broken-window sky and warm half-functioning chandelier is doing the emotional work; story residue is the single fallen petal and the surviving lit bulbs.

### Variation
- For a darker version, swap "afternoon light" for "blue hour" and "fully bloomed peony" for "wilted peony with two petals fallen"
- For a more documentary feel, swap "Tim Walker" for "Gregory Crewdson cinematic tableau"

---

## What every transformation does

Each example replaces:
- Generic adjectives with specific technical instructions
- "Beautiful" with concrete details about light, color, and story
- Generic settings with specific environments
- One-element prompts with three-plane depth choreography
- "Cinematic" with named cinematographer and named lighting setup
- Posed subjects with subjects in mid-action
- Empty backgrounds with story-residue props
- Default composition with intentional grid choices
- Single-trigger prompts with compound pattern interrupts

The principle: every word in the after-prompt is doing technical or narrative work. No words are filler.
