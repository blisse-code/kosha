# Emotion Foundation

The vocabulary and mental model the rest of the skill depends on. Read this first.

## The valence-arousal (VA) circumplex

Russell's 1980 circumplex model places emotions in a 2D plane. Valence is the horizontal axis: negative (left) to positive (right). Arousal is the vertical axis: calm/low (bottom) to excited/high (top). This is the dominant model in modern affective computing research and is the basis for state-of-the-art generation models like EmotiCrafter and EmoStyle.

Why this matters for prompts: emotions are not labels, they are positions in a continuous space. "Sad" and "depressed" are nearby. "Furious" and "calm" are diagonally opposite. "Bored" and "tired" are close but not identical (bored has slightly more arousal). When the user names an emotion, place it in space first. Adjacent emotions share visual cues and can be mixed.

## The 28-emotion lookup table

This is the precise mapping the EmoStyle and EmotiCrafter papers use, derived from the circumplex model. Use it when you need to either pick the right adjacent emotion or describe an in-between feeling that does not have a single English word.

| Emotion | Angle (°) | Valence | Arousal | Quadrant |
|---|---|---|---|---|
| Happy | 8 | +0.99 | +0.14 | High-V, mid-A |
| Delighted | 25 | +0.91 | +0.42 | High-V, high-A |
| Excited | 49 | +0.66 | +0.75 | High-V, high-A |
| Astonished | 70 | +0.34 | +0.94 | Slight-V, very high-A |
| Aroused | 74 | +0.28 | +0.96 | Slight-V, very high-A |
| Tense | 93 | -0.05 | +0.99 | Neutral-V, very high-A |
| Alarmed | 97 | -0.11 | +0.99 | Slight-neg-V, very high-A |
| Angry | 99 | -0.16 | +0.99 | Neg-V, very high-A |
| Afraid | 116 | -0.44 | +0.90 | Neg-V, high-A |
| Annoyed | 123 | -0.55 | +0.84 | Neg-V, high-A |
| Distressed | 138 | -0.74 | +0.67 | Neg-V, mid-A |
| Frustrated | 141 | -0.78 | +0.63 | Neg-V, mid-A |
| Miserable | 189 | -0.99 | -0.15 | Very neg-V, low-A |
| Sad | 208 | -0.89 | -0.46 | Neg-V, low-A |
| Gloomy | 209 | -0.88 | -0.49 | Neg-V, low-A |
| Depressed | 211 | -0.86 | -0.52 | Neg-V, low-A |
| Bored | 242 | -0.47 | -0.88 | Slight-neg-V, very low-A |
| Droopy | 257 | -0.23 | -0.97 | Neutral-V, very low-A |
| Tired | 268 | -0.04 | -1.00 | Neutral-V, very low-A |
| Sleepy | 272 | +0.03 | -1.00 | Neutral-V, very low-A |
| Calm | 316 | +0.72 | -0.69 | Pos-V, low-A |
| Relaxed | 318 | +0.74 | -0.67 | Pos-V, low-A |
| Satisfied | 319 | +0.76 | -0.66 | Pos-V, low-A |
| At ease | 321 | +0.78 | -0.63 | Pos-V, low-A |
| Content | 323 | +0.80 | -0.60 | Pos-V, low-A |
| Serene | 329 | +0.85 | -0.52 | Pos-V, low-A |
| Glad | 349 | +0.98 | -0.19 | Pos-V, slight low-A |
| Pleased | 353 | +0.99 | -0.12 | Pos-V, slight low-A |

## Where models struggle

Empirical finding from the EmoStyle paper, confirmed across EmoGen and EmotiCrafter: the VA region between 242° and 329° (bored, droopy, tired, sleepy, calm, relaxed, satisfied, at ease, content, serene) is the hardest for current generation models to render accurately. Two reasons:

1. Training data is biased toward high-arousal expressive faces because that is what people post online.
2. Low-arousal positive emotions look subtle on the face: a slight softening of the eyes, a small relaxation of the jaw, no big AU activations.

