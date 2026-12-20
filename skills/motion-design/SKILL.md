---
name: motion-design
description: Design, build, review and fix motion in web and app interfaces, from a single button press to a full motion system. Use whenever the work involves animation, transitions, micro-interactions, hover and press feedback, page or route transitions, the View Transitions API, scroll-driven or scroll-triggered effects, loading and skeleton states, list reordering, gestures (drag, swipe, sheets), springs, charts that animate, brand or hero motion, motion tokens, Lottie or Rive, or reduced-motion support. Also use when someone says motion "feels cheap", "laggy", "janky", "too much", "robotic" or "off", asks for an animation spec or handoff, or wants motion audited for accessibility or performance. Works with CSS, the Web Animations API, Motion, GSAP, SwiftUI, UIKit and Jetpack Compose. Ships a read-only checker, scripts/motion-audit.mjs, with no dependencies.
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Motion design

Motion is part of how an interface explains itself: where a thing came from, what it is attached to, whether an action worked, and what to look at next. Done well it is felt, not noticed. Done badly it costs time, hides content, makes some people physically ill and turns a fast product into a slow one.

This skill treats motion as engineering with a design intent. Every animation answers one question (what does this motion tell the person?), uses a named token, has a reduced-motion version, survives interruption, and is checked in a browser or on a device before anyone calls it done.

## The non-negotiables

These hold on every surface, in every brand. Break one only with a written reason.

1. **Purpose first.** Each motion does one job: show continuity, give feedback, direct attention, explain a change in state or space, or carry the brand at one chosen moment. Motion with no job is removed.
2. **Frequency sets the budget.** The more often a person sees a motion, the shorter and quieter it must be. A press seen a thousand times a day is near-instant; a first-run moment seen once can take its time.
3. **Input is never blocked.** Feedback starts within 100 ms of input. No animation delays a response, holds focus hostage, or must finish before the next action works. Every motion can be interrupted and retargeted from where it is.
4. **Reduced motion means replaced, not removed.** When a person asks for less motion, movement through space, zoom, parallax and large-area motion go; opacity, colour and state feedback stay. See `references/accessibility.md`.
5. **Nothing flashes more than three times a second, and anything that moves on its own for more than five seconds can be paused** (WCAG 2.3.1 and 2.2.2).
6. **Correctness never depends on an animation finishing.** State is set by code, not by an `animationend` or `transitionend` event that may never fire.
7. **Content is visible without the animation.** If script fails, motion is off, or the page is printed, everything is still there.
8. **Animate what the compositor can do cheaply** (`transform`, `opacity`, and a few others), and treat anything that changes layout as a deliberate, measured exception.
9. **One system.** Durations, curves and springs come from named tokens. A motion that cannot name its token is a one-off and needs a reason.
10. **Verified, not assumed.** Motion is checked moving, at its first and last frames, with reduced motion on, on a touch device, and under load. A still screenshot proves nothing about timing.

## Workflow

### 1. Read the context
Before proposing anything, find out:
- **The surface's mode.** *Task* surfaces (dashboards, forms, settings, editors) get fast feedback and continuity only. *Read* surfaces (docs, articles) get almost none. *Persuade* surfaces (marketing, launch pages) may give motion a voice at one or two moments. *Immersive* surfaces (games, story pieces, product demos) may let motion lead.
- **What already exists.** Read `package.json` and the styles. Use the animation library and tokens already in the project. Do not add or migrate a library unless asked; if one is added, pin its exact version.
- **Platforms and input:** pointer, touch, keyboard, screen reader, TV remote, and the refresh rates you must hold (60 Hz and 120 Hz).
- **Constraints:** brand motion principles, accessibility target (WCAG 2.2 AA at least), performance budget, browsers that must work.

### 2. Write the motion brief
One short block, written before any code (`references/brief-and-system.md`):
- **Thesis:** one sentence with numbers, specific to this product. If it could describe any product in the category, rewrite it.
- **Personality:** one of four bundles (precise, calm, lively, expressive), each with fixed duration ranges, curves and overshoot.
- **Moments:** the few places motion carries meaning, ranked. Everything else gets the quiet default.
- **Not animated:** the list of things that must stay still.

### 3. Choose and spec each motion
For each motion, choose the pattern (`references/patterns.md`), the timing and curve (`references/timing-and-easing.md`), spring settings where the motion should feel physical or must be interruptible mid-gesture (`references/springs-and-gestures.md`), and how several elements move together (`references/choreography.md`). Write it as a spec row (format below).

