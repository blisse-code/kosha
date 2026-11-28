# Springs and gestures

## Contents
1. When to use a spring
2. Spring parameters and conversions
3. Interruption and velocity handoff
4. Springs in CSS
5. Direct manipulation
6. Release, momentum and snapping
7. Rubber-banding
8. Sheets, drawers and swipe actions

---

## 1. When to use a spring

Use a spring when:
- the motion follows or ends a gesture (drag, swipe, pinch), so it must start at the finger's velocity;
- the motion may be interrupted and redirected (a sheet reopened while closing, a toggle flipped twice quickly);
- the element should feel physical and the brand allows it.

Use a timed curve when:
- the motion must end at an exact time (synchronised with sound, other elements, or a video);
- the motion is a fade or colour change (springs add nothing there);
- the platform or library makes springs costly or unavailable.

## 2. Spring parameters and conversions

There are two equivalent ways to describe a spring. Designers find the second easier.

**Physical:** mass `m`, stiffness `k`, damping `c`.
- Natural frequency: `ω = sqrt(k / m)`
- Damping ratio: `ζ = c / (2 × sqrt(k × m))`
- `ζ = 1` is critically damped (fastest settle, no overshoot); `ζ < 1` overshoots; `ζ > 1` is sluggish.

**Perceptual:** a duration `d` (roughly how long it takes to feel settled) and a bounce `b` from 0 (no overshoot) to about 0.5 (very bouncy).

Conversion with mass 1 (exactly the form SwiftUI uses for `spring(duration:bounce:)`; Motion's `visualDuration` with `bounce` is a close match, solved slightly differently):

```
stiffness k = (2π / d)²
damping   c = 4π × (1 − b) / d        (for b ≥ 0)
damping ratio ζ = 1 − b
```

Examples:

| Perceived duration | Bounce | Stiffness | Damping | ζ |
|---|---|---|---|---|
| 0.25 s | 0 | 632 | 50.3 | 1.0 |
| 0.35 s | 0 | 322 | 35.9 | 1.0 |
| 0.30 s | 0.2 | 439 | 33.5 | 0.8 |
| 0.50 s | 0.3 | 158 | 17.6 | 0.7 |

Jetpack Compose uses `dampingRatio` and `stiffness` directly: `dampingRatio = 1 − b`, `stiffness = (2π / d)²`.

Guidance:
- UI defaults are critically damped (bounce 0). Add bounce only when the brand calls for it.
- Bounce above about 0.3 is for small elements and playful products only.
- A spring's "duration" is perceptual. The value technically never reaches the target, so libraries stop it at a rest threshold; do not chain logic on the exact end time.

## 3. Interruption and velocity handoff

The test of motion quality is what happens mid-flight.
- **Retarget, never restart.** If the target changes during a motion, continue from the current position and velocity towards the new target. Restarting from the beginning causes a visible jump.
- **Carry velocity.** When a gesture ends, the animation starts at the gesture's velocity. Starting from rest after a fast flick feels like hitting a wall.
- **Reverse cleanly.** Closing a sheet that is still opening reverses from where it is, at the same speed it was moving.
- **No queues.** Rapid input (toggle, toggle, toggle) never queues animations; the latest target wins.
- CSS transitions, WAAPI and GSAP's `overwrite` retarget from the current value but start again from rest. Spring animations in Motion and the native spring APIs carry the current velocity into the new motion (see `web.md` and `native.md`).

## 4. Springs in CSS

CSS has no spring function, but `linear()` can approximate one by listing sample points of the spring's curve.

```css
/* Illustrative points; generate real ones from the spring equation. */
--spring-firm: linear(0, 0.21 6%, 0.58 15%, 0.84 25%, 0.96 36%, 1.01 50%, 1.003 70%, 1);
transition: transform 350ms var(--spring-firm);
```

- Generate the points from the spring equation at build time (sample 30–60 points, drop points that lie on a straight line between neighbours); hand-written points drift from the real curve.
- The duration must be long enough for the spring to settle at that sampling, or the motion snaps at the end.
- A `linear()` spring cannot carry a gesture's velocity or retarget with momentum. Use it for state changes; gesture endings need a real spring.
- Provide a `cubic-bezier` fallback where `linear()` is unsupported, with `@supports (transition-timing-function: linear(0, 1))`.

## 5. Direct manipulation

While a finger or pointer is down, the element follows it exactly.
- **1:1 tracking.** No easing, no lag, no smoothing while dragging. Update on pointer events and render in the next frame.
- **Grab where touched.** Keep the offset between the pointer and the element's origin; do not snap the element's centre to the pointer.
- **Use pointer events** with `setPointerCapture` so the drag continues when the pointer leaves the element. Set `touch-action` to the axis you handle (`touch-action: pan-y` for a horizontal swipe) so the browser does not fight you.
- **Decide the axis early.** Lock to horizontal or vertical after 8–10 px of movement, based on the dominant direction, so a vertical scroll does not trigger a horizontal swipe.
- **Keyboard and assistive tech** need an equivalent: every drag action has a button or menu alternative (WCAG 2.5.7 Dragging Movements).

## 6. Release, momentum and snapping

When the pointer lifts:
1. **Measure velocity** over the last 50–100 ms of movement; a single frame is too noisy.
2. **Project where the motion would end** with deceleration:
   ```
   projected = position + velocity × r / (1 − r)
   ```
   where `velocity` is in px per ms and `r` is the deceleration rate per ms (about 0.998 for normal scrolling, 0.99 for faster stops). This is the idea Apple presented in *Designing Fluid Interfaces* (WWDC 2018).
3. **Choose the target from the projection** rather than the release position. A quick flick towards "close" closes the sheet even if it was released near the top.
4. **Animate with a spring** from the release velocity to the chosen target.

Snap points: choose the nearest snap point to the projected position; add a velocity threshold (about 0.5 px/ms) so a slow drag past the midpoint does not overshoot to the next one.

## 7. Rubber-banding

When dragged past an edge, the element resists instead of stopping dead:

```
offset = (1 − 1 / (overshoot × c / dimension + 1)) × dimension
```

with `c ≈ 0.55` and `dimension` the size of the scroll area along that axis. Resistance grows the further it is pulled, and it springs back on release. Do not rubber-band on platforms where native scrolling does not (most desktop browsers); it feels foreign there.

## 8. Sheets, drawers and swipe actions

- **Sheets** open with a critically damped spring, track the finger while dragged, close on a downward flick or a drag past about a third of their height, and dim the background in proportion to how open they are.
- **Detents** (half, full) are snap points; choose with projection.
- **Swipe-to-reveal actions** follow the finger, reveal the action at a threshold with a small haptic, and commit only on release past the threshold or a fast flick.
- **Swipe-to-dismiss** must be undoable or confirmed for destructive actions, and must have a non-gesture equivalent.
