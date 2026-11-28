# Review and testing

## Contents
1. How to review motion
2. Named failure shapes
3. Symptoms and causes
4. Automated tests
5. The audit script
6. The report

---

## 1. How to review motion

A still screenshot cannot show timing, so review from evidence:
1. **Frames.** Capture each motion at the start, about a third, two-thirds, the end, and 300 ms after it settles. Compare against the spec row.
2. **Normal and reduced.** Capture the same frames with reduced motion on.
3. **Interruption.** Trigger the motion and reverse or redirect it mid-way. Toggle quickly several times.
4. **Touch and pointer.** Try it with a finger on a real touch device and with a mouse; check hover does not stick on touch.
5. **Keyboard and screen reader.** Run the flow with the keyboard only and with a screen reader; check focus and announcements.
6. **Under load.** Record a trace with CPU throttling (`performance.md` section 8).
7. **Against the brief.** Does each motion do its job? Is anything moving that the brief says stays still?

Use a seekable harness where you can: a test page or story that accepts the motion, the state and the reduced-motion flag as parameters, so any frame can be reproduced on demand.

## 2. Named failure shapes

Check each of these by name. They are concrete and reproducible.

| Failure | What you see | Usual cause |
|---|---|---|
| **Flash of final state** | Content appears fully, disappears, then animates in | Hidden state applied by script after first paint |
| **Replayed entrance** | An entrance runs again on re-render, hydration or returning to a view | Animation keyed to mount rather than to a real change |
| **Cross-fade dip** | The area looks lighter or emptier halfway through a cross-fade | Both layers at ~50% opacity over a background; overlap them or fade only the incoming one |
| **Orphaned exit** | An element vanishes instantly while others animate, or lingers after its view left | Component unmounted before its exit; missing exit wrapper or key |
| **Snap at the end** | Motion jumps the last few pixels | Spring stopped before settling, wrong end value, or `linear()` sampled too coarsely |
| **Jump at the start** | Motion begins from a different place than the element was | Retarget restarted from the original value instead of the current one |
| **Layout jump** | Neighbours shift when an element animates | Animating a layout property, or an element changing size when its label changes |
| **Laggy feedback** | Press feels late | Feedback waits on release, a delay, or a long task |
| **Stuck hover** | Hover style remains after a tap on touch | Hover styles not guarded by `(hover: hover)` |
| **Lost focus** | Focus disappears or lands behind an overlay after a transition | Focus moved at the end, or not at all; outgoing content not inert |
| **Stacked queue** | Rapid input causes a series of animations playing one after another | Animations queued instead of retargeted |
| **Motion against input** | Content moves differently from the drag or scroll | Easing during direct manipulation, or scroll-jacking |

## 3. Symptoms and causes

| It feels... | Look for | Fix |
|---|---|---|
| Slow | Durations above the frequency table; delays before feedback; staggers that run long | Shorten by frequency; cap stagger; remove delays on input |
| Robotic | `linear` on spatial motion; everything moving in unison | Decelerate or standard curves; lead and follow order |
| Cheap | Bounce on large surfaces; scale from 0; many motions competing | Remove overshoot on large elements; scale from 0.96; one focus at a time |
| Floaty | Long settle; weak decelerate on small elements; springs with low stiffness | Shorter duration or stiffer spring; sharper curve |
| Janky | Layout or paint animation; script-driven per-frame work; too many layers | Composite-only properties; CSS or WAAPI; measure and remove layers |
| Distracting | Motion on read or task surfaces; ambient loops; auto-playing media | Cut to the ranked moments; pause off screen; stop loops |
| Disorienting | Inconsistent directions; large-area motion; parallax | One spatial model; smaller travel; remove parallax |
| Off-brand | Curves and durations outside the personality bundle | Map every motion to the bundle's tokens |

## 4. Automated tests
- **Stable screenshots:** run end-to-end and visual tests with motion disabled, for example Playwright's `reducedMotion: 'reduce'` context option and `animations: 'disabled'` in screenshot options, so tests are not flaky.
- **Motion itself:** test it on purpose, with time controlled. For CSS and Web Animations, pause each animation from `document.getAnimations()` and set its `currentTime`, then assert the frame. Playwright's clock API and fake timers in unit tests control `Date`, timers and `requestAnimationFrame`, so they suit script-driven motion.
- **Finish before measuring:** call `document.getAnimations().filter(a => a.effect?.getComputedTiming().endTime !== Infinity).forEach(a => a.finish())` before a measurement that must see the end state (finishing an endless animation throws).
- **Reduced motion:** a test that runs the main flows with reduced motion on and asserts no element moves through space (positions change instantly) and nothing is left hidden.
- **Exits:** assert that removed elements leave the DOM after their exit, and that a rapid toggle leaves the component in the latest state.
- **Performance budget:** in CI, a trace of a key interaction under CPU throttling with a threshold on long tasks.

## 5. The audit script

```
node scripts/motion-audit.mjs src/ styles/
node scripts/motion-audit.mjs src/ --json > motion-audit.json
node scripts/motion-audit.mjs --list
```

It finds what static analysis can: animated layout properties, `transition: all`, missing reduced-motion handling, blanket kill switches with `0s`, endless animation without a pause path, possible flashing, duplicate `view-transition-name`, blocking scroll listeners, unguarded hover motion, content hidden until script runs, `ease-in` entrances, `linear` on spatial transitions, permanent `will-change`, and very long UI durations. Each finding has a rule id, severity, file and line, and a fix.

It cannot judge purpose, feel, choreography, interruption or anything that happens at runtime. A clean audit is the start of a review, not the end.

## 6. The report

Split it in two, and never merge them:

**Checked here:** each item with its verdict and the evidence (audit output, frame strip, trace, file and line).

**Still to verify:** each item that needs a person or a device, with the exact step and the condition it must meet. For example: "Open the sheet on a mid-range Android phone with CPU throttling off: it succeeds when no frame in the drag exceeds 16.7 ms in the trace."

An item that was not checked is listed as not checked. If a promised motion cannot be made to work properly, ship the static version and say so.
