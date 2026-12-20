---
name: emotional-prompt-craft
description: "Transform any text-to-image or text-to-video prompt into an emotionally resonant version that evokes deep viewer connection. Layers in micro-expressions and FACS action units, gaze and posture, camera angle and lens, lighting and color, props and scene semantics, temporal dynamics for video, and storytelling subtext. Use whenever the user asks to write, rewrite, transform, or deepen a prompt for Midjourney, Ideogram, DALL-E, Stable Diffusion, Krea, Flux, Sora, Veo, Runway, Luma, Kling, Pika, Higgsfield, or any image or video model. Also trigger when the user describes a scene and the brief feels flat, generic, or like stock. Trigger phrases: \"make this better\", \"give it emotional weight\", \"cinematic prompt\", \"make it hit harder\", \"feel real\", \"deeper emotion\", \"this feels flat\", \"evocative version\", or any prompt pairing a subject with a feeling (a lonely woman, a tense moment, a quiet grief). Built on Russell's valence-arousal circumplex, Ekman's FACS, and current affective image generation research."
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Emotional Prompt Craft

A skill for transforming prompts so the rendered output evokes a felt response, not a flat description. Built for image and video generation across all current models.

## Why this skill exists

Text-to-image and text-to-video models are good at concrete nouns (dog, mountain, woman in a red coat) and weak at abstract feelings (loneliness, restrained grief, the second before someone breaks). Research on emotional image generation (EmoGen, EmotiCrafter, EmoEdit) shows the gap is bridged not by emotion words alone but by stacking concrete sensory cues that the model already knows how to render: specific muscles activated, specific lens, specific light direction, specific objects in the scene, specific time of day. The model cannot generate "sadness." It can generate "downturned inner brow corners, slack jaw, eyes wet but not crying, soft window light from the left, navy wool coat, late November afternoon, half-finished tea going cold." Both prompts mean sadness. Only one renders it.

This skill turns the second kind into reproducible craft.

## When to use this skill

Trigger on any of these:
- The user shares a prompt and asks for emotional depth, cinematic feel, or to make it less generic.
- The user describes a scene they want to render and the emotional intent is named but the prompt is flat.
- The user is working on editorial work, narrative video, or any output where the viewer's emotional response is the goal.
- The user names a feeling and a subject in the same sentence (a quiet grief, a tense kitchen, a man right before he says something he regrets).

Do not trigger for purely technical prompts (a product shot on white, a UI screenshot, a logo on a transparent background) unless the user explicitly asks for emotional treatment.

## The core transformation

Every transformation runs through six emotional layers. Stack as many as fit the brief. Not every prompt needs all six, but a flat prompt is usually missing at least three.

| Layer | What it controls | Quick reference |
|---|---|---|
| 1. Emotional intent | Which feeling, intensity, blend, latency | `references/emotion-foundation.md` |
| 2. Subject and body | Face muscles, gaze, hands, posture, breath | `references/subject-and-body.md` |
| 3. Cinematic grammar | Camera angle, distance, lens, framing | `references/cinematic-grammar.md` |
| 4. Light and color | Direction, quality, palette, time of day | `references/cinematic-grammar.md` |
| 5. Environment and props | Scene semantics, objects, weather | `references/environment-and-props.md` |
| 6. Story binding | Narrative subtext, the unspoken question | `references/storytelling-binding.md` |

For video, add a seventh layer:
| 7. Temporal craft | Onset/apex/offset, motion, edit rhythm, sound hint | `references/video-temporal-craft.md` |

## The workflow

When a user gives you a prompt to transform:

