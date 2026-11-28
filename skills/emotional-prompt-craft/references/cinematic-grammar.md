# Cinematic Grammar

The frame is a feeling before it is an image. Camera position, lens, framing, light, and color each carry emotional meaning independent of subject. Get these right and the prompt does most of its work before the model renders a single pixel of the subject.

## Camera angle: the vertical axis of power and intimacy

Where the camera sits relative to the subject's eye line is one of the strongest emotional cues in cinema. Models respond to angle language reliably.

| Angle | Emotional reading | When to use |
|---|---|---|
| Bird's-eye / top-down | Isolation, helplessness, surveillance, fate | Grief in a wide room, defeat, an overhead of a single figure |
| High angle (looking down on subject) | Diminishment, vulnerability, pity, condescension | Subject as smaller than the moment, childlike states, defeat |
| Slight high angle | Tenderness, observation, gentle distance | Sleeping subjects, intimate moments without participation |
| Eye-level | Equality, directness, journalistic, neutral | Default for most portraits and dialogue |
| Slight low angle | Quiet dignity, respect, presence | Portraits of strength without bombast |
| Low angle | Power, threat, awe, intimidation | Heroic shots, also villains, also moments of standing-up-to |
| Worm's-eye / extreme low | Monumental, alienating, dreamlike | Use sparingly; reads as stylized |

Angle interacts with subject expression. A high angle on a smiling face reads as a kindly observer looking down on someone happy. The same high angle on a tear-streaked face is devastating because it amplifies smallness. Pick the angle that compounds the emotion, not one that fights it.

## Camera distance: the shot scale

Distance controls intimacy. The closer the camera, the more emotional the read.

| Scale | Frame includes | Emotional reading |
|---|---|---|
| Extreme close-up (ECU) | Eyes only, mouth only, a single hand | Microscopic emotion, the involuntary tell, the detail that gives everything away |
| Close-up (CU) | Head and top of shoulders | Direct emotional address, the subject's interior |
| Medium close-up (MCU) | Mid-chest to top of head | Social distance, conversation, the most-used scale in narrative |
| Medium shot (MS) | Waist up | Subject in their world, gesture readable |
| Cowboy / medium-long | Mid-thigh up | Posture readable, classic editorial |
| Long shot (LS) | Full body in environment | Subject defined by their context |
| Extreme long shot (ELS) | Subject small in vast scene | Isolation, scale, the human against the world |

When you want emotional intensity, push closer. When you want context to carry the feeling, pull back. A medium shot does both jobs poorly. Either commit to the face or commit to the world.

## Lens choice: the optical character

Different focal lengths render the same face and space differently. Models respond well to focal-length language when given in millimeters or in lens character terms.

| Lens | Character | Emotional use |
|---|---|---|
| 14-24mm (ultrawide) | Distortion, expanded perspective, anxious | Disorientation, claustrophobia inverted (the room is bigger than it should be), fever-dream |
| 24-35mm (wide) | Spacious, environmental, distorts at edges | Subject in their environment, slight unease if very close |
| 35mm | The cinematic neutral, slight environmental context | Documentary, witness, naturalistic |
| 50mm | The "human eye" focal length, no distortion | The default emotional honesty lens |
| 85mm | Compressed, flattering, separates subject from background | The portrait lens, intimate without being inside |
| 135mm | Compressed strongly, voyeuristic distance | Watching from outside, longing, observation without participation |
| 200mm+ | Extreme compression, layers stacked, telephoto reach | The stranger across the street, surveillance, isolation in a crowd |

Lens choice should match what the prompt is doing emotionally. A close intimate moment of grief is wrong on a 14mm and right on an 85mm. A figure dwarfed by a hospital corridor is right on a 24mm or even 14mm and wrong on an 85mm. Get this match wrong and the emotion will not land regardless of how well the face is rendered.

### Aperture and depth of field

- **Wide aperture (f/1.2-f/2)**: shallow depth of field, the world dissolves around the subject. Subjective, intimate, separating the subject from the noise of their environment.
- **Mid aperture (f/4-f/5.6)**: enough sharpness to carry detail in subject and some context. The editorial default.
- **Narrow aperture (f/8-f/16)**: deep focus, everything sharp. Documentary, objective, the subject is part of the world they are in, not above it.

