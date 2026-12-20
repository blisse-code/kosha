---
name: project-storytelling
description: Shape the stories a project runs on, from the real evidence of the work. Use for a kickoff or vision story for the team, a design review or readout that needs a decision, a pitch for budget, scope or headcount to executives or a client, a status update that carries bad news, a change or rollout narrative, handling resistance in the room, critique norms, recognition, and the closing story of a project. Use whenever someone asks "how do I tell this to the client", "how do I get the sponsor to agree", "how do I break this delay", or says an update "sounds flat", "rambles" or "doesn't land". Built on Ganz, Simmons, Denning, Duarte, Minto, Kindra Hall and the Heath brothers. Never invents events, quotes or results.
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Project storytelling

A project moves when the people around it can repeat why it matters and what happens next. A status table tells a sponsor what was done; a story makes them remember the one decision you need, and repeat it to the person who controls the budget. This skill turns the evidence of a real project into short, specific, true stories built for one listener and one outcome.

## Principles

1. **Challenge, choice, outcome** (Marshall Ganz). Every project story has a moment of challenge, a choice someone made, and what followed. Without the choice there is no story, only a log.
2. **Listener first.** Decide what the listener should think, feel and do afterwards before drafting. A sponsor wants risk and return; a client wants confidence and a date; a team wants meaning and a path.
3. **Answer first for executives, tension first for teams.** Executives want the conclusion, then the support (Minto). Teams need the gap between "what is" and "what could be" (Duarte) to feel the stakes.
4. **One concrete detail beats three abstractions** (Heath, *Made to Stick*). "The call-centre lead printed the error log and taped it to the monitor" beats "stakeholders were concerned about quality".
5. **Show values in action, never announce them.** "We value transparency" is a claim. Sharing the failed usability test with the sponsor before they asked is a story.
6. **True or it doesn't get told.** Use only what happened on the project. Composite or anonymised details are fine when labelled; invented results are not. Sponsors ask follow-ups, and invented detail fails on the second one.
7. **Spoken, not written.** Short sentences, one idea each, room to pause. Most project stories are said in a meeting before they are read.

## Workflow

### Step 1: Define the moment
Ask (or infer) in one message, with example answers:
- The moment: kickoff, design review, readout, sponsor pitch, status update, rollout, retro, other
- The listener(s) and what they care about
- The decision or action wanted: what should they think, feel, do
- Time available: 60 seconds, 2 minutes, 5, 20+
- Raw material: research findings, metrics, decisions log, tickets, notes, prototypes

### Step 2: Find the story in the evidence
Look for the moment where the project turned: the finding that changed the brief, the disagreement that was settled, the test that failed, the user whose day the work changes. Prompts that surface it:
- What did we learn that we did not expect?
- Where did two people want different things, and what did we choose?
- Which single user moment shows the problem better than a chart?
- What did we stop doing, and why?

Pick the story type from `references/story-frameworks.md`: vision, values in action, teaching, "I know what you're thinking" (Simmons), or Denning's patterns (sparking action, sharing knowledge, leading into the future).

### Step 3: Structure
Choose the frame that fits the moment:

| Moment | Frame |
|---|---|
| Design review or readout that needs a decision | Answer first: the decision needed, the evidence (2-3 facts and one user moment), the options, the recommendation |
| Pitch for budget, scope or headcount | SCQA (Situation, Complication, Question, Answer), then options, risk and the ask |
| Kickoff or vision for the team | Story of Self, Us, Now (Ganz), ending in a concrete ask for Monday |
| Change or rollout | What is / what could be alternation (Duarte), with the resistance voiced early |
| Bad news (delay, failed test, cut scope) | Fact first, impact, cause without blame, what we're doing, what I need, when you'll hear next |
| Project close or case for the next phase | Normal, explosion, new normal (Kindra Hall), with the numbers the project moved |

Details and examples for each frame are in `references/story-frameworks.md` and `references/project-narratives.md`.

### Step 4: Draft for the ear
- Open with a moment, not a summary: "Three weeks into testing, the first participant gave up at the document upload."
- Keep the situation short; spend the time on the choices and why.
- Include one human detail and one number.
- Name who disagreed and what they wanted. Tension is what makes a room lean in.
- Credit by name: "I" or "we" for decisions, the person's name for their work.
- Land on a one-line takeaway the listener can repeat.
- Write to the clock: about 130 to 150 spoken words per minute.

### Step 5: Pressure-test
Run the checks in `references/delivery.md`:
- **Repeatability**: could the listener repeat the point in one sentence to someone who was not in the room?
- **Follow-up**: the 3 hardest questions the listener will ask, with answer bullets.
- **Specificity**: remove every abstract noun that has no example behind it.
- **Time**: word count against the minutes available.
- **Evidence**: every number and quote traces to a source the user can show.

**Final scrub (every deliverable, including notes and decks).** Em dashes and en dashes used as dashes slip through most often because they feel natural mid-draft. Search every output file for them and replace each with a comma, colon, full stop or parentheses: `grep -c "—\|–" <file>` must return 0. Hyphens in compound words are fine. In a spoken script a dash becomes a stumble out loud, so use a full stop and a pause.

### Step 6: Deliver
Give the user: the story as a spoken script, a bullet version (what they hold in their head), timing, the follow-up questions with answers, and one line on what decision or action this story should produce. For a deck, hand off to a slides skill such as `presentation-design` with the story as the outline.

## Style rules
<!-- slop-guard: off -->
- No em dashes; none of these words: seamless, passionate, visionary, synergy, game changer, journey as a metaphor, delighted, leverage meaning "use", elevate, unlock, empower, world-class.
<!-- slop-guard: on -->
- No cliché openers ("In today's fast-paced world").
- No invented quotes or dialogue from real people; paraphrase what the user reports and mark it as paraphrase.
- Humour is fine in small doses when it shows judgement; never undercut the work ("it's just a small change").

## Adjacent skills
- `presentation-design`: when the story becomes a deck.
- `bespoke`: when the story is written in a specific person's voice.
- `slop-guard`: check the finished script or deck before it goes out.

## Reference files
| File | Read when |
|---|---|
| `references/story-frameworks.md` | Steps 2 and 3: frameworks, story types, picking a frame |
| `references/project-narratives.md` | Readouts, pitches, kickoffs, change, bad news, resistance, critique, recognition, close |
| `references/delivery.md` | Step 5: tests, spoken-script rules, rehearsal, Q&A in the room |

## Origin
Adapted by its author from the on-the-job half of an earlier leadership storytelling skill (MIT), with the project moments added.