Practical consequence: for emotions in this band, do not rely on facial expression alone. Carry the emotion in the environment, light, posture, props, and time of day. A truly serene image is often more about the chair, the window, the steam off the tea, the absence of phone, than about the face.

## Discrete category mapping (Ekman + Mikels)

When the user names a categorical emotion, this is the standard mapping. Use this when the user wants a clean discrete emotion and is not asking for nuance.

**Ekman's six basic emotions plus neutral**: anger, disgust, fear, happiness, sadness, surprise, neutral. These are universally recognizable across cultures.

**Mikels eight (used in EmoSet and most affective computing datasets)**:
- Positive: amusement, awe, contentment, excitement
- Negative: anger, disgust, fear, sadness

When the user says "happy" without further detail, default to the Mikels splits because they generate more interesting images. "Amusement" gives you something specific to render (laughing at something, balloons, a joke). "Happy" gives you a generic smile.

## FACS Action Units per emotion

Facial Action Coding System (Ekman and Friesen, 1978). AUs are individual muscle movements. Naming them in a prompt gives the model anatomically specific cues. Use AU language for portrait and close-up work where the face carries the load.

The numbered AUs that matter most:

| AU | Name | What it does visually |
|---|---|---|
| 1 | Inner brow raiser | Inner ends of eyebrows lift, creating that pleading or sad shape |
| 2 | Outer brow raiser | Outer ends lift, gives surprise or skepticism |
| 4 | Brow lowerer | Brows pull together and down, the furrow of concentration, anger, or sadness |
| 5 | Upper lid raiser | Eyes widen, the white above the iris shows |
| 6 | Cheek raiser | Cheeks lift, crinkles at outer eye, the Duchenne marker of genuine smile |
| 7 | Lid tightener | Lower lids tense up, that hard look in anger |
| 9 | Nose wrinkler | Disgust signature, the upper lip pulls and the nose creases |
| 10 | Upper lip raiser | Disgust or contempt, upper lip lifts asymmetrically |
| 12 | Lip corner puller | The smile mechanism, corners of mouth go up and back |
| 15 | Lip corner depressor | The mouth pulls down at the corners, sadness marker |
| 17 | Chin raiser | Chin pushes up, creates a pouty or sad look |
| 20 | Lip stretcher | Lips pull horizontally, fear marker |
| 23 | Lip tightener | Lips press thin, restrained anger or determination |
| 24 | Lip presser | Lips press together harder than 23, holding back speech |
| 25 | Lips part | Lips slightly open, often passive |
| 26 | Jaw drop | Mouth opens, jaw drops relaxed (subtle surprise) |
| 27 | Mouth stretch | Mouth opens wide actively (dramatic surprise, shock, scream) |

**Combinations per emotion**:

- **Happiness**: AU 6 + AU 12. Without AU 6 (cheek raiser) it reads as fake or polite, not genuine.
- **Sadness**: AU 1 + AU 4 + AU 15. The pleading inner brows plus the furrow plus the downturned mouth. Often AU 17 added.
- **Anger**: AU 4 + AU 5 + AU 7 + AU 23. Brows down, eyes wide, lids tight, lips thin. Without AU 7 it reads as surprise or fear instead.
- **Fear**: AU 1 + AU 2 + AU 4 + AU 5 + AU 20. Eyebrows raised and pulled together at the same time (mechanically distinctive), eyes wide, lips stretched horizontally.
- **Surprise**: AU 1 + AU 2 + AU 26 (or AU 27 for shock). Eyebrows up, mouth open. Fear and surprise share many AUs and are commonly confused.
- **Disgust**: AU 9 + AU 10 + AU 25. Nose wrinkles, upper lip raises, mouth slightly open in revulsion.
- **Contempt**: Asymmetric AU 12 (one corner only). Very different from a smile despite sharing the muscle.

**Prompt usage**: do not write "AU6+AU12" in the prompt itself; the model will not parse it. Translate to natural language: "crinkles at the outer corners of the eyes, cheeks lifted, a genuine unguarded smile" is the AU6+AU12 combination in prompt-readable form.

## Intensity calibration: four levels

