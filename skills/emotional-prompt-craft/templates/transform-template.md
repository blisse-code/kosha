# Transform Template

Use this template every time you transform a prompt. Fill in privately, then output the final result.

## Step 0. Private analysis (do not show the user)

**Original prompt**:
[paste it]

**Emotional intent (one sentence)**:
[name the specific feeling, not the generic one]

**VA placement**:
- Valence (positive/negative/neutral):
- Arousal (high/mid/low):
- Adjacent emotions to consider blending:

**Intensity level (pick one)**:
- [ ] Neutral baseline (0.0)
- [ ] Latent (0.33) : almost hidden
- [ ] Restrained (0.66) : visible but controlled
- [ ] Peak (1.0) : fully displayed

**Story binding (the four questions)**:
1. What did they just lose / are about to lose?
2. What does the viewer not know yet?
3. What happened in the five minutes before this?
4. What do they most fear someone seeing?

**Unspoken question the image asks**:

**Implied off-screen presence (if any)**:

**Anchor object (the one thing the eye returns to)**:

## Step 1. Layer the cues

For each layer, pick the strongest 2-3 cues that compound rather than repeat. Cross out cues that would dilute the dominant emotion.

### Layer 1: Subject and body
- Face (specific anatomy, not adjectives):
- Gaze direction and lid state:
- Hand position(s):
- Posture / torso angle / weight distribution:
- Breath state:

### Layer 2: Cinematic grammar
- Camera angle:
- Shot scale / distance:
- Lens (with focal length):
- Aperture (depth of field):
- Framing (centering, lead room, etc.):

### Layer 3: Light and color
- Light direction:
- Light quality (hard/soft):
- Color temperature:
- Color palette logic:
- Specific cinematographer / painter reference (optional):
- Time of day:

### Layer 4: Environment and props
- Space (specific type):
- Season / weather:
- 1-3 anchor objects (no more):
- Implied sound texture:

### Layer 5: Story binding (woven into above)
- Residue 1 (something half-done, just-after, or held):
- Residue 2:
- Contradiction (surface vs buried emotion):

### Layer 6 (video only): Temporal craft
- Camera motion (or locked-off):
- Shot duration:
- Onset-apex-offset choreography:
- Sound design (if audio-native model):

## Step 2. Compose the final prompt

Choose a structure that matches the user's preference:

**Option A: User's labeled structure**
Fit each layer into the existing labels:
- Model Description: [Layer 1 face + body, framed as subject]
- Fashion and Style: [from original prompt + emotion-appropriate fabric texture]
- Atmosphere and Background: [Layer 4 space + Layer 3 light]
- Additional Details: [Layer 5 story residues + Layer 2 framing language]
- Technical Specifications: [Layer 2 camera + lens + aperture + Layer 3 color reference]

**Option B: Natural-language prose**
Stack the layers in a single descriptive paragraph in this order: subject and body → cinematic grammar → environment → story residues → temporal (for video).

**Option C: Comma-separated tag style (for some models)**
Subject anatomy tags, cinematic grammar tags, environment tags, light/color tags, mood reference. Order matters: lead with what carries most weight.

## Step 3. Self-check

Before outputting, run the prompt through these checks:

- [ ] Could I have written a more specific cue than an adjective anywhere in this? If yes, fix it.
- [ ] Are there any AI-marker phrases? (delve, tapestry, navigate, ethereal, dance of light) Remove them.
- [ ] Did I use any em dashes? Replace with commas, colons, or full stops.
- [ ] Is the emotion in this prompt one specific feeling, or did I pile on three contradictory ones?
- [ ] Would a viewer come away with the unspoken question I identified? If not, why not?
- [ ] If this is a low-arousal positive emotion (calm, serene, content), does the environment carry it? (The face alone will not.)
- [ ] If it is video, does the prompt have an onset-apex-offset envelope or am I asking for an instant emotional snap?

## Step 4. Output

Use this format:

```
**Emotional intent**
[One sentence]

**Rewritten prompt**
[The transformed prompt]

**Why this version works**
- [Layer that carried the most weight and why, one line]
- [Second layer that carried weight, one line]
- [Optional: a noted risk or alternate the user could try, one line]
```

If the user asked for variants, repeat the rewritten prompt with explicit emotional registers labeled:

- Variant 1: Latent (the feeling almost hidden, viewer leans in)
- Variant 2: Restrained (the feeling visible, the subject working to hold it)
- Variant 3: Displayed / peak (the feeling fully on the face and in the body)

Do not offer "more cinematic" vs "less cinematic" as variants. That is not a meaningful difference. Vary on the emotional axis.