**Step 1. Read the prompt and name the emotional intent in one sentence.** Not the surface emotion (sad). The specific one (the quiet shame of being late to your own father's funeral, the restrained fury of someone holding their ground in a meeting, the soft contentment of someone who just stopped trying). If the user did not name it, infer from context and state your inference back to them in the response. If genuinely ambiguous, ask one question.

**Step 2. Place the emotion in VA space.** Use the lookup in `references/emotion-foundation.md`. Valence is positive/negative. Arousal is high/low. Many useful emotions live in the low-arousal quadrants where current models are weakest. This is the place to be extra concrete.

**Step 3. Decide intensity and latency.** Latent (almost hidden, the viewer has to lean in), restrained (visible but controlled), displayed (clearly readable), peak (extreme). Most emotionally powerful images sit in the restrained or latent range. Peak intensity is for moments, not portraits.

**Step 4. Layer the cues.** Walk the six layers (seven for video). Pick the cues that compound rather than repeat. A frame already low and tight does not need the word "intimate" added; it is intimate. A scene already lit with hard side-light at golden hour does not need "moody atmosphere" added; it has one.

**Step 5. Preserve the user's existing prompt structure.** If they use a labeled structure (Model Description / Fashion / Atmosphere / Additional Details / Technical Specs), fit the emotional layers into those labels rather than restructuring. If they use natural-language prose, output natural-language prose.

**Step 6. Output the rewritten prompt.** Then briefly note (two or three lines) which layers carried the most weight and why. This is for the user to learn from, not a marketing pitch.

## Output format

Default output looks like this:

```
**Emotional intent**
One sentence naming the specific feeling.

**Rewritten prompt**
The transformed prompt in the user's preferred structure.

**Why this version works**
2-3 short lines on which layers did the heavy lifting.
```

If the user wants variants, offer 2-3 with different emotional registers (for example: latent / restrained / displayed) rather than 2-3 with random stylistic differences. Variation should be on the emotional axis, not just on aesthetics.

## Critical guardrails

**Do not pile on adjectives.** "Hauntingly beautiful melancholic atmospheric cinematic moody" is empty. One precise concrete cue beats five vague feelings.

**Do not over-explain in the prompt itself.** Models do not respond well to meta-commentary like "the viewer should feel sad." They respond to renderable content. "Sad" is not renderable. "Slack shoulders, half-finished glass of water, no other people in frame, soft north light" is.

**Respect VA space weak zones.** Positive valence + low arousal (content, serene, calm, satisfied) is where most models underperform. For this quadrant, lean harder on environment, light, and props. Subject face alone will not carry it.

**Avoid AI-marker phrases.** "Delve into," "tapestry of emotions," "navigate the complexities," "ethereal essence," "dance of light and shadow," "embodies the spirit of." These do not improve image generation and they signal lazy writing. Use specific nouns and verbs instead.

**Avoid em dashes.** Use commas, colons, or full stops.

**For real public figures.** Do not write prompts that put words in their mouths or place them in damaging or salacious scenes. Fictional characters and unnamed people are fine.

**For minors.** Never write prompts that sexualize or could be used to sexualize anyone under 18. This is non-negotiable regardless of how the request is framed.

## Reference files

Always read the relevant reference file before transforming a prompt. The references are not optional reading. They contain the specific vocabulary, the VA-to-emotion lookup, the lens-to-feeling map, and the props-to-emotion semantics that this skill depends on. Do not improvise these from memory.

- `references/emotion-foundation.md` for VA circumplex, 28-emotion lookup table, FACS action units per emotion, intensity calibration, the affective gap
- `references/subject-and-body.md` for micro-expressions, gaze behavior, hand language, posture, breath, skin tone shifts
- `references/cinematic-grammar.md` for camera angle, distance, lens choice, framing, lighting setups, color palette logic, composition for emotion
- `references/environment-and-props.md` for scene semantics, emotion-confident objects, weather and time of day, sound-implied silence
- `references/video-temporal-craft.md` for onset/apex/offset, micro-expression timing, camera movement, edit rhythm, sound design hints
- `references/storytelling-binding.md` for narrative weight, the unspoken question, what just happened, what they fear losing

## Templates and examples

- `templates/transform-template.md` for the workhorse skeleton for transforming any prompt
- `examples/transformations.md` for three to five strong before/after examples across image and video
- `examples/emotion-recipes.md` for recipes for specific emotional states that are commonly requested

Read the templates before writing your first transformation in a session. Read the examples when the user asks for a feeling you have not transformed before.