The EmoStyle paper found four intensity levels give meaningful visual differentiation: 0.0 (neutral), 0.33, 0.66, 1.0 (peak). When writing a prompt, pick the right level for the moment, because that is also what dictates how to phrase the cues.

| Level | Name | When to use | Phrasing cues |
|---|---|---|---|
| 0.0 | Neutral baseline | Establishing shots, before-state, contrast | Composed face, soft eye, mouth at rest |
| 0.33 | Latent | The viewer has to lean in. Most powerful for portraits and stillness. | A trace of, the smallest, barely, almost imperceptible, just the start of |
| 0.66 | Restrained | Visible but controlled. The viewer knows what they are feeling and that they are working to hold it. | Holding back, controlled, the muscles working, eyes wet but not crying |
| 1.0 | Peak / displayed | The expression is the subject. Moments only, not portraits. | Full, open, unguarded, breaking, peak of, the moment of |

The default for most emotionally resonant work is latent or restrained. Peak is for the climactic frame in a sequence, or for a specific dramatic intention. Constant peak intensity exhausts the viewer and reads as melodrama.

## The affective gap

Coined by Hanjalic (2006), referenced across EmoGen and EmotiCrafter. The gap is this: emotions are abstract; pixels are concrete. The model cannot generate the abstract directly. It can only generate concrete renderable content. So an emotional prompt is really a stack of concrete sensory cues that together imply the abstract feeling.

Three failure modes when writing emotional prompts:

1. **Emotion words only**: "a sad woman." This gives the model nothing to work with except a stereotype.
2. **Color and style only**: "a melancholic blue desaturated cinematic image of a woman." Better, but still abstract. The EmoGen paper specifically shows that color/style adjustments alone achieve only ~29% emotion accuracy.
3. **Adjective pileup**: "a hauntingly beautiful melancholic atmospheric cinematic moody woman." Adjectives are not concrete. They collapse into noise.

The fix: name the renderable. Not "sad" but "downturned inner brow corners, eyes wet, looking past the camera, half-finished glass of water on the table, soft north light, navy wool sweater, late afternoon." The model can render every word in that list.

## Subject-emotion blending

EmotiCrafter shows that for any subject (a child in an amusement park) you can override the default emotion of that subject by specifying VA coordinates. This means a prompt can deliberately put a happy subject in a sad scene (a child at a birthday party who is somehow lonely), or a sad subject in a happy scene (a mourner at a wedding). For these layered images, write the subject's emotional state into the body and the environment's emotional state into the surroundings, and let the visual tension carry the meaning.

## The most useful single-emotion shortcuts

If a user names one of these common emotions and gives no further specification, default to these combinations:

- **Lonely** → low arousal, slightly negative valence. Distance, negative space, single subject, soft cool light, urban or interior context, no companion in frame, posture turned away, gaze unfocused or out-of-frame.
- **Grief** → low arousal, very negative valence. Restrained AU1+AU4+AU15, eyes wet not crying, slack hands, soft window light, muted palette, something specific the grief is for (object, empty place setting, child's drawing).
- **Tense** → high arousal, mid-negative valence. AU4+AU7+AU23. Tight jaw, shallow breath visible, hands gripping something, harder light, tighter frame, lower angle.
- **Tender** → low arousal, positive valence. Soft AU6, eyes half-closed, mouth at rest with slight AU12, touch in frame, warm motivated light, shallow depth of field, slow.
- **Awe** → mid arousal, very positive valence. AU1+AU2+slack jaw, eyes open and uplifted, slight intake of breath, vast scale in environment, low angle looking up.
- **Quiet shame** → low arousal, negative valence. AU17 plus downcast gaze, slight asymmetric AU15, hands hidden or close to body, neutral-to-cool light, mid-distance frame.
- **Restrained fury** → high arousal, negative valence, controlled. AU4+AU7+AU23+AU24. Jaw clamped. Eyes too still. Hands visibly tight. Wide-ish lens that lets the room press in.
- **Contentment** (the model-weak quadrant) → carry it in environment, not face. Warm interior, motivated source like a window or lamp, low busy-ness in scene, a beverage halfway done, soft AU6, eyes half-lidded looking at something specific.
