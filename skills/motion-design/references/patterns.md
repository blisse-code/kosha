# Patterns

Each pattern: what it is for, the motion, the numbers, the reduced-motion version, and what goes wrong. Tokens refer to `brief-and-system.md`.

## Contents
1. Press and toggle feedback
2. Hover
3. Focus
4. Disclosure (accordion, expand)
5. Overlays (tooltip, popover, menu, modal, sheet, toast)
6. Navigation and route changes
7. Lists (insert, remove, reorder, filter)
8. Loading and waiting
9. Errors and validation
10. Success and completion
11. Scroll-linked motion
12. Text motion
13. Charts and data
14. Brand and hero moments
15. Ambient and looping motion

---

## 1. Press and toggle feedback
- **For:** confirming that input was received.
- **Motion:** on press, scale to 0.97–0.98 or darken the fill one step within `duration.instant`; release returns over `duration.fast`. Toggles move their knob with `spring.firm` and change colour together.
- **Reduced motion:** keep the colour change; drop the scale.
- **Wrong:** feedback only on release (feels laggy); scale below 0.95 (feels squashed); a ripple that is still spreading after the next screen has loaded.

## 2. Hover
- **For:** showing an element is interactive, on devices with a fine pointer.
- **Motion:** colour or background shift; a lift of 1–2 px; an arrow or icon nudging 2–4 px. Hover in over `duration.fast`, out a little slower.
- **Keep the target still.** Move a child (icon, underline, shadow), not the element's hit area, so the pointer never slides off the thing it is over.
- **Guard it:** wrap hover motion in `@media (hover: hover) and (pointer: fine)`. On touch screens, hover styles stick after a tap.
- **Reduced motion:** colour change only.
- **Wrong:** hover that scales a card by 5% and pushes its neighbours; hover motion that hides the label being read.

## 3. Focus
- **For:** showing where keyboard focus is.
- **Motion:** the focus ring may fade in over 80–120 ms, but it must be fully visible within that time and never animate out of visibility. Moving a single focus indicator between elements is fine if it arrives within 150 ms.
- **Never** delay or animate away a focus indicator to make a design look cleaner (WCAG 2.4.7, 2.4.11).

## 4. Disclosure (accordion, expand, "show more")
- **Motion:** content area grows from its current height to its natural height; content fades in during the last two-thirds. Collapse is faster than expand.
- **How (web):** `interpolate-size: allow-keywords` with a height transition to `auto` where supported; the `grid-template-rows: 0fr → 1fr` technique otherwise; or a FLIP-based layout animation. All of these run layout every frame, so keep the content light and the duration short (`duration.base`).
- **Reduced motion:** content appears with a short fade; no height animation.
- **Wrong:** animating `max-height` to a large number (timing becomes wrong for real content heights); animating the height of something containing a long table.

## 5. Overlays

| Overlay | In | Out | Notes |
|---|---|---|---|
| Tooltip | Fade + 2–4 px towards its anchor, `duration.fast`, after a 300–500 ms hover delay | Fade, ~100 ms | Instant for neighbours once one is open |
| Popover, menu | Fade + scale from 0.96 at the anchor's edge, `duration.base` | Fade, `duration.fast` | Transform origin at the anchor |
| Modal | Fade backdrop; dialog fades + scales from 0.96 or rises 8–16 px, `duration.slow` with `easing.enter` | Faster, `easing.exit` | Focus moves into the dialog at the start, not the end |
| Bottom sheet | Slides from the bottom edge with `spring.firm`; follows the finger | Slides back down | See `springs-and-gestures.md` section 8 |
| Side drawer | Slides from its edge, `duration.slow` | Back to its edge | Mirror in right-to-left |
| Toast | Slides 8–16 px from its edge + fade, `duration.base` | Fade, `duration.fast` | Pauses its timer on hover and focus; announced with `aria-live` |

- **Reduced motion:** all overlays fade only.
- **Wrong:** a modal that scales from 0; a backdrop that fades in after the dialog; a toast that disappears while it is being read; an overlay that animates in but vanishes on close.

## 6. Navigation and route changes
- **For:** showing where the person went relative to where they were.
- **Motion:** follow the spatial model (`choreography.md` section 5). Forward: new view enters from the end side or grows from the source element. Back: exact reverse. Siblings: horizontal slide. Unrelated sections: a quick cross-fade (`duration.base`), no travel.
- **Shared elements:** morph the one element that connects the two views (thumbnail to hero image, list title to page title).
- **Timing:** exit 150–200 ms, enter 250–350 ms, overlapping. The new view must be interactive as soon as it is visible.
- **Never wait on data forever:** if the next view's data is not ready within about 300 ms, transition to a skeleton of it rather than holding the old view.
- **Focus and announcements:** after the transition, move focus to the new view's main heading (or the element the person came for) and announce the new page title. See `accessibility.md`.
- **Reduced motion:** cross-fade, or an instant change.

