# Video Temporal Craft

Video adds the seventh layer to emotional prompting: time. The same content rendered with different temporal logic carries different emotional weight. This reference covers what changes when you move from still to motion.

## What makes video emotionally different from images

A still image asks the viewer to project a backstory. A video shows them what is happening. The viewer's projection is no longer optional: they will read whatever motion you give them. Three implications:

1. **Pace is emotion**. Fast cuts read as anxiety, action, anger. Slow holds read as grief, contemplation, awe. The pace must match the feeling.
2. **Onset-apex-offset matters**. Real human emotional expressions have a natural envelope: they ramp up, peak briefly, ramp down. Static or abruptly-cut expressions read as artificial. The Biomimetics Graph-Driven paper found this is exactly where most video generators fail.
3. **Sound is half the emotion**. Even when not specified, the prompt should imply sound texture because the model has learned what scenes sound like.

## The onset-apex-offset envelope

From micro-expression research: every facial expression has three phases.

- **Onset**: the muscles activate. For micro-expressions, this is 1/25 to 1/5 of a second. For macro-expressions, 0.5 to 1 second. The "before" phase.
- **Apex**: the peak hold. For micro-expressions, almost no hold (the muscles barely register). For macro-expressions, 1-3 seconds. The "during" phase.
- **Offset**: the muscles release. Slower than onset for genuine emotion, often visible asymmetry. The "after" phase.

A genuine emotional moment in video has all three phases visible. A fake or stylized one usually skips one (instant on, no offset is the AI-tell signature).

When writing a video prompt:

- **For an emotional climax shot**: specify the onset before the apex. "She is composed, then her eyes change first, then her mouth softens, then her shoulder drops." This three-step envelope makes the moment land.
- **For a sustained emotional state**: specify what the offset looks like at the end of the shot. "She holds the expression. Then a slow exhale. The expression begins to release. Cut."
- **For a micro-expression (the involuntary tell)**: specify onset and offset together because the apex is so brief. "A flash of disgust crosses her face, gone before she can stop it. Half a second total."

## Camera motion as emotional vocabulary

What the camera does in a shot is its own emotional statement, independent of what is being filmed.

| Motion | Emotional reading | Use when |
|---|---|---|
| Locked-off (no motion) | Stillness, witness, weight, sometimes oppressive | Grief, ritual, contemplation, the scene speaks for itself |
| Slow push-in (dolly toward subject) | Intensification, intimacy growing, the inward turn | The moment the subject realizes something. The slow rising emotion. |
| Slow pull-out | Revelation, isolation, context arriving | The reveal of how alone they are. The widening of meaning. |
| Slow truck (lateral) | Following, observing, the subject in motion | Tracking a walk, the world moving past |
| Slow tilt up | Awe, finding scale, finding majesty | Looking up to architecture, sky, person of authority |
| Slow tilt down | Defeat, attention narrowing, finding detail | The discovered object, the slow realization |
| Handheld (small motion) | Aliveness, presence, sometimes nervousness | Documentary feel, intimacy |
| Handheld (heavy motion, breath visible in frame) | Anxiety, chaos, immediacy | Crisis, panic, running |
| Steadicam (smooth motion through space) | Inevitability, journey, observation | Walking with the subject, navigating a space |
| Crane up (rise above subject) | Distance arriving, leaving them, scale | The end of a moment, the diminishment of the figure |
| Crane down | Approach, arrival, intimacy growing | Coming to meet someone, finding them |
| Whip pan or quick tilt | Disorientation, sudden change | The reveal, the alarm, the shift in attention |
| Match cut on motion | Continuity through change | Connecting two moments, the through-line |

For models that take camera-motion language (Sora, Veo, Runway, Kling, Luma, Pika), use these phrases directly. Specify both the type of motion and the speed.

## Shot duration matching emotion

How long the shot is on screen is itself the emotional statement.

| Duration | Reading | Examples |
|---|---|---|
| Under 1 second | Anxiety, action, shock | Quick cuts in panic |
| 1-3 seconds | Standard narrative pacing | Most cinema |
| 3-5 seconds | Considered, breathing room | Emotional beats |
| 5-10 seconds | Lingering, weighted | Grief, awe, decision moments |
| 10-30 seconds | Holding, meditative, sometimes uncomfortable | Long-take cinema, monologue |
| Over 30 seconds (single take) | Ritual, time itself as subject | Rare, very deliberate |

When writing a video prompt that the model will render at a fixed duration (5 seconds, 8 seconds, 10 seconds), match the action and pace to that duration. A 5-second clip that asks for "she walks across the room, sits down, picks up the photo, weeps" is rushed. The same prompt for 30 seconds is right.

## The sound prompt (even when sound is not generated)

Many image and video models do not render sound, but specifying sound in the prompt influences visual choices anyway. The model has learned what scenes look like when those sounds are happening.

### Useful sound specifications

