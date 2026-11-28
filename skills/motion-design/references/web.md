# Building motion on the web

Browser support moves fast. Gate newer features with `@supports` or feature detection and check current support (for example on caniuse.com or MDN) when you build; this file names features, not dates.

## Contents
1. Choosing the tool
2. CSS transitions and keyframes
3. Entry and exit with CSS
4. The Web Animations API
5. View Transitions
6. Scroll-driven animations
7. Layout animation (FLIP)
8. Libraries
9. React and other frameworks
10. Server rendering and hydration
11. Lottie, Rive and video

---

## 1. Choosing the tool

| Need | Use |
|---|---|
| State changes on one element (hover, press, open) | CSS transitions |
| Repeating or multi-step motion with no state | CSS keyframes |
| Entry and exit of elements that toggle `display` or live in the top layer | CSS `@starting-style` + `transition-behavior: allow-discrete` |
| Control from script: pause, reverse, seek, await, retarget | Web Animations API |
| Moving between views or states with shared elements | View Transitions API |
| Motion tied to scroll position | CSS scroll-driven animations |
| Size and position changes (reorder, expand, filter) | FLIP, or a library's layout animation |
| Gesture-driven motion with springs and velocity | A spring library (Motion, or GSAP with its tools) |
| Long, authored timelines; complex sequencing | GSAP timelines, or WAAPI with a small sequencer |
| Illustrated or character animation | Lottie or Rive |

Start with the platform (CSS, WAAPI, View Transitions). Add a library when the platform cannot do it cleanly, and use the one the project already has.

## 2. CSS transitions and keyframes
- Name properties explicitly: `transition: transform var(--duration-base) var(--easing-standard), opacity var(--duration-fast) linear;` Never `transition: all`; it animates things you did not intend and costs performance.
- Keyframes that hold a final state use `animation-fill-mode: both` (or `forwards`), and the element's resting styles should equal that final state, so nothing jumps if the animation is skipped.
- Prefer the individual transform properties (`translate`, `scale`, `rotate`) when different interactions animate different parts; they compose instead of overwriting each other.

## 3. Entry and exit with CSS

Elements that switch `display`, and top-layer elements (`<dialog>`, `popover`), can animate both ways in CSS:

```css
/* Closing: the exit curve and duration. */
dialog {
  opacity: 0;
  translate: 0 var(--distance-reveal);
  transition:
    opacity var(--duration-fast) var(--easing-exit),
    translate var(--duration-fast) var(--easing-exit),
    display var(--duration-fast) allow-discrete,
    overlay var(--duration-fast) allow-discrete;
}
/* Opening: the enter curve and a longer duration. */
dialog[open] {
  opacity: 1;
  translate: 0 0;
  transition:
    opacity var(--duration-slow) var(--easing-enter),
    translate var(--duration-slow) var(--easing-enter),
    display var(--duration-slow) allow-discrete,
    overlay var(--duration-slow) allow-discrete;
}
@starting-style {
  dialog[open] {
    opacity: 0;
    translate: 0 var(--distance-reveal);
  }
}
/* The backdrop follows the same pattern. */
dialog::backdrop { background: rgb(0 0 0 / 0); transition: background var(--duration-fast) var(--easing-exit), display var(--duration-fast) allow-discrete, overlay var(--duration-fast) allow-discrete; }
dialog[open]::backdrop { background: rgb(0 0 0 / 0.4); transition-duration: var(--duration-slow); transition-timing-function: var(--easing-enter); }
@starting-style { dialog[open]::backdrop { background: rgb(0 0 0 / 0); } }
```

- `@starting-style` gives the "from" state for the first frame after the element appears.
- `transition-behavior: allow-discrete` (written inside the transition lists above) lets `display` and `overlay` wait until the exit finishes.
- The transition on the open state governs opening; the one on the closed state governs closing. That is how entrances get the enter curve and exits the exit curve.
- Without support, the element simply appears and disappears, which is a safe fallback.

## 4. The Web Animations API
- `element.animate(keyframes, { duration, easing, fill })` returns an `Animation` you can `pause()`, `reverse()`, `finish()`, `cancel()`, seek with `currentTime`, and `await animation.finished`.
- `document.getAnimations()` / `element.getAnimations()` list running animations, including CSS ones: use it to finish everything before a measurement or a test.
- **Retargeting:** read the current computed value (`getComputedStyle`), cancel the old animation, start the new one from that value. For velocity-preserving retargets, use a spring library.
- `await animation.finished` rejects when an animation is cancelled; catch it. Never let correctness depend on it resolving.
- Commit the end state to styles (`animation.commitStyles()` then `cancel()`, or set the style directly) instead of leaving many filled animations alive.

