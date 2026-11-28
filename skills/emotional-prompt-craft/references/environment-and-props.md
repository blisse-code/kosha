# Environment and Props

The world around the subject carries emotional weight independent of the face. Yang et al. (EmoGen, 2024) ran an "emotion confidence" study across the EmoSet dataset and found that specific objects and scenes are statistically tied to specific emotions: mountains evoke awe, cemeteries evoke sadness, while objects like "tree" are emotion-neutral. This means the right prop or scene can do half the work of an emotional prompt before the subject is even rendered.

This file is the lookup for which environmental elements carry which emotional charge, plus how to layer them so they compound rather than fight.

## The emotion-confidence principle

Some objects and scenes have strong emotional associations encoded in the training data of every major model. Other objects are emotionally neutral. When you want emotional weight, use the high-confidence items. When you want ambiguity, use neutral items.

### High-confidence emotional objects and scenes

| Object / Scene | Strongest emotion | Why it works |
|---|---|---|
| Cemetery, graveyard | Sadness, grief, contemplation | Cultural ritual of mourning |
| Hospital corridor | Fear, dread, waiting | Site of crisis |
| Empty playground (no children) | Sadness, longing, nostalgia | Absence of the expected |
| Single empty chair | Loss, longing, missing someone | Empty space where a person was |
| Wedding venue (empty after) | Bittersweet, ending of joy | Post-celebration emptiness |
| Mountain peak, vast landscape | Awe, smallness, freedom | Scale dwarfing the human |
| Ocean (calm, vast) | Contemplation, awe, smallness | Vastness without threat |
| Ocean (storm, breaking) | Fear, sublime terror, rage | Vastness with threat |
| Snow-covered mountain | Awe, isolation, purity | Sublime untouched scale |
| Forest path at dusk | Mystery, transition, unknown | Liminal space |
| Birthday party with balloons | Amusement, joy | High training-data signal |
| Christmas lights, decorated tree | Warmth, nostalgia, family | High training-data signal |
| Aquarium, planetarium | Wonder, contemplation | Curated awe |
| Library, old bookshop | Solitude, contemplation, time | Slow space |
| Train station, airport (empty hours) | Loneliness, transition, longing | In-between space |
| Diner at 3 AM | Insomnia, loneliness, intimacy | The Hopper signature |
| Hospital waiting room | Dread, time slowed | Anticipation of news |
| Childhood bedroom (untouched) | Nostalgia, return, grief for past self | Time-frozen space |
| Funeral, casket | Grief, formal mourning | Direct cultural signal |
| Empty stage, single spotlight | Anticipation, performance, exposure | Pre-event tension |
| Snow falling, no wind | Calm, suspension, silence | Slow visual rhythm |
| Rain on a window | Melancholy, refuge, observation | Cultural shorthand |
| Fire (fireplace, low) | Tenderness, refuge, intimacy | Primal warmth |
| Fire (large, out of control) | Fear, awe, destruction | Primal threat |
| Single candle | Ritual, vigil, intimacy | Religious and intimate connotation |
| Half-finished drink, cold coffee | Time has passed, neglect, distraction | The thing they forgot to drink |
| Phone face-down on table | Refusal, withdrawal, anger | Active turning-away |
| Phone in hand, screen-lit face | Distance, distraction, modern loneliness | The contemporary signature |
| Open suitcase, half-packed | Departure, decision, transition | In-progress action |
| Empty driveway, no car | Departure, abandonment, return delayed | Absence |
| Wedding ring on bedside table | Marriage ending, removal, decision | Active removal |
| Children's drawing on fridge | Tenderness, parent emotion | Indirect tenderness |
| Empty highchair | Loss of a child, grief | Devastating if used carefully |

### Emotion-neutral elements (use as filler)

These appear in the EmoGen study as low-confidence: tree (in general), generic plant, sky (without further qualification), road (without context), wall, table, chair (without specification). These are neutral by default. They take on emotion from what is around them. Use them when you do not want extra charge, or when you want the subject's face to carry everything.

## Layering principle: compound, do not pile

Three good emotional cues compound. Ten emotional cues become noise.

The rule: choose at most three high-confidence environmental cues per image. They should be:

1. **A space cue** (the room, the landscape, the architecture). One.
2. **A time cue** (light quality, hour, weather). One.
3. **An object cue** (the prop the eye lands on). One.

Adding a fourth dilutes the previous three. A scene with a cemetery, a graveyard, a tombstone, a funeral wreath, a black umbrella, and a crying person is comical. The same scene with a single tombstone, a single figure in the rain, and the second figure already walking away is devastating.

## The "emotional anchor object"

Every emotionally resonant image has one object that the eye returns to. The face is usually not it. The face does the macro work. The anchor object does the micro work.

In a portrait of grief: it might be the wedding ring on the chain around her neck, or the dog-eared book her father gave her sitting closed on the table, or the unworn coat on the back of the chair.

In a portrait of restrained joy: it might be the hand-written note still in her pocket showing through the fabric, or the second cup on the table that no one has touched yet.

In a portrait of anxiety: it might be the phone face-down, screen-light still glowing through the wood grain, or the unlit cigarette held in fingers that have not lifted to the mouth.

Specify the anchor object. The model will compose around it.

## Weather as emotional infrastructure

Weather is the most overt environmental cue. Use it deliberately, not as default.

