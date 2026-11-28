# Subject and Body

The body carries emotion more than the face does. A face can lie. A posture rarely does. When a prompt is failing emotionally, the first place to look after lighting is usually body language.

## The face: beyond the basic six expressions

Standard text-to-image models default to stereotyped expressions when given emotion words. Override the default with anatomical specificity.

### The eyes

The eyes are the highest-bandwidth emotional channel. Specify these where it matters:

- **Gaze direction**: at camera (confrontation, intimacy, accusation), out of frame (distraction, longing, dissociation), at an object in scene (love, fear, fixation), down (shame, defeat, concentration), unfocused (shock, dissociation, exhaustion).
- **Lid position**: fully open (alertness, fear, anger), three-quarter (default), half-lidded (relaxation, sensuality, exhaustion, sadness), closed but not squeezed (peace, anticipation, prayer), squeezed (pain, intense focus, restraint).
- **Pupils**: dilated (attraction, fear, low light, drugs), constricted (anger, bright light), normal. Pupil dilation is renderable only in close-up.
- **Tear state**: dry, glassy (the moment before tears, the most powerful emotional state to render), one tear, actively crying, dried tear tracks (the aftermath, which is often more powerful than the act).
- **The shape of looking**: a "thousand-yard stare" is unfocused gaze plus relaxed but open lids plus no micro-movement. The "ready to fight" look is direct gaze plus AU7 lid tightener plus slight chin tuck.

### The mouth

After the eyes, the mouth. Specify:

- **Lip tension**: relaxed, slightly parted (AU25), pressed thin (AU23, restrained anger or determination), tight pressed (AU24, holding back speech or tears), bitten (anxiety), licked (anticipation or anxiety).
- **Asymmetry**: any asymmetric mouth movement reads as complex emotion. A genuine smile is symmetric. A polite smile is often asymmetric. Contempt is one-sided AU12. A wry expression is one-sided AU14 (dimpler) plus the smile mechanism.
- **Breath**: lips slightly parted because breathing through the mouth, or pursed for control, or slack from exhaustion. Visible exhale in cold air is one of the strongest emotional cues available.

### The brow

Three states to specify:

- **Raised**: AU1 (inner) gives sad/concerned/pleading, AU2 (outer) adds surprise/skepticism, both together is fear or astonishment.
- **Furrowed**: AU4 pulls brows together and down. Concentration, anger, sadness depending on what the rest of the face is doing.
- **Asymmetric**: one raised, one neutral is skepticism or doubt. Hard to generate cleanly but powerful when it works.

### Skin and complexion shifts

Research (Kramer 2026) shows AI models default to visible complexion shifts per emotion: happiness → brighter, more saturated skin; sadness → duller, slightly desaturated. You can either lean into this or fight it. To fight it, specify: "matte skin, even tone, no flush" overrides the default.

To use it deliberately:

- **Flush**: cheeks pink from cold, from running, from embarrassment, from arousal, from anger. Specify which because they look different (anger flushes the neck too; embarrassment is high on the cheek; cold is the nose and cheek; arousal is upper chest and neck).
- **Pallor**: drained color around the mouth and under the eyes signals shock, illness, grief, fear.
- **Sweat**: forehead sheen (heat, exertion), upper lip beading (nerves), neck and back (heat, fear), no sweat where there should be (uncanny).

## The hands

Hands carry more emotional weight than the face in most editorial work. They are also where text-to-image models often fail technically, so specifying them gives you a layer of control.

### Hand positions per emotional state

- **Anxiety**: hands at face (covering mouth, on cheek, against forehead), wringing, picking at cuticles, holding own opposite arm, gripping fabric.
- **Defensiveness / withdrawal**: arms crossed, hands tucked into sleeves, fists in pockets, holding a bag or coat against the chest like armor.
- **Tenderness / connection**: touching another person's hand or shoulder, cradling, palm-up gesture, fingers lightly intertwined, brushing hair back.
- **Anger restrained**: fists at sides (knuckles visible), gripping the edge of a table, hands behind back (held there deliberately), one fist pressed against the opposite palm.
- **Grief**: hands open in lap palm-up (the universal gesture of receiving what you cannot fight), one hand at the throat or mouth, both hands holding a single object (a photo, a phone, a letter).
- **Shame**: hands hidden, in pockets, behind back not aggressively but to disappear, one hand covering the opposite wrist.
- **Exhaustion**: hands resting heavy on knees or thighs, palm-down, fingers loose, no tension at all. The absence of tension is the signal.
- **Awe**: hands forgotten. Often slightly out from the body, palms turning up, fingers loose. The body has stopped managing the hands.

