# Model-Specific Guidance: Midjourney, Flux, Ideogram, GPT Image

Diffusion models have different strengths, prompt-handling styles, and failure modes. The same prompt can produce gallery-worthy work in one model and incoherent slush in another. This document covers what each model rewards and where each model fails.

## Midjourney v7 and v8

**Strength**: aesthetic interpretation. The most "artistic" output of any model in 2026. Forgives weak prompts. Has gallery-quality priors for cinematic stills.

**Weakness**: text rendering (Ideogram is better), prompt adherence (Flux is better), character consistency across multiple generations.

### How Midjourney parses prompts
Earlier tokens are weighted more heavily. The first 10 words shape the output more than the next 60. Put the most important subject and style descriptors first.

### Optimal prompt length
60–80 words. Beyond that, Midjourney averages the prompt rather than executing each instruction.

### Midjourney-specific parameters

- `--ar 2:3` or `--ar 4:5` for editorial vertical
- `--ar 16:9` or `--ar 21:9` for cinematic horizontal
- `--ar 9:16` for Reels/Stories
- `--style raw` strips the default Midjourney aesthetic gloss and produces more photorealistic output
- `--stylize 100` lower stylization, more prompt-literal
- `--stylize 500` default
- `--stylize 1000` heavy Midjourney aesthetic flavor
- `--chaos 10` slight variation between the four grid outputs (default 0)
- `--chaos 50` higher variation
- `--weird 250` pushes the model toward unusual interpretations (use carefully)
- `--sref [image URL]` use an image as style reference
- `--cref [image URL]` use an image as character reference (for consistency)
- `--p` apply a personalization profile (if user has trained one)

### Midjourney prompt template

```
[Subject and primary action], [composition and frame], [lighting setup with direction and modifier], [shot on camera body, focal length at aperture], [color palette or film stock], [story prop or context detail], [cinematographer or photographer anchor reference], [aspect ratio and parameters]
```

### Example Midjourney v8 prompt

```
South Asian woman in unbleached linen kurta standing at a kitchen window holding an enamel cup, three-quarter back lit by soft cool north window light, foreground brass tap blurred out of focus framing the lower-left corner, shot on Hasselblad H6D-100c 80mm f/2.8, restrained palette of cool greys and warm wood with single saturated red of her bindi, half-packed suitcase visible reflected in the window glass, Roger Deakins cinematography with motivated practical light and deep shadow retaining detail --ar 4:5 --style raw --stylize 250
```

### What kills Midjourney prompts
- Too many style references (the model averages them)
- Vague adjective stacks ("stunning beautiful masterpiece cinematic")
- Trying to force text into the image (use Ideogram instead)
- Trying to maintain a specific character across multiple prompts without `--cref`

## Flux 1.1 Pro and Flux 2 Pro

**Strength**: photorealism, prompt adherence, fidelity to specific instructions. The closest to "DSLR-quality" output. Best for product photography, character work, anything that needs to look photographed rather than illustrated.

**Weakness**: less interpretive than Midjourney. Will not "save" a weak prompt. Less artistic flair on default.

### How Flux parses prompts
Flux follows instructions more literally than Midjourney. It rewards density and specificity. Long detailed prompts work in Flux that would be averaged out in Midjourney.

### Optimal prompt length
150–200 words for Flux 2 Pro. Flux 1.1 Pro works well with 100–150 words. Flux rewards structured prompt density that Midjourney does not.

### Flux-specific notes

- Flux renders text better than Midjourney but worse than Ideogram. Use it for short labels and signs, not paragraphs.
- Flux is more sensitive to negative space and composition instructions. Specifying "subject in lower-right third with 80% empty frame above" actually executes.
- Flux's photoreal default means film stock and grading references work more literally than in Midjourney.
- Skin texture is Flux's signature win. Use it for portrait work where the skin matters.

### Flux 2 Pro prompt template

```
[Detailed subject description including posture, expression, wardrobe, hands, gaze]. [Detailed environment description with depth layers]. [Lighting setup with source, direction, quality, modifier, and color temperature]. [Camera body, focal length, aperture, distance from subject, and shot size]. [Color palette with specific hues and tonal range, plus film stock reference]. [Story prop or environmental detail that implies narrative]. [Style anchor: one photographer or cinematographer]. [Technical execution notes: grain, halation, sharpness, depth of field]. [Aspect ratio].
```

### Example Flux 2 Pro prompt

```
South Asian woman in her early thirties, wearing an unbleached linen kurta with one sleeve rolled to the elbow, standing at a north-facing kitchen window holding an enamel cup in both hands, her gaze fixed on something outside, the cup steaming faintly. The kitchen is mid-century modest, terracotta tile floor, brass tap in the foreground out of focus, a half-packed suitcase visible in the reflection of the window glass behind her. Lit entirely by cool north window light at 7000K acting as the key from camera-left, supplemented by motivated practical warmth from a small lamp on the counter at 2700K creating a temperature collision across her face. Shot on Hasselblad H6D-100c medium format, 80mm lens at f/2.8, eye level distance medium close-up framing head to mid-chest. Restrained palette of cool grey, warm pine wood, and unbleached linen, with a single saturated accent of deep red bindi between her brows. Visible Kodak Portra 800 grain throughout, slight halation around the window light, color shift toward magenta in the deepest shadows. Roger Deakins cinematography with motivated practical light, deep shadows retaining detail, T2.8 aperture rendering. Aspect ratio 4:5 vertical.
```

