# Lens, Camera, and the EXIF Triggers

Diffusion models have ingested millions of EXIF-tagged photographs scraped from Flickr, 500px, Unsplash, and stock libraries. When you write "shot on Hasselblad H6D-100c, 80mm at f/2.8," the model retrieves its memory of expensive photography. When you write "high quality photo," it retrieves its memory of average phone snapshots. The vocabulary you use literally selects which corner of the latent space the model draws from.

## Focal length: the character of the lens

Each focal length has a personality. The model has learned these personalities. Use them on purpose.

### 14mm to 21mm (extreme wide)
**Character**: immersive, distorted at the edges, exaggerated foreground, vast scale. The viewer feels inside the scene rather than watching it.
**Use for**: environmental epic, vast landscape, architectural interior, immersive proximity (Lubezki Revenant), dance and movement.
**Avoid for**: portraits (distorts faces unflatteringly).
**Prompt**: "shot on 21mm wide angle, exaggerated foreground perspective, slight barrel distortion at the edges"

### 24mm to 28mm (wide)
**Character**: still wide but flatters faces if subject is positioned correctly. Standard for environmental portraits and journalism.
**Use for**: environmental portrait (subject in context), street photography, documentary, group shots.
**Prompt**: "shot on 28mm lens, environmental portrait with the subject in context, slight wide perspective without face distortion"

### 35mm (the journalist's lens)
**Character**: natural human eye perspective. Honest. The lens of decisive-moment photography. Henri Cartier-Bresson's lens. The Magnum default.
**Use for**: street, journalism, documentary, environmental portrait, anything that needs honesty.
**Prompt**: "shot on 35mm lens, natural perspective, Magnum reportage feel"

### 50mm (the natural eye)
**Character**: closest to human single-eye perspective. Neutral. Versatile. The Cartier-Bresson and Robert Frank lens.
**Use for**: portrait with context, walk-around, restaurant, street, everything in between.
**Prompt**: "shot on 50mm lens, natural human eye perspective, classical portrait framing"

### 85mm (the portrait lens)
**Character**: slight compression, flattering for faces, separates subject from background, the most common cinematic portrait lens.
**Use for**: portrait, beauty, editorial, fashion close-up, anything where the face matters.
**Prompt**: "shot on 85mm lens, classical compression, separated subject with smooth bokeh, fashion editorial framing"

### 100mm to 135mm (telephoto portrait)
**Character**: heavy compression, beautiful background blur, intimate but distanced. The viewer is close to the subject's face but the world recedes.
**Use for**: tight portrait, beauty, isolation, voyeuristic distance.
**Prompt**: "shot on 135mm lens, heavy compression, background dissolved into bokeh, isolating the subject from environment"

### 200mm and above (telephoto)
**Character**: extreme compression. Background slams against subject. The world looks flat. Sports, wildlife, paparazzi.
**Use for**: sports action, wildlife, anything where you cannot get physically close, surveillance feel.
**Prompt**: "shot on 200mm telephoto, extreme compression flattening background against subject, observational distance"

### Macro
**Character**: extreme close-up of a small subject. Texture becomes landscape. Hair, water droplets, jewelry, insect, skin.
**Use for**: detail, abstraction, texture as subject, jewelry, food, insects.
**Prompt**: "macro lens at 1:1 reproduction, extreme close-up texture, foreground sliver of focus with rest falling to bokeh"

### Anamorphic
**Character**: oval bokeh, horizontal lens flare streaks, slight squeeze on faces, the look of cinema.
**Use for**: any shot that should feel like a film still rather than a photograph.
**Prompt**: "shot on anamorphic lens, oval bokeh, horizontal blue lens flare, slight horizontal squeeze, cinema feel"

### Tilt-shift
**Character**: shallow plane of focus across the image, the world looks miniature. Or used architecturally to keep verticals parallel.
**Use for**: cityscape miniature effect, architectural straight-line work.
**Prompt**: "shot on tilt-shift lens, plane of focus running diagonally across the frame"

## Aperture: depth of field as expression

Aperture controls how much of the frame is in focus. This is one of the most expressive variables in photography.

### f/1.2 to f/1.4 (extreme shallow)
**Character**: razor-thin plane of focus. Eyes sharp, ear already soft. Hyper-dreamy. Background is pure light and color.
**Use for**: intimate beauty, dreamy editorial, narrow-focus portrait, mood-heavy work.
**Risk**: too narrow can look like a digital filter. Use sparingly.
**Prompt**: "shot at f/1.4, razor-thin plane of focus on her eyes, background dissolved into pure color light"

### f/2.0 to f/2.8 (shallow portrait)
**Character**: subject sharp, background pleasantly soft, classic portrait depth. The Deakins T-stop, the editorial default.
**Use for**: most portraits, most cinematic stills, most editorial work.
**Prompt**: "shot at f/2.8, classical portrait depth of field, soft creamy background bokeh"

### f/4.0 to f/5.6 (environmental portrait)
**Character**: subject sharp, background recognizable but soft, full body in focus, environmental context readable.
**Use for**: environmental portrait, journalism, documentary, anything where the world matters as much as the subject.
**Prompt**: "shot at f/5.6, subject sharp with environment recognizable in soft focus, environmental portrait depth"