## 5. View Transitions

**Same-document** (single-page apps):

```js
function navigate(update) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  document.startViewTransition(update);
}
```

**Cross-document** (multi-page sites), opted in on both pages:

```css
@view-transition { navigation: auto; }
```

Rules:
- The default is a cross-fade of the whole page. Give elements that should morph a `view-transition-name`; each name must be unique on the page at the moment of capture, or the transition is skipped.
- Assign names dynamically (only the clicked card gets `view-transition-name: hero`), not to every card in a list.
- Style the pseudo-elements (`::view-transition-old(name)`, `::view-transition-new(name)`, `::view-transition-group(name)`) to set duration and easing per element.
- Use transition types (`startViewTransition({ update, types: ['forward'] })` and `:active-view-transition-type(forward)`) to vary direction for back and forward navigation.
- The update callback should be fast; long data fetching inside it freezes the page. Fetch first, then transition.
- Text that changes length morphs badly; cross-fade text and morph containers.
- Under reduced motion, skip the transition or keep only the cross-fade.

## 6. Scroll-driven animations

```css
@supports (animation-timeline: view()) {
  .reveal {
    animation: reveal linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 40%;
  }
}
@keyframes reveal {
  from { opacity: 0; translate: 0 var(--distance-reveal); }
}
```

- `scroll()` ties progress to a scroll container; `view()` ties it to an element's visibility in its scrollport.
- Use `linear` timing; the scroll is the easing.
- Wrap in `@supports` so unsupported browsers show the content as is.
- These run off the main thread for compositor-friendly properties, which is the main reason to prefer them over scroll event listeners.
- For "play once when visible" (not scrubbed), use an IntersectionObserver that adds a class, and unobserve after the first time.

## 7. Layout animation (FLIP)

To animate a change in size or position without animating layout properties:
1. **First:** measure the element's box (`getBoundingClientRect()`).
2. **Last:** apply the change (reorder, resize) and measure again.
3. **Invert:** apply a transform that puts it back where it was.
4. **Play:** animate the transform to none.

Batch all reads before all writes across elements, or the browser recalculates layout for each one. Scale distorts children (text, borders); counter-scale children or animate only translation where that matters. Libraries (Motion's `layout`, GSAP Flip) handle these details.

## 8. Libraries
- **Motion** (formerly Framer Motion; React, Vue and vanilla JS): springs with velocity, layout animations, exit animations, gestures. Its smaller bundle paths (`LazyMotion` with the `m` component in React) matter on performance-sensitive pages.
- **GSAP:** timelines, sequencing, ScrollTrigger, Flip, SplitText. Strong for authored sequences and marketing pages. Clean up (`gsap.context()` and `revert()`, or the React `useGSAP` hook) on unmount.
- Use one animation library per product. Pin exact versions when adding one, and read its current docs for API changes; examples online are often for old major versions.

## 9. React and other frameworks
- **Exit animations** need the component to stay mounted until the exit finishes: in Motion, wrap with `AnimatePresence`, give each child a stable `key`, and keep the animated element a direct child.
- **Keys** must identify the item, not its index, or items morph into each other on reorder.
- **Route transitions:** use the framework's support for View Transitions where it exists, or keep the outgoing route mounted during its exit. Avoid relying on framework internals that change between versions.
- **Effects:** start animations in effects and clean them up on unmount; never animate in render.
- Reduced motion in components: read it once via a hook that also listens for changes (`matchMedia(...).addEventListener('change', ...)`).

## 10. Server rendering and hydration
- The server renders the final, resting state. Entrance animations then run on the client only if motion is allowed and the element was not already visible.
- Never render content with `opacity: 0` on the server waiting for script; if hydration is slow or fails, the content is invisible.
- Do not replay entrances after hydration for content that was already on screen.

## 11. Lottie, Rive and video
- **Lottie:** after-effects style vector animation exported as JSON. Good for illustrations and icons. Watch file size, avoid effects that render poorly on the web player, and pause off screen.
- **Rive:** state-machine animation that reacts to input; good for interactive illustrations and characters.
- **Video:** for photographic or very complex motion. Muted, `playsinline`, a poster frame, no autoplay under reduced motion, and controls for anything longer than 5 seconds.
- In all three: provide a static fallback frame, a text alternative where the animation carries information, and respect reduced motion by showing the end frame.