### What the hands are touching

Often more important than the hand position itself. Specify the object and the way it is being touched.

- A cold cup of coffee held in both hands says one thing.
- A phone held face-down on the table says another.
- A doorframe being leaned on says a third.

## The body axis

How the torso relates to the camera and to other people in frame.

- **Square to camera**: confrontation, presentation, formality, stillness. Reads as either confident or defensive depending on what the face is doing.
- **Three-quarter turn**: the most flattering and emotionally readable default. Allows asymmetry, leaves an opening for the viewer to enter the frame.
- **Profile**: distance, isolation, observation. The subject is in their own world. Strong for grief, contemplation, longing.
- **Turned away (back to camera)**: refusal, withdrawal, intimacy of trust, mystery. Surprisingly versatile and often more emotional than a face.
- **Body forward, face away**: the most active emotional pose. Reads as conflicted, mid-motion, in the act of leaving or staying.

## Weight and shoulders

Where the weight sits in the body is the fastest read.

- **Shoulders forward and down**: defeat, depression, sustained grief, exhaustion.
- **Shoulders high and tight**: anxiety, cold, anger held in.
- **Shoulders dropped and back**: relaxation, after-the-storm release.
- **Asymmetric shoulders (one higher)**: tension, listening, watchful.
- **Weight on one leg, hip cocked**: ease, casualness, sometimes seductive depending on context.
- **Weight on both feet evenly, slightly forward**: alertness, engagement.
- **Weight back on the heels**: hesitation, leaning away from something.

## The negative space the body creates

The body in frame creates negative space around it. The shape of that negative space is itself emotional content.

- A figure pressed into the corner of the frame leaves a large empty area opposite. The emptiness is the loneliness.
- A figure centered with symmetrical negative space feels formal, stoic, monumental.
- A figure with negative space ahead of them (lead room) feels in motion or anticipating. The same figure with negative space behind feels held back, or that something is gaining on them.

This is why composition is an emotional choice, not just an aesthetic one. See `cinematic-grammar.md` for more on this.

## Breath and small motion

For video specifically (and for video stills where the still implies motion):

- **Visible breath**: cold air, the chest rising and falling, the shoulders moving with each breath.
- **Held breath**: chest unnaturally still, the stillness itself a cue.
- **Sharp inhale**: shoulders just lifted, mouth just parted, the moment of registering something.
- **Long exhale**: shoulders just lowered, mouth slightly open, body just emptied.
- **Small involuntary movements**: a swallow, a slow blink, a hand brushing hair back without thought, the foot tapping. These are the things that make a generated subject feel alive.

For static images, you can still imply breath. "Mid-inhale" or "just-exhaled" gives the generator a temporal anchor.

## Cultural and contextual modifiers

Emotional expression varies by culture (Matsumoto et al. 2008b on cross-cultural display rules). When the subject is identified culturally, calibrate intensity.

General defaults from the research:

- East Asian and Southeast Asian editorial work tends to read emotion through restraint. Latent or restrained intensity often lands better than peak. Eye and posture cues do more work than mouth cues.
- Mediterranean, South Asian, and Latin American contexts tolerate higher displayed intensity without reading as melodrama.
- Northern European contexts default to restraint. The contrast of breaking that restraint is often the emotional payoff.

These are heuristics, not rules. The character of the specific person matters more than the culture, but cultural default helps the model lean in a direction that fits the brief.

## Quick subject-body prompt addition

When transforming a prompt, fold these into a single short clause that is anatomically specific. Example:

Before: "a sad woman in her apartment."

After (subject and body only, leaving other layers for other refs): "a woman in her thirties, three-quarter turn to camera, inner brow corners drawn up and together, eyes wet but not crying, lower lids holding the tears, one hand at the base of her throat, the other open palm-up in her lap, shoulders dropped, mid-exhale, mouth slightly parted in a sound she did not mean to make."

The second version is what the model can render. The first version is what the model imagines you mean.