### 4. Build
Follow `references/web.md` for CSS, the Web Animations API, View Transitions, scroll-driven animations, layout animation and the common libraries, or `references/native.md` for SwiftUI, UIKit, Jetpack Compose and haptics. Performance rules are in `references/performance.md`.

### 5. Verify
Run `node scripts/motion-audit.mjs <files or folders>` for the defects a machine can find. Then do what it cannot (`references/review-and-testing.md`): capture frames, watch it with reduced motion on, test interruption, test on touch, record a performance trace, and check the named failure shapes. Report what was checked and what still needs a person or a device.

## Output contract

When you design or change motion, deliver:

1. **The brief** (thesis, personality, moments, not animated).
2. **A spec table**, one row per motion:

   | Trigger | Element | Property: from → to | Duration token | Easing or spring token | Delay or stagger | Interrupt behaviour | Reduced-motion version | Announcement or focus |
   |---|---|---|---|---|---|---|---|---|

3. **The code**, using tokens, with the reduced-motion path in the same change.
4. **A verification note:** what was checked and how (audit output, frames, trace), and what is still unverified, named as such. Never report an unchecked item as passing.

When you review motion, deliver findings ranked by severity (critical: harms people or blocks input; high: breaks continuity or accessibility; medium: costs performance or clarity; low: polish), each with the evidence, the fix in numbers, and the token or rule it should use.

## Quick defaults

Use these when the project has no system yet. Adjust with the personality bundle.

| Use | Duration | Curve |
|---|---|---|
| Press, toggle, checkbox | 80–120 ms | ease-out |
| Hover in / out | 100–150 ms in, 150–200 ms out | ease-out |
| Tooltip, small popover | 120–180 ms in, 80–120 ms out | ease-out / ease-in |
| Dropdown, menu, toast | 180–250 ms in, 120–180 ms out | decelerate / accelerate |
| Modal, sheet, drawer | 250–350 ms in, 180–250 ms out | decelerate / accelerate, or a critically damped spring |
| Element moving on screen | 250–400 ms, scaled by distance | standard (ease-in-out) |
| Route or page change | 250–400 ms | standard; exits shorter |
| One authored focal moment | 500–900 ms | per brand |
| Progress, loops, scrubbing | as needed | linear |

Exits run at roughly 60–75% of the entrance. Nothing a person waits on routinely exceeds 400 ms.

## Reference files

| File | Read when |
|---|---|
| `references/brief-and-system.md` | Starting a project, writing the brief, setting up motion tokens, handing off a spec |
| `references/timing-and-easing.md` | Choosing durations and curves; scaling by distance, size and frequency |
| `references/springs-and-gestures.md` | Springs, interruption and velocity handoff, drag, swipe, sheets, rubber-banding, momentum |
| `references/choreography.md` | Several elements moving: stagger, order, shared elements, direction, RTL |
| `references/patterns.md` | The pattern catalogue: feedback, hover, disclosure, overlays, navigation, lists, loading, errors, scroll, text, charts, brand moments, ambient motion |
| `references/web.md` | Building on the web: CSS, WAAPI, View Transitions, scroll-driven animations, layout animation, libraries, frameworks, SSR |
| `references/native.md` | SwiftUI, UIKit, Jetpack Compose, haptics, platform reduced-motion settings |
| `references/accessibility.md` | Reduced motion, vestibular triggers, WCAG mapping, focus and announcements during motion |
| `references/performance.md` | The rendering pipeline, property costs, frame budgets, INP, layers, measuring |
| `references/review-and-testing.md` | Reviewing motion, named failure shapes, symptom table, automated tests, the audit script |
| `references/credits.md` | Sources and the work this skill learned from |

## The audit script

`scripts/motion-audit.mjs` reads CSS, SCSS, HTML, JS, JSX, TS, TSX, Vue and Svelte files and reports motion defects with file and line: layout properties animated, `transition: all`, no reduced-motion handling, a blanket kill switch, endless animation with no pause, possible flashing, duplicate `view-transition-name`, scroll listeners that block, hover motion with no `(hover: hover)` guard, content hidden until script runs, and more (`--list` prints every rule). It needs Node 18 or later and nothing else. It only reads the files you name: no network, no child processes, no writes. `--json` gives machine output and `--brief` one line per finding; the exit code is 1 when a high-severity finding is present.
