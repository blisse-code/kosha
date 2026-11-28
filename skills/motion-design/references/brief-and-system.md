# Brief and system

## Contents
1. The motion brief
2. Personality bundles
3. Motion tokens
4. Tokens in code
5. Governance
6. The handoff spec

---

## 1. The motion brief

Write it before any code. It fits on one screen.

**Thesis.** One sentence, with numbers, that only fits this product.
- Weak: "Smooth, delightful animations that feel modern."
- Strong: "Every state change in the editor lands within 150 ms and never moves the text being edited; only the publish moment gets a 600 ms flourish."
- Test: if you could write the sentence knowing only the product category, it is not a thesis yet.

**Mode of each surface.** Task, read, persuade or immersive (see SKILL.md). One product usually has several: a quiet task app with one persuasive onboarding screen.

**Personality.** Pick one bundle from section 2. A product has one personality; a single surface may borrow a second for its focal moment.

**Moments.** Rank the two to five places where motion carries meaning (for example: "1. item moves from inbox to done; 2. sheet follows the finger; 3. publish confirmation"). Spend craft there. Everything else uses the quiet defaults.

**Not animated.** List what stays still: body text being read, form fields while typing, data tables while scanning, anything a person is about to click.

**Budget.** The frame rates to hold, the slowest device to support, and a cap on concurrent animations (three is a good default on task surfaces).

## 2. Personality bundles

Each bundle fixes a range. Durations are for a mid-sized move on a phone-to-laptop screen; scale with section 3 of `timing-and-easing.md`.

| Bundle | Feels | Standard duration | Curves | Overshoot | Springs |
|---|---|---|---|---|---|
| **Precise** | Instrument, tool, finance, data | 120–220 ms | Sharp decelerate; no bounce | 0 | Critically damped only (bounce 0) |
| **Calm** | Health, reading, enterprise, public service | 200–320 ms | Gentle decelerate, the standard curve | 0 | Bounce 0 to 0.1 |
| **Lively** | Consumer, social, creative tools | 180–300 ms | Decelerate with a little character | Up to 4% on small elements | Bounce 0.15 to 0.3 on small elements |
| **Expressive** | Games, campaigns, brand pieces | 250–600 ms, longer for authored moments | Custom signature curve | Up to 10% where earned | Bounce up to 0.4 |

Rules that hold in every bundle:
- Overshoot belongs to small, light elements (badges, toggles, icons). Large surfaces (modals, sheets, pages) never overshoot; it reads as wobble.
- The more an element is used, the calmer it moves, whatever the bundle.
- One signature curve carries most of the brand. Using five "signature" curves means having none.

## 3. Motion tokens

Keep the set small. Most products need five durations, four curves and two or three springs.

**Durations**

| Token | Value | Use |
|---|---|---|
| `duration.instant` | 80 ms | Press, toggle, focus feedback |
| `duration.fast` | 150 ms | Hover, small popovers, exits of small elements |
| `duration.base` | 250 ms | Menus, toasts, most state changes |
| `duration.slow` | 350 ms | Modals, sheets, elements crossing the screen |
| `duration.moment` | 600 ms | One authored focal moment per flow |

**Curves**

| Token | Value | Use |
|---|---|---|
| `easing.standard` | `cubic-bezier(0.2, 0, 0, 1)` | Elements that start and end on screen |
| `easing.enter` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Arriving: fast start, long settle |
| `easing.exit` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Leaving: slow start, fast finish |
| `easing.linear` | `linear` | Progress, scrubbing, loops, colour cycling |

The first three match Material Design 3's standard and emphasized curves, a well-tested set; `linear` is the CSS keyword. Replace them with the brand's own when it has some.

**Springs** (duration-and-bounce form; convert with `springs-and-gestures.md` section 2)

| Token | Perceived duration | Bounce | Use |
|---|---|---|---|
| `spring.firm` | 250 ms | 0 | Sheets, drawers, drag release, anything interruptible (no overshoot, unlike SwiftUI's `.snappy`, which has a little) |
| `spring.gentle` | 400 ms | 0 | Large layout moves |
| `spring.lively` | 300 ms | 0.2 | Small playful elements, only in lively or expressive products |

**Stagger and distance**

| Token | Value |
|---|---|
| `stagger.list` | 30–50 ms between items |
| `stagger.cap` | Whole group finished within 400 ms of the first item starting |
| `distance.nudge` | 4–8 px (hover lift, error shake amplitude) |
| `distance.reveal` | 8–16 px (scroll reveal, toast entry) |

## 4. Tokens in code

**CSS custom properties**, defined once:

```css
:root {
  --duration-instant: 80ms;
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 350ms;
  --easing-standard: cubic-bezier(0.2, 0, 0, 1);
  --easing-enter: cubic-bezier(0.05, 0.7, 0.1, 1);
  --easing-exit: cubic-bezier(0.3, 0, 0.8, 0.15);
  --distance-reveal: 12px;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --distance-reveal: 0px;
  }
}
```

Reduced motion is handled in the system (distances go to zero, spatial patterns swap to fades), so components do not each reinvent it. See `accessibility.md`.

**Design token files.** The W3C Design Tokens Community Group format has `duration` and `cubicBezier` types and a composite `transition` type. Keep motion tokens there next to colour and type, so the same source feeds CSS, iOS and Android.

```json
{
  "duration": {
    "base": { "$type": "duration", "$value": { "value": 250, "unit": "ms" } }
  },
  "easing": {
    "enter": { "$type": "cubicBezier", "$value": [0.05, 0.7, 0.1, 1] }
  }
}
```

Springs have no standard token type yet; store them as a group with `duration` and `bounce` fields and document the conversion.

## 5. Governance

- **Inventory.** Keep a list of every motion in the product with its tokens. Search the code for raw durations (`ms`, `s`) and curves outside the token file; each one is either tokenised or justified.
- **New motion needs a job.** Adding a motion means naming its job (from the non-negotiables) and its tokens in the pull request.
- **Retire motion.** When a motion stops earning its time (people skip it, it slows a task), remove it.
- **Record decisions** in the project's design notes: the thesis, the bundle, the token table, the list of moments, and what is deliberately not animated.

## 6. The handoff spec

One row per motion. Engineers should be able to build it without a video, and reviewers check against it.

| Field | Example |
|---|---|
| Trigger | Tap on "Archive" |
| Element | The list row |
| Property: from → to | `transform: translateX(0)` → `translateX(-100%)`, then height collapse via layout animation |
| Duration token | `duration.base`, then `duration.fast` |
| Easing or spring token | `easing.exit`, then `spring.firm` |
| Delay or stagger | Collapse starts at 60% of the slide |
| Interrupt behaviour | Undo during the slide reverses from the current position |
| Reduced-motion version | Row fades out over `duration.fast`; rows below move without animation |
| Announcement or focus | `aria-live` polite: "Archived. Undo available."; focus moves to the next row |

Add a short clip or frame strip when a motion has a feel that numbers do not capture, but the table is the source of truth.