### f/8.0 to f/11 (general purpose)
**Character**: most of the frame in focus. Workhorse aperture. Street photography. Landscape with foreground interest.
**Use for**: street, journalism, group shots, landscapes with multiple focal planes.
**Prompt**: "shot at f/8, deep depth of field with most of the frame in focus, decisive moment street photography"

### f/16 to f/22 (hyperfocal landscape)
**Character**: everything from foreground to infinity in sharp focus. Landscape default. Some diffraction softening at f/22.
**Use for**: landscape, architecture, anything where deep focus is the subject.
**Prompt**: "shot at f/16, hyperfocal landscape with sharp focus from foreground to infinity"

## Camera body: the brand signature

Naming a camera body pulls a recognizable style. The model has learned what each body's typical photos look like.

### Medium format (the gold standard for fine art)
- **Hasselblad H6D-100c**: 100MP medium format, the editorial fashion gold standard. Pulls "expensive photo" priors.
- **Phase One XF IQ4**: 150MP medium format. Pulls "commercial fashion campaign" priors.
- **Fujifilm GFX 100 II**: digital medium format, pulls "modern editorial" priors.
- **Pentax 67**: medium format film, pulls "70s aesthetic film" priors. Square frame implied.

### Full-frame digital
- **Sony A1**: pulls modern professional photo.
- **Canon R5**: pulls professional wedding and commercial.
- **Nikon Z9**: pulls professional journalism and sports.
- **Leica M11**: pulls reportage, decisive moment, street.

### Cinema cameras (for film still feel)
- **ARRI Alexa Mini LF**: pulls high-end Hollywood cinematography.
- **RED Komodo**: pulls modern indie cinema.
- **Sony Venice**: pulls contemporary commercial cinema.

### Film cameras
- **Hasselblad 500C/M**: square format medium format film. Pulls Diane Arbus, Vivian Maier feel.
- **Leica M6**: 35mm rangefinder film. Pulls Magnum street feel.
- **Mamiya 7**: medium format film rangefinder. Pulls fine art landscape feel.
- **Polaroid SX-70**: instant film. Pulls Wim Wenders, William Eggleston feel.

**Prompt language**: "shot on Hasselblad H6D-100c medium format, 80mm at f/2.8" anchors three different professional photography priors at once.

## Camera angle and height

Where the camera sits relative to the subject changes who has power.

- **Worm's eye (extreme low)**: subject towers, heroic, monumental
- **Low angle (knee or hip height)**: subject empowered, taller than viewer, authority
- **Eye level**: democratic, neutral, honest, journalism default
- **High angle (chest or chin)**: subject diminished, vulnerable, observed
- **Bird's eye (top down)**: omniscient, pattern-making, scale, abstracted
- **Dutch tilt (5–15 degrees rotation)**: unease, instability, off-balance world

**Prompt language**: "shot from a low angle just below the subject's chin, viewer looking up at heroic monumental framing"

## Distance from subject (shot size)

- **Extreme close-up (ECU)**: a single feature (eye, lips, hands)
- **Close-up (CU)**: head and shoulders
- **Medium close-up (MCU)**: head to mid-chest
- **Medium shot (MS)**: head to waist
- **Medium long shot (MLS)**: head to knees
- **Full body (FB)**: head to feet
- **Wide (WS)**: subject in environment, room visible
- **Extreme wide (EWS)**: subject small in vast environment

**Prompt language**: "extreme close-up of her left eye filling the frame, single eyelash sharp in focus, iris detail visible"

## Putting EXIF-style detail into prompts

The most powerful sentence in a prompt is the one that names body, lens, aperture, and ISO together. This sentence is what tells the model: this is a serious photograph.

**Example**: "shot on Hasselblad H6D-100c medium format, 80mm at f/2.8, ISO 200, natural light"

That single fragment is doing more work than 50 adjectives. Use it.

## Shutter speed for motion

Most still-image prompts ignore shutter speed because the image is still. But you can use shutter language to specify motion blur:

- **1/1000s and faster**: frozen action, every droplet sharp
- **1/250s to 1/500s**: standard action, slight blur in fast movement
- **1/60s**: handheld minimum, some motion blur in moving subjects
- **1/15s**: noticeable motion blur, panning shots
- **1s and longer**: long exposure, light trails, water silk, ghost figures
- **Dragged shutter with flash**: frozen subject with motion-blurred background, club photography signature

**Prompt language**: "long exposure 4-second shutter, water dissolved into silk-smooth flow, clouds blurred into streaks across the sky"

## Common camera mistakes in flat prompts

Replace these:
- "Professional camera" → name the body (Hasselblad H6D, Phase One XF, Canon R5)
- "Good lens" → name the focal length and aperture
- "Shallow depth of field" → "f/2.0 with 85mm lens, classical portrait depth"
- "Wide angle shot" → "21mm wide on full frame, slight edge distortion"
- "Telephoto compression" → "200mm telephoto, background slammed against subject"
- "Close up" → specify ECU, CU, MCU
