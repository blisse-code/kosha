# Color and Film: Palette, Stock, and Tone

The default diffusion model palette is vibrant, saturated, and rainbow-distributed. It reads as AI immediately. Award-winning work uses restraint, intention, and reference to known film stocks or grading systems.

## The palette principles that work

### 1. Two-color tension (warm vs cool)
The most reliable cinematic palette in existence. Warm subject (skin, candle, tungsten) against cool environment (window light, twilight, fluorescent). Or the reverse.

**Prompt language**: "warm tungsten interior at 2700K colliding with cool blue twilight at 7500K through the window, two-color tension across the subject's face"

### 2. Monochromatic with one accent
Desaturate everything to one tonal family. Then place a single bright accent. The eye locks on the accent.

**Prompt language**: "monochromatic palette in cool steel and grey-blue, the only saturated color a single red ribbon in her hair"

### 3. Complementary split (warm/cool axes)
Two opposite hues balanced across the frame. The classic is teal-and-orange (overused). Stronger alternatives:
- Magenta and chartreuse
- Cyan and amber
- Rust and slate
- Maroon and sage
- Indigo and gold

**Prompt language**: "magenta-and-chartreuse complementary split palette, magenta in the neon practical, chartreuse in the ambient fluorescent overhead"

### 4. Restricted earth palette
Limit the entire frame to a narrow band of earth tones. Burnt umber, ochre, terracotta, sand, raw sienna. Reads as: classical, painterly, Dutch Golden Age, gravitas.

**Prompt language**: "restricted earth palette of burnt umber, ochre, and raw sienna, Vermeer interior light, no saturated color anywhere in frame"

### 5. Saturated single hue
Push one color to its limit. Everything tinted that way. Highest risk, highest reward. Christopher Doyle territory.

**Prompt language**: "frame saturated in deep emerald green, mood ring of teal across midtones and highlights, the only break a single warm practical lamp"

## The tonal range choice

Separately from palette, decide the tonal distribution:

- **High-key**: most tones in the upper third of the histogram. Bright, airy, fashion editorial, hopeful.
- **Low-key**: most tones in the lower third. Dark, moody, dramatic, noir.
- **Full range**: detail from pure black through pure white. Documentary, classical, journalistic.
- **Crushed blacks**: shadows pushed to or near pure black. Bradford Young, Anton Corbijn.
- **Lifted shadows**: shadow region pulled up, no true blacks. Faded, nostalgic, soft.
- **Rolled-off highlights**: highlight detail compressed and softened, no harsh white. Filmic, gentle.

**Prompt language**: "low-key tonal distribution with crushed blacks, the only bright region a small backlit highlight on the subject's hair, 90% of the frame in shadow"

## Film stocks: the most efficient palette shortcut

Naming a film stock pulls a whole tonal and color signature in two words. The model has been trained on enough film-emulated images to recognize these.

### Kodak Portra 400
**Signature**: warm but not orange, soft skin tones, slight pastel highlights, fine grain. Industry default for portrait emulation.
**Use for**: weddings, family, intimate portraits, golden hour subjects, anything where skin matters.
**Prompt**: "shot on Kodak Portra 400 medium format, warm skin tones with soft highlights, fine grain"

### Kodak Portra 800
**Signature**: like Portra 400 but for lower light. Warmer, more saturated, more grain, deeper shadows.
**Use for**: late afternoon, dusk, indoor available light, intimate evening scenes.
**Prompt**: "shot on Kodak Portra 800, warm low-light response, rich shadow rendering, visible grain"

### Fuji Pro 400H (discontinued but emulated)
**Signature**: cool, clean, mint and pastel highlights, perfect for greens and blues. Almost the opposite of Portra.
**Use for**: travel, landscape, street, anything outdoors with greens or sky.
**Prompt**: "shot on Fuji Pro 400H, cool clean palette, pastel mint highlights, perfect green rendering"

### CineStill 800T
**Signature**: tungsten-balanced cinema film for stills. Heavy halation (red glow around highlights). Cool ambient with warm halated practicals. The Instagram favorite.
**Use for**: night urban, neon, practical light heavy scenes, anything moody and modern.
**Prompt**: "shot on CineStill 800T tungsten-balanced cinema film, heavy red halation around highlights, cool ambient with warm halated neon"

### Kodachrome 64
**Signature**: classic National Geographic saturation. Deep reds, rich blacks, bold contrast.
**Use for**: portraits with cultural weight, documentary, anything that should feel historical and authoritative.
**Prompt**: "shot on Kodachrome 64, deep saturated palette with rich blacks, National Geographic editorial feel"

