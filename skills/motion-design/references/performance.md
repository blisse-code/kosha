# Performance

## Contents
1. The rendering pipeline
2. What each property costs
3. Frame budgets
4. Input responsiveness (INP)
5. Layers and `will-change`
6. Scroll and observers
7. Large pages and lists
8. Measuring
9. Low-power and low-end devices

---

## 1. The rendering pipeline

For each frame the browser may run: **style** (which rules apply) → **layout** (sizes and positions) → **paint** (pixels for each layer) → **composite** (assemble layers, often on the GPU).

An animation is cheap when it only needs the last step, and expensive when it forces the earlier ones every frame. Changes that start in layout also force paint and composite, for the element and possibly everything around it.

## 2. What each property costs

| Cost | Properties | Notes |
|---|---|---|
| Composite only | `transform` (and `translate`, `scale`, `rotate`), `opacity` | Can run off the main thread when the element is on its own layer |
| Composite, conditionally | `filter` on a composited layer, `clip-path` in some engines | Cheap in some browsers, costly in others; measure |
| Paint | `color`, `background-color`, `box-shadow`, `border-radius`, `outline`, `filter: blur()` on large areas, `background-position` | Repaints the area every frame; large or blurred areas are expensive |
| Layout | `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, `border-width`, `font-size`, `grid-template-*` | Recalculates geometry, often for neighbours and ancestors; then paints |

- Layout is the most expensive group, then paint, then composite. A rule that puts `box-shadow` below `width` in cost has the order wrong.
- To animate a shadow cheaply, put the shadow on a pseudo-element and animate its opacity.
- To animate size, use FLIP (`web.md` section 7) or `scale`, and accept layout animation only for small, contained elements.
- Colour transitions on a few elements are fine; on hundreds, they add up.

## 3. Frame budgets
- At 60 Hz a frame is 16.7 ms; at 120 Hz, 8.3 ms. The browser needs part of that, so script and style work per frame should stay well under: about 8 ms at 60 Hz, 4 ms at 120 Hz.
- Animations driven only by CSS or WAAPI on composite properties keep their smoothness even when the main thread is busy; script-driven per-frame updates (`requestAnimationFrame` loops) do not.
- Design for 120 Hz screens: a script loop tuned to "16 ms per frame" stutters there. Use the timestamp passed to `requestAnimationFrame` to compute progress, never a frame count.

## 4. Input responsiveness (INP)
- Interaction to Next Paint measures the delay from input to the next visual update; 200 ms or less at the 75th percentile of page loads is "good" in Core Web Vitals.
- Starting an animation must not delay the paint that shows the input was received. Do the minimum synchronously (toggle a class, set state), then let the animation run.
- Avoid long tasks (over 50 ms) during interactions: big layout animations, measuring many elements, setting up a heavy library on first click. Prepare libraries before they are needed, or load them lazily before the interaction, not during it.
- The Long Animation Frames API (`PerformanceObserver` with type `long-animation-frame`) shows which scripts blocked frames in the field.

## 5. Layers and `will-change`
- Browsers promote animating `transform` and `opacity` to their own layers automatically while they run.
- `will-change` asks for a layer in advance. Use it only when you have measured a stutter at animation start, on the element that animates, just before it animates, and remove it after. Never on `*`, on large numbers of elements, or permanently in a base style.
- Every layer uses GPU memory; on phones, too many layers cause the opposite of the intended effect.

## 6. Scroll and observers
- Do not animate in `scroll` event handlers. Use CSS scroll-driven animations; for triggers, use IntersectionObserver.
- If a scroll listener is unavoidable, read positions in the handler and write in a `requestAnimationFrame` callback. Scroll events cannot be cancelled, so they never block scrolling; `wheel`, `touchstart` and `touchmove` listeners can, and need `{ passive: true }` unless they must call `preventDefault()`.
- Pause animations that are off screen (IntersectionObserver) or in hidden tabs (`visibilitychange`); browsers throttle hidden tabs, but your timers may still run.
- Batch DOM reads before writes across all elements in a frame, or each write after a read forces layout again.

## 7. Large pages and lists
- `content-visibility: auto` on long sections skips rendering off-screen content; set `contain-intrinsic-size` so the scrollbar stays stable.
- `contain: layout paint` on animating components limits how far their changes spread.
- Never animate every row of a long list; animate visible rows only and update the rest instantly.
- Virtualised lists and layout animation fight each other; animate the visible window and accept instant updates when items scroll in.

## 8. Measuring
- Record a trace in the browser's performance panel while the animation runs, with CPU throttling (4× to 6×) to imitate a mid-range phone. Look for long tasks, layout and paint during the animation, and dropped frames.
- Turn on paint flashing and layer borders to see what repaints and what is layered.
- Test on a real mid-range Android phone; desktop machines hide almost every problem.
- Check Cumulative Layout Shift: animations done with `transform` do not cause layout shift; animations of layout properties can.

## 9. Low-power and low-end devices
- There is no reliable web API for "this is a slow device". Design so the default motion is cheap enough everywhere, and let heavy decoration be opt-in.
- Respect `prefers-reduced-motion` and data-saving signals (`navigator.connection.saveData` where available) by dropping heavy decorative motion and auto-playing media.
- WebGL and canvas effects need a static fallback and should pause when off screen.