### What kills Flux prompts
- Vague descriptors. Flux executes literally what you say.
- Conflicting instructions. Flux will try to do both and produce confused output.
- Forgetting to specify lighting direction. Flux will default to even front-lit.
- Trying to use Flux for whimsical illustration. Use Midjourney for that.

## Ideogram v3

**Strength**: text rendering (95% accuracy on text prompts vs Midjourney 40%). Typography, signs, posters, packaging. Reasonable photorealism, slightly less artistic than Midjourney.

**Weakness**: less cinematic feel than Midjourney. Less photorealistic than Flux. Smaller community for prompt-sharing.

### When to use Ideogram instead of Midjourney or Flux

Use Ideogram when the image contains any of:
- A readable book title, magazine cover headline, sign, label, or shop name
- Subtitles or captions baked into the image
- Branded packaging or product labels
- Posters with text
- Editorial covers where the masthead and headline must be legible

For any image without significant text, prefer Midjourney for aesthetic or Flux for photorealism.

### Ideogram-specific notes

- Specify the exact text in quotes within the prompt: `with the text "DISCOVER TOKYO" at the top`
- Specify font style as a descriptor: serif, sans-serif, condensed, italic, all caps, distressed
- Specify text placement: top, bottom, left, right, overlaid on subject
- Ideogram's free tier is genuinely usable. Most other tools' free tiers are not.

### Ideogram prompt template

```
[Image description with subject and environment as you would for Flux]. The image includes the text "[EXACT TEXT]" rendered in [font style and color] at the [placement in frame]. [Lighting and camera as before]. [Style anchor]. [Aspect ratio].
```

### Example Ideogram v3 prompt

```
Vintage editorial magazine cover featuring a South Asian woman in profile, wearing unbleached linen, lit by cool north window light. The cover includes the masthead "APERTURE" in classic serif at the top in bold black, the issue date "Spring 2026" small italic top-right, and the headline "The Quiet Hour" in condensed sans-serif lowercase across the lower third of the frame in white. Shot on Hasselblad medium format 80mm at f/2.8, Kodak Portra 400 palette, Roger Deakins motivated practical lighting. Aspect ratio 4:5.
```

## GPT Image 2 (gpt-image-2)

**Strength**: prompt accuracy (the leader on literal prompt execution), reasoning through complex compositional requests, text rendering rivals Ideogram, native multimodal understanding.

**Weakness**: less artistic flair than Midjourney. Slight over-saturation tendency. Less restrained palette by default.

### When to use GPT Image 2
When the prompt is a complex multi-element composition that requires the model to reason about spatial relationships ("place the subject behind a window where you can see a reflection of the other subject standing outside, with both faces visible but neither directly looking at each other").

### Notes
- Pricing is per-token, so verbose prompts cost more. Be efficient.
- Add explicit restraint instructions ("restrained palette, no over-saturation") to fight the default vibrant output.
- Strong for editorial and commercial work where prompt fidelity matters more than artistic interpretation.

## Imagen (Google)

**Strength**: photorealism, large prompt budgets, good with East Asian and Indian subjects (less biased toward Caucasian defaults).

**Weakness**: less common in creative workflows, fewer reference points in the prompt-sharing community.

### Notes
- Works well for South Asian subjects where Midjourney and Flux can have skin-tone bias issues.
- Long prompts (200+ words) work better than short ones.

## Universal model rules

These apply across all models:

### Always include
- Subject with specific action or state
- Lighting direction and quality
- Camera body, focal length, aperture (the EXIF triad)
- Composition guidance (grid, depth layers)
- Color palette or film stock reference
- At least one story-residue element

### Always exclude
- "Beautiful," "stunning," "masterpiece," "cinematic" as load-bearing adjectives
- Multiple cinematographer or photographer anchors in one prompt
- More than three style references total
- Em dashes (some models render them poorly, and they read as AI-generated)
- Self-contradicting instructions

### Aspect ratio decisions

- 4:5 vertical: Instagram feed, editorial portrait, magazine cover
- 1:1 square: legacy Instagram, classical medium format, intimate portrait
- 2:3 vertical: 35mm portrait, environmental, photojournalism
- 3:2 horizontal: 35mm landscape, environmental, classic photo
- 16:9 horizontal: cinematic still, video screenshot feel
- 21:9 or 2.39:1: anamorphic letterbox, full cinema
- 9:16 vertical: Reels, Stories, TikTok, mobile-first

Default to 4:5 vertical for Instagram-bound work. Default to 2:3 or 3:2 for editorial. Default to 16:9 or 2.39:1 for cinematic stills.

## Choosing the right model for the brief

| Brief | Best model |
|---|---|
| Editorial portrait, fine art feel | Midjourney v8 |
| Product photography, photoreal | Flux 2 Pro |
| Magazine cover with text | Ideogram v3 |
| Complex multi-subject scene | GPT Image 2 |
| South Asian subject portrait | Flux 2 Pro or Imagen |
| Surrealist editorial | Midjourney v8 |
| Branded packaging mockup | Ideogram v3 |
| Cinematic frame for portfolio | Midjourney v8 with `--style raw` |
| Photoreal character consistency | Flux 2 Pro with reference image |
| Quick concept exploration | Midjourney v8 with `--chaos 30` |