## 7. Lists
- **Insert:** the new item fades in and the space opens (`duration.base`); items below slide down with a layout animation.
- **Remove:** the item fades or slides out (`duration.fast`), then the gap closes (`spring.firm` or `duration.base`). Offer undo for destructive removals.
- **Reorder (drag):** the dragged item follows the pointer 1:1 and lifts (shadow, slight scale); others make room with a spring; on drop it settles into the slot.
- **Filter and sort:** items that stay move to their new places (FLIP); items that leave fade; items that arrive fade in. Keep each item's identity by a stable key, never the array index.
- **Reduced motion:** items appear and disappear with short fades; positions change instantly.
- **Wrong:** animating every row of a 500-row table; keys based on index (items morph into each other); layout animation running while the person scrolls.

## 8. Loading and waiting

Match the indicator to the expected wait:

| Expected wait | Show |
|---|---|
| Under ~100 ms | Nothing |
| 100 ms – 1 s | Nothing for the first 300 ms, then a subtle indicator; or a skeleton if layout is known |
| 1 – 10 s | Skeleton for content; determinate progress for tasks if the length is known |
| Over 10 s | Progress with an estimate, a way to cancel, and a way to keep working or be notified |

- **Delay, then hold.** Show a spinner only after ~300 ms, and once shown, keep it at least ~500 ms, so it never flashes for an instant.
- **Skeletons** match the real layout, so content replaces them without a jump. A slow shimmer (1.2–2 s per sweep) is fine; under reduced motion use a static or gently pulsing skeleton.
- **Optimistic updates:** show the result immediately; if the server rejects it, roll back with a visible, explained change, never silently.
- **Progress is honest.** No fake progress bars that crawl to 90% and stop.
- **Button loading:** keep the button's width fixed while its label becomes a spinner, so the layout does not shift.

## 9. Errors and validation
- **Field error:** the message appears below the field with a short fade (`duration.fast`), the border changes colour. A small horizontal shake (2–3 cycles, 4–6 px, under 300 ms) is acceptable on a submit that failed, never on every keystroke.
- **Announce it:** connect the message to the field (`aria-describedby`) and announce it (`aria-live="polite"`, or move focus to the first error on submit).
- **Reduced motion:** no shake; colour and message only.
- **Wrong:** shaking with no text; an error that animates in then out before it can be read.

## 10. Success and completion
- Routine success (saved, sent): a quiet confirmation, checkmark draw or fade, under 400 ms; or nothing beyond the visible result.
- Rare, meaningful success (first project published, payment complete): one authored moment, `duration.moment`, then out of the way. Celebrations never block the next action.
- Announce success for screen readers when it is not otherwise obvious.

## 11. Scroll-linked motion
- **Reveal on scroll:** elements fade and rise 8–16 px once, as they enter. Content must be visible by default: hide it only after script or a supported CSS timeline confirms it will animate.
- **Scroll-driven (CSS `animation-timeline: view()` / `scroll()`):** preferred over scroll event listeners; runs off the main thread where supported. Progress bars, sticky headers that compact, image reveals.
- **Parallax:** a vestibular trigger. Keep the speed difference small (background moving at 0.9–0.95 of the scroll speed), never on text, and remove it entirely under reduced motion.
- **Never hijack scrolling.** No scroll-jacking, no forced snap on long pages, no smooth-scroll libraries on task surfaces. Pinned sections: at most one or two per page.
- **Reduced motion:** reveals become fades or nothing; parallax and scroll-scrubbed transforms are removed.

## 12. Text motion
- Body text does not animate. Headings may, once.
- **Split text** (by line, word or character) only for short headings, under about eight words, and only on persuade or immersive surfaces. Keep the full text readable by assistive tech (`aria-label` on the container with the split pieces `aria-hidden`, or a visually hidden copy).
- **Number changes:** use tabular figures (`font-variant-numeric: tabular-nums`) so digits do not jitter; animate counters over 400–800 ms, round each frame, and format with the locale.
- **Typing effects** waste the reader's time; use them only when the typing itself is the content.

## 13. Charts and data
Motion in charts carries meaning, so it must be honest.
- **Object constancy:** the same data point keeps the same mark through a change (join by a stable key), so people can follow it.
- **Order of change:** remove exiting marks, then move updating marks (and axes together), then add entering marks. One kind of change at a time.
- **Axes:** when scales change, animate the axis with the marks; never move marks against a stale axis.
- **Interpolate values, not pixels:** tween the data value and redraw, so intermediate frames are true states. For lines, keep point counts equal between states or the path morphs nonsensically.
- **Timing:** 300–600 ms per update; under 300 ms people cannot track it, over a second it feels slow.
- **Never animate in a way that suggests trends that are not there** (a bar growing from zero on every filter change implies a change that did not happen).
- **Reduced motion:** update instantly or with a short cross-fade. Every chart is fully readable without animation.

## 14. Brand and hero moments
- One or two per product, ranked in the brief. Each has a single idea, a start, a peak and a held end frame.
- Design key frames as still images first; motion only connects good stills.
- Under 1–1.5 s on the web; anything longer is skippable.
- Lottie or Rive for illustrated motion (`web.md`); code for anything that responds to state.
- Reduced motion: show the end frame.

## 15. Ambient and looping motion
- Rare on task and read surfaces; allowed on persuade and immersive ones.
- Slow (cycles of 4 s or more), small (a few percent of the element), and paused when off screen (IntersectionObserver) or when the tab is hidden.
- Anything that moves by itself for more than 5 seconds next to other content needs a visible pause control (WCAG 2.2.2).
- Reduced motion: still.