- "Silent except for the kettle hissing in the background"
- "The only sound her own breathing"
- "Wind through the eaves, rain on the roof"
- "Traffic muffled through the window, two floors up"
- "A clock ticking in another room"
- "Faint music from a neighbor's apartment, unidentified"
- "The phone vibrates once on the table, she does not pick it up"
- "Her phone buzzes. She does not check it. It buzzes again."
- "A door closes softly somewhere off-camera"

These influence light, framing, body posture, and timing even when no audio is generated. The model has learned the visual signatures of quiet scenes vs. ambient scenes.

### For Sora, Veo, and other audio-capable models

When the model generates audio, specify sound design directly:

- **Diegetic** (sound from in-scene sources): name them. "The kettle whistle, her cup hitting the saucer, her exhale."
- **Atmosphere** (room tone, ambient): "The hum of the refrigerator, distant city traffic, a fan oscillating."
- **Music** (if applicable): name a specific reference. "A solo piano piece in the manner of Erik Satie's Gymnopédies."
- **Silence**: even when no music is added, the silence has texture. "The only sound the rain. No music."

## Micro-expression choreography

For close-up emotional shots in video, choreograph the micro-expressions explicitly. This is the level of detail that separates strong video prompts from generic ones.

### A micro-expression sequence example

"Close-up, locked off. She is composed, listening. The line lands. Her eyebrows draw together first (AU4, half a second). Then her gaze drops, breaking from the camera (one second). Then her jaw tightens (AU23, brief). Her breath catches once. She looks back up, eyes wet, composed again, slightly later than someone who was not affected would have looked up. The whole sequence five to seven seconds."

In prompt-readable form (no AU numbers):

"Close-up, locked-off camera. She is listening, composed. Then her brow furrows softly. Then her gaze drops away from camera. Then her jaw tightens. A small catch in her breath. She looks back up. Her eyes are wet now. She is composed again but the timing is slightly delayed. Five to seven seconds."

The micro-choreography is the emotion. The face is the canvas. The model can render this.

## Edit rhythm (for multi-shot sequences)

When you are writing a prompt for a sequence (a music video, a teaser, a short film), the edit rhythm is part of the prompt.

Three useful patterns:

1. **Building pattern**: shots get shorter as the emotion intensifies. Start with 5-second shots, work down to 1-second cuts at the climax, hold the last shot for 10 seconds. Reads as escalation.
2. **Sustained pattern**: similar duration throughout. Reads as meditative, the rhythm itself the meaning.
3. **Punctuated pattern**: long shots interrupted by occasional very short cuts (a flash of memory, a glimpse of something). Reads as the present interrupted by the past or the unconscious.

Specify the pattern when writing a multi-shot brief.

## The "hold a beat longer" principle

Almost every emotional video prompt benefits from holding the final shot a beat longer than feels comfortable. The viewer's emotional response is in the moment after the action, not during it.

When prompting, explicitly extend the offset:

- Not "she puts down the phone." Instead: "she puts down the phone. She does not move. Two seconds. Three seconds. Then she exhales."
- Not "he closes the door." Instead: "he closes the door. He stands with his hand still on the handle. Four seconds. He lets go."
- Not "she finishes reading the letter." Instead: "she finishes reading. The letter rests in her lap. Her face does not change. The camera holds. Seven seconds."

The hold is the emotion.

## Specific temporal vocabulary for current video models

Different models respond to different vocabulary. Approximate notes (verify current model behavior):

- **Sora**: responds well to natural language descriptions of action sequences. Use clauses like "first... then... and then..." to choreograph time. Native audio generation. Strong with camera motion words.
- **Veo 3**: similar to Sora, strong with natural language sequences, audio-native. Good with cinematic-grammar vocabulary (lens, lighting, angle).
- **Runway Gen-3 / Gen-4**: shorter clips, prompt for one beat at a time, motion control via reference image strongly recommended. Less reliable with multi-step action.
- **Kling**: strong on motion smoothness, responds well to specific camera motion words. Less reliable on complex facial choreography.
- **Luma Dream Machine (Ray)**: image-to-video with prompted motion. Specify the motion you want from the input frame.
- **Pika**: shorter clips, simpler motion, prompt for atmospheric mood plus one or two actions.
- **Higgsfield**: cinematic camera control, prompt for camera move and let subject motion be implicit.

When in doubt, write the prompt as if directing a single five-to-eight-second take with one camera. That is the unit most video models reliably render.

## Quick temporal prompt addition

When transforming a video prompt, add a temporal clause that specifies onset-apex-offset, camera motion, and (where useful) sound texture:

Before: "a woman receiving bad news in a hospital waiting room."

After (temporal layer only): "Medium close-up, locked-off camera, 10-second take. She is sitting, listening. The doctor's words land. First her shoulders drop, half a second. Then her gaze breaks from the doctor and falls to her hands in her lap. Two seconds of stillness. A single slow exhale. Her face does not change. The camera holds for three more seconds after the exhale. The only sound the fluorescent hum and someone in the next room laughing."

The shot now has a temporal envelope and a sound texture. The model can render this as a shot, not as a static scene.
