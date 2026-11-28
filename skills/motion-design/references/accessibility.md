# Accessibility

## Contents
1. Who motion affects
2. The WCAG criteria that apply
3. Reduced motion: replace, do not remove
4. Implementing it
5. Vestibular triggers
6. Focus and announcements during motion
7. Cognitive load
8. Checklist

---

## 1. Who motion affects
- **Vestibular disorders** (inner-ear and balance conditions, migraine, after concussion): large or unexpected movement, zoom, parallax and spinning can cause dizziness, nausea and headaches that last hours.
- **Photosensitive epilepsy:** flashing can trigger seizures.
- **Attention and cognitive differences** (ADHD, autism, brain injury): motion that runs by itself competes with the task and can make content unusable.
- **Low vision and screen magnifier users:** motion outside the magnified area is missed; motion inside it is magnified too.
- **Screen reader users:** animations that move focus, hide content or delay updates can break navigation.
- **Everyone** in a moving vehicle, on a slow device, or in a hurry.

## 2. The WCAG criteria that apply

| Criterion | Level | What it requires for motion |
|---|---|---|
| 2.3.1 Three Flashes or Below Threshold | A | Nothing flashes more than three times in any one second (unless below the general and red flash thresholds) |
| 2.2.2 Pause, Stop, Hide | A | Moving, blinking or scrolling content that starts automatically, lasts more than five seconds and is shown alongside other content can be paused, stopped or hidden |
| 2.3.3 Animation from Interactions | AAA | Motion animation triggered by interaction can be disabled, unless it is essential |
| 2.4.7 Focus Visible | AA | The keyboard focus indicator is visible |
| 2.4.11 Focus Not Obscured (Minimum) | AA | The focused element is not entirely hidden, including by something animating over it |
| 2.5.7 Dragging Movements | AA | Anything done by dragging can also be done with a single pointer without dragging |
| 4.1.3 Status Messages | AA | Status changes shown by motion (saved, added, failed) are announced without moving focus |
| 2.2.1 Timing Adjustable | A | Content that disappears on a timer (toasts) can be paused, extended or turned off, unless the time limit is essential |
| 1.4.12 / 1.4.10 | AA | Text spacing and reflow still work; motion must not depend on fixed text sizes |

Treat 2.3.3 as a target even when the project's goal is AA: supporting reduced motion is cheap and the harm of ignoring it is physical.

## 3. Reduced motion: replace, do not remove

Under `prefers-reduced-motion: reduce`, sort each motion into one of three groups:

| Group | Examples | What happens |
|---|---|---|
| **Remove** | Parallax, zoom, large travel, spinning, scroll-scrubbed transforms, auto-playing loops, background video, page-wide transitions that move | Gone, or shown as the end state |
| **Replace** | Slides, rises, scale-ins, shared-element morphs, list reorders | A short opacity cross-fade (≤ 200 ms) or an instant change |
| **Keep** | Colour and opacity feedback, focus indicators, progress indicators, small state changes (a toggle's colour), loading spinners | Unchanged or shortened |

Reduced motion is not "no feedback". Removing every transition can make state changes harder to notice; keep the non-spatial cues.

## 4. Implementing it

**CSS: design the reduced version in the system.**

```css
@media (prefers-reduced-motion: reduce) {
  :root { --distance-reveal: 0px; }
  .parallax { transform: none !important; }
}
```

**Opt-in for heavy motion.** For large or decorative motion, write it only for people who have not asked for less:

```css
@media (prefers-reduced-motion: no-preference) {
  .hero-scene { animation: drift 12s linear infinite; }
}
```

**A global safety net, with care.** Some teams add a blanket rule that shortens every animation. If you do:
- use `0.01ms`, not `0s`: a `0s` transition never fires `transitionend`, so code waiting on it hangs (a `0s` animation does still fire `animationend`);
- add `animation-iteration-count: 1 !important`, or an endless animation at 0.01 ms floods `animationiteration` events;
- add it as a safety net under the designed reduced versions, not instead of them;
- exempt the things in the "keep" group (spinners and progress would otherwise freeze mid-state).

**Script.** Read the preference with `matchMedia('(prefers-reduced-motion: reduce)')` and listen for `change`; people switch it while the page is open. Pass it to libraries (Motion's `MotionConfig reducedMotion="user"`, GSAP's `matchMedia()`), and skip View Transitions or keep only their cross-fade.

**In-app control.** For products with significant motion, add a setting ("Reduce motion: system / on / off"), stored per user.

## 5. Vestibular triggers

Highest risk first:
1. Parallax and multi-speed scrolling.
2. Zooming into or out of the page, or large scale changes.
3. Motion that covers a large part of the screen (full-page slides, background movement).
4. Spinning and rotation, especially continuous.
5. Scroll-jacking (the page moves differently from the person's input).
6. Motion in a direction different from the person's gesture.
7. Auto-playing video and animated backgrounds.

Small, short, input-following motion is rarely a problem; large, long, independent motion often is.

## 6. Focus and announcements during motion
- **Move focus at the start** of a transition into a dialog, sheet or new view, not after the animation, so keyboard and screen reader users are not left behind.
- **Return focus** to the trigger when an overlay closes.
- **Make outgoing content `inert`** during a transition so focus cannot land on something that is leaving.
- **Announce what changed** when the change is not otherwise conveyed: a polite live region for toasts, saves, list changes and errors; the new page title after a route change in a single-page app.
- **Never animate focus away**, and never let an animating element cover the focused element.
- **Split or animated text** keeps a single accessible name; the animated fragments are hidden from assistive tech.

## 7. Cognitive load
- Motion that starts by itself pulls attention. Keep it out of task and read surfaces.
- Do not animate content while it is being read or typed into.
- Give time-limited messages (toasts) enough time to read: at least 4–6 seconds plus about 1 second per 10 words, paused on hover and focus, and dismissible. Critical messages do not auto-dismiss.

## 8. Checklist
- [ ] Every motion has a reduced-motion version (removed, replaced or kept, by design).
- [ ] Nothing flashes more than three times per second.
- [ ] Anything that moves by itself for more than 5 seconds can be paused.
- [ ] Every drag has a non-drag alternative.
- [ ] Focus moves at the start of transitions, returns on close, and is never hidden by motion.
- [ ] State changes that are not visible otherwise are announced.
- [ ] Content is visible without animation, without script and when printed.
- [ ] The reduced-motion preference is read live, not only on load.
