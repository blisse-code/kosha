# Choreography

## Contents
1. One focus at a time
2. Stagger
3. Order and grouping
4. Shared elements and continuity
5. Direction and the spatial model
6. Right-to-left and other reading directions
7. Depth

---

## 1. One focus at a time

The eye follows one moving thing well, two with effort, three not at all.
- Each moment has one lead motion. Others support it: shorter, smaller, or opacity-only.
- When three or more elements react, at most about a third of them move through space; the rest fade or change colour.
- Things reacting to the same trigger start within 50 ms of each other, so they read as one event.

## 2. Stagger

Stagger shows that items are separate members of a group, and in what order to read them.
- **Interval:** 30–50 ms between items in a list; 15–30 ms in a dense grid.
- **Cap:** the whole group finishes within about 400 ms of the first item starting. For long lists, stagger only the first 6–8 visible items and show the rest together.
- **Only on first appearance.** Staggering items every time a person returns to a view is a delay with no meaning. Stagger on first load or on a real change, not on every visit.
- **Direction follows reading order:** top to bottom, start to end of the line, or outwards from the item the person acted on.
- **Exits rarely stagger.** Leave together, quickly.

## 3. Order and grouping

- Containers before content: a panel arrives, then its content settles in.
- Primary before secondary: the heading or the item acted on leads, supporting elements follow.
- Cause before effect: the button press shows feedback before the result appears.
- Overlap steps: start the next step at 50–70% of the previous one, so a sequence never pauses.

## 4. Shared elements and continuity

When something moves from one view to another (a thumbnail becoming a detail image, a card becoming a page), animate the same element between its two positions. This is the strongest tool for showing where a person is.
- Match one element, not many. One clear morph beats five competing ones.
- Cross-fade content that changes shape or text while the shared container morphs.
- The element must keep its identity: same image, same title, same colour.
- On the web, use the View Transitions API (`web.md`); in apps, matched geometry or shared-element transitions (`native.md`).

## 5. Direction and the spatial model

Motion implies a map. Keep it consistent across the product.
- Going deeper (opening a detail) moves in from the end side or grows from the source; going back reverses exactly.
- Moving between siblings (tabs, carousel pages) slides horizontally in the direction of the order.
- Overlays (modals, sheets) come from the edge they are attached to and leave the same way.
- Notifications enter from the edge where they live and do not cross content.
- Never mix models: if tabs slide, the same tabs do not also fade on some screens.

## 6. Right-to-left and other reading directions

- Mirror horizontal motion in right-to-left languages: "forward" moves the other way. Use logical properties and read `dir` rather than hard-coding left and right.
- Stagger order follows the reading direction.
- Do not mirror motion that represents real-world physics or media (a play button's progress, a clock).

## 7. Depth

- Things closer to the person (overlays) cast larger, softer shadows and may scale slightly as they arrive (0.96 to 1.0, never from 0).
- Do not scale from 0: it reads as appearing from nowhere and makes text unreadable mid-animation. Start at 0.9–0.97 with opacity.
- Blur suggests depth (a background behind a modal) but costs a lot of paint on large areas; prefer dimming. See `performance.md`.