- **Clear sky, sun**: openness, optimism, brightness, sometimes exposure.
- **Overcast soft grey**: neutral emotional state, journalistic, contemplative.
- **Light rain**: melancholy, refuge, observation, slow rhythm.
- **Heavy rain**: drama, threat, immersion in the moment.
- **After rain (wet pavement, clearing sky)**: aftermath, washed-clean, beginning again.
- **Fog**: uncertainty, transition, in-between, dream.
- **Snow falling**: silence, suspension, slow time, sometimes wonder.
- **Snow on ground (untouched)**: cold isolation, purity, before someone arrives.
- **Wind (visible in hair, fabric, branches)**: motion, unease, the world pressing in.
- **Stillness (no movement at all in the environment)**: pre-event tension, ritual, breath held.

Avoid: "dramatic weather" or "moody atmosphere." Pick a specific one.

## Time-of-year as deep emotional cue

Season carries emotional weight in the training data because every season has its own cultural meaning.

- **Early spring (March-April)**: tentative hope, melt, mud, first warmth after cold.
- **Late spring (May)**: lush growth, openness, optimism, weddings.
- **Mid-summer**: vitality, heat, lush, sometimes oppressive, childhood.
- **Late summer (August)**: end of something, golden tiredness, last warm days.
- **Early autumn (September-October)**: change, color, the most cinematically resonant season for melancholy.
- **Late autumn (November)**: stripping-down, cold approaching, the season of grief in Western convention.
- **Early winter (December)**: holiday warmth or holiday absence, social pressure.
- **Deep winter (January-February)**: endurance, isolation, depression, sometimes peace.

Specify the season specifically. "Late November" is more emotionally legible than "autumn." "Mid-August" is more emotionally legible than "summer."

## Architecture and interior as emotional carrier

Spaces have personalities. Match the space to the emotion.

- **Single window, north-facing, plant on sill**: contemplation, working at home, modest creative life.
- **Large windows, midcentury modern, view of trees**: success but isolation, the modernist alienation.
- **Cramped kitchen with old appliances**: family, generations, sometimes constraint.
- **Hotel room (generic)**: transience, in-between, secret meeting, displacement.
- **Hotel room (luxurious)**: success that does not satisfy, performance of wealth.
- **Childhood-style bedroom in an adult's home**: regression, return, holding on.
- **Empty corporate office at night**: ambition, after-hours, the cost of work.
- **Coffee shop (mid-afternoon, half-empty)**: contemplation, work, observation.
- **Bar (late, half-empty)**: companion-able loneliness, slow conversation.
- **Diner (3 AM)**: insomnia, refuge for the displaced.
- **Greenhouse, conservatory**: growth, care, tenderness, fragility.
- **Garage, workshop**: solitude, making, the masculine domestic.
- **Bathroom (especially the mirror)**: confrontation with self, ritual of preparation, private breakdown.
- **Stairwell**: transition, decision, the moment between floors.
- **Doorway (subject in)**: liminal moment, about to enter or leave, decision.
- **Threshold (subject just crossed)**: aftermath of decision, just-arrived or just-left.

## Sound implied (for video and even for stills)

Even still images have implied sound. Specifying it changes the prompt's emotional register.

- **Implied silence**: empty room with the implied absence of expected sound. The phone that does not ring. The radio off. The other person not speaking.
- **Implied small sound**: clock ticking, kettle hissing, breath, the fridge hum. These tell the model the scene is quiet because they are the only things audible.
- **Implied large sound**: distant traffic, wind, rain on a roof. The world outside continuing while the subject is still.
- **Implied music**: a record player visible, headphones on, a guitar leaning against the wall. The music is not heard but its presence is.

Sound implied is a strong cue because the model has learned what scenes look like when those sounds are happening. "The kettle just whistled" gives the model a specific scene language even though the sound itself is not rendered.

## Material textures as emotional cue

Specific materials carry specific emotional weight. Use these where they fit.

- **Wool, knit, soft thick fabric**: comfort, refuge, autumn-winter emotional palette.
- **Cotton (worn, washed many times)**: domesticity, familiarity, age.
- **Silk, satin (luxurious)**: occasion, formality, sometimes performance.
- **Linen (rumpled)**: warm climate, ease, slightly disheveled.
- **Leather (worn)**: time, history, sometimes hardness softened.
- **Velvet**: opulence, sensuality, theatrical.
- **Concrete, exposed brick**: modernity, urban hardness, industrial.
- **Polished wood (old)**: family home, generations, weight.
- **Painted wood (chipped)**: time, neglect, history.
- **Ceramic (handmade, irregular)**: care, ritual, slowness.
- **Glass (clear, clean)**: transparency, modernity, sometimes coldness.
- **Glass (frosted, foggy, broken)**: obstruction, mystery, accident.

## Quick environment prompt addition

When transforming a prompt, add one clause specifying space-time-anchor:

Before: "a man drinking coffee in his kitchen, sad."

After (environment layer only): "the small kitchen of a 1960s row house, late November, soft north-window light, the radio off, his daughter's drawing curling at the edges on the fridge, a single mug of coffee on the table that has gone cold, the other chair empty, no other sound."

That clause names: a specific space (1960s row house kitchen), a specific time (late November, north light, radio off implying silence), and three anchor objects (the drawing, the cold mug, the empty chair). The face has not been described and the scene is already devastating.
