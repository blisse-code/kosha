# Timing and easing

## Contents
1. What sets duration
2. Frequency and consequence
3. Distance and size
4. Entrances and exits
5. Choosing a curve
6. Curves people get wrong
7. Delays

---

## 1. What sets duration

Four things, in this order:
1. **How often the motion is seen.** Frequent means fast.
2. **What the motion explains.** Feedback is short; a change of place or context needs enough time for the eye to follow.
3. **How far and how big.** Longer travel and larger surfaces need a little more time.
4. **The personality bundle.** It shifts the whole range, never the order above.

Human timing limits that motion has to respect:
- About **100 ms**: feels instant. Feedback for direct input belongs under this.
- About **1 second**: the limit for keeping a train of thought without a progress cue.
- About **10 seconds**: the limit of attention for a wait; beyond it, show an estimate and let people do something else.

(These come from Robert Miller's 1968 work, popularised by Jakob Nielsen in 1993.)

## 2. Frequency and consequence

| Seen | Examples | Duration | Character |
|---|---|---|---|
| Hundreds of times a day | Press, hover, toggle, typing feedback | 50–150 ms | Opacity, colour, tiny scale; no travel |
| Many times a session | Menus, tabs, toasts, row actions | 150–250 ms | Short travel, no overshoot |
| A few times a session | Modals, sheets, route changes | 250–400 ms | Clear direction and continuity |
| Once or rarely | Onboarding, success of a major task, launch | 400–900 ms | May carry brand character |

If a motion moves from one row to a more frequent one (a modal that becomes a daily tool), shorten it.

## 3. Distance and size

Duration grows with distance, but much more slowly than distance. A useful rule: scale by the square root of the distance ratio, with a cap.

```
duration = base × sqrt(distance / reference_distance), clamped to [0.75 × base, 1.6 × base]
```

With `base = 250 ms` and a reference of 200 px: 100 px gives 177 ms, clamped up to 188 ms; 400 px gives about 350 ms; 800 px would give 500 ms and is capped at 400 ms.

- Larger surfaces read as heavier; give them the upper half of their range and no overshoot.
- On large screens (desktop, TV), keep durations similar to mobile; the eye travels the same angle. Do not double durations because the pixels doubled.
- On watches and small screens, distances are short; use the lower half of each range.

## 4. Entrances and exits

- **Exits are faster than entrances**, roughly 60–75% of the entrance. The person has already decided; get out of the way.
- **Exits are quieter**: less travel, often opacity with a short move.
- **Every entrance has a planned exit.** A modal that animates in and vanishes on close looks broken.
- **A replaced element exits before or while its replacement enters**, never after. Overlap them by most of the exit so the area is never empty.

## 5. Choosing a curve

| The element... | Curve | Why |
|---|---|---|
| Enters the screen or appears | Decelerate (ease-out family) | Arrives fast, settles gently, so it is readable sooner |
| Leaves the screen or disappears | Accelerate (ease-in family) | Starts gently, leaves quickly, does not linger |
| Moves from one place on screen to another | Standard (asymmetric ease-in-out) | Starts and stops like a physical object |
| Responds to a gesture, or may be interrupted | Spring | Keeps velocity when retargeted |
| Shows progress, is scrubbed, or loops | Linear | Time maps directly to position |
| Changes colour or opacity only | Short ease-out or linear | Curves matter little for non-spatial change |

Asymmetric curves (fast start or fast finish weighted differently) feel more natural than symmetric ones for UI, because real objects do not accelerate and decelerate equally.

## 6. Curves people get wrong

- **CSS `ease` is not "Apple's curve".** It is the CSS default, `cubic-bezier(0.25, 0.1, 0.25, 1)`. Apple's platform motion leans on springs.
- **`ease-in` on an entrance** makes things feel sluggish: the slow part happens when the person is waiting to see it.
- **`linear` on spatial UI motion** looks mechanical. It is right only for progress, scrubbing and loops.
- **`ease-in-out` (symmetric) for everything** is safe but flat. Use the asymmetric standard curve for moves and decelerate for entrances.
- **Back or elastic easing on large surfaces** reads as wobble. Keep overshoot for small, light elements, and only in lively or expressive products.
- **Material 2 curves labelled as current.** `cubic-bezier(0.4, 0, 0.2, 1)` is Material 2's standard curve. Material 3 uses `cubic-bezier(0.2, 0, 0, 1)` for standard and the emphasized pair for enter and exit.

## 7. Delays

- A delay is part of the duration as far as the person is concerned. 100 ms of delay plus 200 ms of motion feels like 300 ms.
- Hover intent: delay opening a hover-triggered menu by 100–150 ms so passing pointers do not trigger it; close without delay or with a short grace period (100–300 ms) so diagonal movement towards a submenu does not close it.
- Tooltips: 300–500 ms before the first one shows; once one is open, neighbours open instantly.
- Never delay feedback to direct input.