### Kodak Gold 200
**Signature**: consumer warm, slightly nostalgic, family-snapshot palette. Less precise than Portra but more emotional.
**Use for**: nostalgic personal narrative, intimate moments, summer light, anything that should feel like memory.
**Prompt**: "shot on Kodak Gold 200, warm nostalgic palette, slight magenta cast in shadows, summer memory tone"

### Ilford HP5 Plus 400 (black and white)
**Signature**: classic black and white documentary. Deep blacks, full midtone, visible grain, dignified.
**Use for**: black and white portrait, street photography, documentary, anything that needs the moral weight of monochrome.
**Prompt**: "shot on Ilford HP5 Plus 400 black and white, full midtone range, classic documentary grain"

### Kodak Tri-X 400 (black and white)
**Signature**: punchier than HP5. High contrast. Cartier-Bresson territory.
**Use for**: street, journalism, decisive moment, dramatic monochrome.
**Prompt**: "shot on Kodak Tri-X 400 black and white, high contrast street photography grain"

### Kodak Vision3 250D / 500T (motion picture)
**Signature**: contemporary cinematic. Used on actual Hollywood films. Wide latitude, naturalistic but graded-ready.
**Use for**: cinematic still that should look like a frame from a film.
**Prompt**: "shot on Kodak Vision3 250D motion picture film, naturalistic palette with wide dynamic range, contemporary cinematic"

### Lomography Color Negative (experimental)
**Signature**: unpredictable, saturated, vignetted, light leaks, dreamlike.
**Use for**: youth, music, dream sequences, anything that should feel alive and slightly broken.
**Prompt**: "shot on Lomography 800 color negative film, heavy vignetting, saturated unpredictable palette, light leaks"

### Polaroid SX-70
**Signature**: instant, square format, slightly soft focus, pastel highlights, characteristic white border.
**Use for**: intimate, casual, memory-document, contemporary art reference (Wim Wenders).
**Prompt**: "shot on Polaroid SX-70 instant film, square format, soft focus, pastel highlights, characteristic Polaroid color shift"

## Grain and texture

Grain is the texture of light on film. Diffusion models tend to render too clean. Adding grain language helps:

- **Fine grain** (medium format film, low ISO): smooth, almost grainless
- **Visible grain** (35mm 400 ISO): noticeable but pleasant
- **Heavy grain** (high ISO push-processed): aggressive, gritty, documentary
- **Halation** (the red bloom around highlights on certain stocks like CineStill)
- **Color shift in shadows** (slight magenta or green in deep shadow areas of film)
- **Light leaks** (where film was exposed accidentally, dreamlike)

**Prompt language**: "visible 400 ISO grain throughout, slight halation around the practical light source, color shift toward magenta in deep shadows"

## Color grading vocabulary

For prompts that want a digital cinema grade rather than film:

- **Teal-and-orange**: the Hollywood blockbuster default (now overused, avoid unless ironic)
- **Bleach bypass**: desaturated with crushed contrast, Saving Private Ryan, Minority Report
- **Cross-process**: shift highlights and shadows in opposite hue directions, slide film processed as negative, music video 90s
- **Day-for-night**: blue cast on the whole frame to simulate night when shot during day
- **Sepia**: amber monochrome, period
- **Bleach-bypass black-and-white**: silver retention, high contrast monochrome
- **Faded film**: lifted blacks, desaturated, vintage
- **Olive grade**: olive-green shadows, warm midtones, fashion editorial current
- **Gunmetal grade**: cool steel-blue tones throughout, modern sci-fi

**Prompt language**: "graded with bleach bypass treatment, crushed contrast, desaturated palette retaining silver detail in highlights"

## Skin tone notes

Diffusion models will default skin tones toward Caucasian unless told otherwise. Be explicit:

- For dark skin: "luminous shadow detail on dark skin, warm undertone, Bradford Young rendering, no blown highlights"
- For South Asian skin: "warm bronze tones with natural sheen, no orange cast, no skin lightening"
- For East Asian skin: "natural warm undertone, no porcelain doll effect, no skin lightening"
- For mixed or specific heritage: name the heritage explicitly

The model's defaults are racially biased. Override them in language.

## Color palette tests for any prompt

Before submitting, ask:
1. How many distinct hues are in this frame? (Three or fewer reads as intentional. Five or more reads as chaos.)
2. Where is the contrast doing emotional work? (Warm/cool? Saturated/desaturated? Bright/dark?)
3. Have I named a film stock or grading system? (If not, the model defaults to its trained-on rainbow average.)
4. Have I overridden the default skin tone bias? (If not, the model defaults to its biased average.)