A grief portrait at f/1.4 says "this is their interior." The same portrait at f/8 says "this is happening in a real specific place."

## Framing inside the frame

Within the chosen shot scale, where you put the subject matters.

- **Centered**: stillness, formality, monumental, sometimes confrontational. Use for stillness and gravity.
- **Rule of thirds**: the default cinematic positioning. Reads as composed and considered.
- **Pressed to one edge**: tension, the subject about to leave or be removed, isolation.
- **Lead room (space ahead of the subject's gaze or motion)**: anticipation, hope, motion in the present.
- **Reverse lead (gaze leads into empty space behind them, or space behind the subject)**: longing for what is left behind, regret, something following.
- **Cut off at the eyes or above the eyes**: violation of standard framing, anxiety, the subject does not get to be fully present.
- **Headroom collapsed (top of head at edge or out of frame)**: pressure, ceilings closing in.
- **Headroom excessive**: smallness, the figure dwarfed by sky or ceiling.

## Lighting: the single most emotional choice

If the budget allows only one variable to be controlled, control the light.

### Direction

Where the key light comes from dictates the read.

| Direction | Reading |
|---|---|
| Front (flat, on-axis) | Neutral, journalistic, ID-photo-like, sometimes harsh |
| 45-degree front (loop) | Classic flattering portrait, soft round volume |
| Side (Rembrandt: 45 degrees and slightly above, triangle of light on far cheek) | Romantic, classical, half in shadow, half in light. The default for serious emotional portraits. |
| Side (split: hard from one side, half face in shadow) | Conflict, divided self, danger, noir |
| Top-down | Interrogation, theatre, sometimes ethereal if soft |
| Underlit (light from below) | Horror, alien, mostly to avoid unless deliberate |
| Backlit (rim only) | Silhouette, mystery, the figure as shape, hot summer late afternoon, divine |
| Window light (left or right, soft, falling off) | The single most emotionally rich light. Defaults to contemplative, true, witnessed. |

### Quality

- **Hard light** (small or distant source): high contrast, deep shadow, dramatic, sometimes harsh. Sun at noon, single bare bulb, headlight at night. Reads as exposure, vulnerability, scrutiny.
- **Soft light** (large or close source): low contrast, gentle falloff, forgiving. Overcast sky, north-facing window, large softbox. Reads as gentle, tender, witnessed kindly.
- **Mixed light** (some hard, some soft, or one source falling off into another): the most cinematic. Reads as real.

### Color temperature

- **Warm (2700-3200K, tungsten, candles, sunset)**: nostalgia, intimacy, the inside of a home, memory, sometimes oppressive (hot, fevered).
- **Neutral (5000-5500K, daylight, white walls in midday)**: clinical, journalistic, present-tense, sometimes cold by comparison.
- **Cool (6500-10000K, overcast, north window, twilight)**: melancholy, distance, contemplation, depression, dawn before something happens.
- **Mixed temperature (warm interior light against cool exterior light through a window)**: the most cinematic look in the world. Always works for emotional weight.

### Specific lighting setups by emotion

- **Grief**: north window, soft, cool, falling off to shadow on the side away from the window. Late afternoon.
- **Tenderness**: warm motivated source (lamp, fire, candle), low key, large soft fill. Evening.
- **Anxiety / threat**: hard side or top light, high contrast, deep shadows, possibly mixed temperatures fighting each other.
- **Awe**: large overhead source (sky through a clerestory, vault, dome), the subject lit from a height, possibly a beam picking them out.
- **Exhaustion**: flat overhead practicals (office fluorescents, hospital strip lights), no key, no rendering, the light a punishment.
- **Hope**: low-angle backlight (the rising sun, a window opening), warm spilling over the subject's hair and shoulders, the face still in some shadow.
- **Restrained joy**: window light again, warmer than for grief, with one lamp adding a small kiss of warm on the opposite side.

## Color palette: the chromatic mood

Color is what the eye reads first, before composition or content.

### Three palette logics

1. **Warm-dominant**: yellows, oranges, browns, reds. Reads as intimate, alive, memory, danger depending on saturation. Most home-interior emotional work.
2. **Cool-dominant**: blues, teals, greys. Reads as distance, melancholy, contemplation, isolation, sometimes peace. Most outdoor or dawn work.
3. **Warm-cool tension (complementary)**: warm subject in cool environment, or warm interior visible through a cool exterior. The most cinematic look. Carries layered emotion.

### Saturation logic

- **Desaturated**: numbness, grief, dissociation, documentary truth, age.
- **Mid saturation**: present-tense, real, lived-in.
- **Saturated**: vitality, joy, danger, dream, memory of childhood.
- **Selective saturation (one color holds, everything else desaturated)**: the meaning of that color carries the image. The red coat in the grey street.

### Specific palette references the model knows

- **Wong Kar-Wai**: saturated reds and greens, neon spillage, warm streetlight contamination. For longing and the romantic past tense.
- **Roger Deakins**: muted but rich, the warm side of cool, masterclass in motivated source. For solidity, weight, real-world emotional gravity.
- **Bradford Young**: low-key, dark skin rendered in luminous shadow, warm motivated source, soft fall-off. For interior emotional truth.
- **Robby Müller (Wenders era)**: bright but bleached, available light, neon and fluorescent contamination. For loneliness in modernity.
- **Vittorio Storaro**: saturated complementary palettes, often warm-cool divided. For myth-scale emotion.
- **Edward Hopper (painter)**: warm interior light against cool exterior, isolated figures, hard geometry of architecture. For urban loneliness.
- **Andrew Wyeth (painter)**: neutral-cool dry palette, single figure in landscape, soft north light. For rural melancholy and patience.

Citing a cinematographer or painter by name often gives the model a stronger palette anchor than describing the palette in adjectives. Use the names.

## Composition for emotion

Beyond rule-of-thirds, specific compositional choices read emotionally:

- **Symmetry**: stillness, formality, fate, sometimes confrontation. Use for stoic stillness, ritual, monument.
- **Strong asymmetry**: motion, tension, off-balance, the moment of disturbance.
- **Leading lines into the subject**: pressure, fate, the world pointing at them.
- **Leading lines out of the subject**: motion, escape, hope, releasing.
- **Closed composition (everything contained in frame)**: contained emotion, the room as the whole world, claustrophobia.
- **Open composition (elements cut off at edges, suggesting more beyond)**: unfinished, world is larger, the moment is partial.
- **Foreground occlusion (something between camera and subject)**: voyeurism, observation, distance, sometimes barrier.
- **Through-a-window or through-a-doorway**: the viewer is outside their world, distance, intrusion, longing to enter.
- **Mirror reflection**: doubled self, fracture, the subject seeing themselves.

## Time of day

The single most underused variable in flat prompts. The hour carries emotional logic.

- **Pre-dawn (5-6 AM, cold blue, low light)**: solitude, before-the-day, mourning, insomnia, ritual.
- **Golden hour morning (6-8 AM, warm low sun)**: hope, beginning, freshness, optimism.
- **Mid-morning (9-11 AM, clear bright)**: alertness, productive, brisk, sometimes harsh.
- **Noon (12-2 PM, overhead hard light)**: exposure, presence, sometimes oppressive.
- **Afternoon (3-5 PM, warm slanted)**: settled, working, contemplative, the long part of the day.
- **Golden hour evening (5-7 PM seasonal)**: nostalgia, ending, completion, the most emotionally charged light in cinema.
- **Blue hour (just after sunset, cool ambient light)**: transition, longing, in-between, the gap.
- **Night interior with practicals**: intimacy, refuge, secret, ritual.
- **Night exterior**: danger, possibility, loneliness, freedom from observation.
- **3 AM**: insomnia specifically. The hour with its own emotional reading.

## Putting it together: the cinematic clause

When transforming a prompt, add a single cinematic clause that locks in angle, distance, lens, light, and time. Example:

Before: "a portrait of a woman thinking about her divorce."

After (cinematic layer only): "Medium close-up on an 85mm lens at f/2, slight low angle, soft north window light from camera left falling off into shadow on her right, late afternoon in early November, cool ambient with one warm lamp out of frame catching the edge of her hair."

That clause does not name the emotion but it has already chosen it. The rest of the prompt (subject, body, props, story) then compounds in the same direction.
