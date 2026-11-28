# Motion in native apps

Platform APIs change between releases. Check the current documentation for the target OS versions; this file covers the durable ideas and the APIs that carry them.

## Contents
1. Shared principles
2. SwiftUI
3. UIKit
4. Jetpack Compose
5. Android Views
6. Reduced motion settings
7. Haptics
8. Cross-platform equivalents

---

## 1. Shared principles
- Use the platform's own motion where it exists (navigation pushes, sheets, system transitions). People know it, and it handles accessibility settings for you.
- Custom motion follows the platform's feel: iOS leans on springs and direct manipulation; Android's Material 3 uses its standard and emphasized curves and spring specs.
- Everything in `springs-and-gestures.md` applies: 1:1 tracking, velocity handoff, interruption, projection.

## 2. SwiftUI
- `withAnimation(.snappy) { ... }`, `.smooth`, `.bouncy`, or `.spring(duration:bounce:)` for custom springs. These are duration-and-bounce springs; convert with `springs-and-gestures.md` section 2.
- `.animation(_:value:)` scopes an animation to one value's changes; avoid the older form without a value.
- `matchedGeometryEffect` for shared elements between views; `.transition(...)` for insert and remove, with `.asymmetric` for different in and out.
- `PhaseAnimator` and `KeyframeAnimator` for multi-step motion.
- Read reduced motion with `@Environment(\.accessibilityReduceMotion)`, and swap spatial transitions for `.opacity`.

## 3. UIKit
- `UIViewPropertyAnimator` for interruptible, scrubbable, reversible animations; pair it with `UISpringTimingParameters` (damping ratio and initial velocity) for gesture endings.
- Pass the gesture's velocity as the spring's initial velocity, scaled relative to the remaining distance.
- `UIAccessibility.isReduceMotionEnabled`, and observe `UIAccessibility.reduceMotionStatusDidChangeNotification` to react to changes while the app runs.

## 4. Jetpack Compose
- `animate*AsState` for single values; `updateTransition` for several values driven by one state; `AnimatedVisibility` and `AnimatedContent` for enter and exit; `Animatable` for gesture-driven motion with velocity (`animateTo(target, spec, initialVelocity)` and `animateDecay`).
- `spring(dampingRatio = ..., stiffness = ...)`: `dampingRatio = 1 − bounce`, `stiffness = (2π / duration)²`.
- `tween(durationMillis, easing = CubicBezierEasing(...))` with the Material 3 curves from `brief-and-system.md`.
- Shared elements: the `SharedTransitionLayout` APIs in recent Compose versions.

## 5. Android Views
- `ViewPropertyAnimator` and `SpringAnimation` (androidx.dynamicanimation) for physics; `MotionLayout` for complex, scrubbable layout transitions.
- `ValueAnimator.areAnimatorsEnabled()` reports whether system animations are on.

## 6. Reduced motion settings

| Platform | Setting | Read it with |
|---|---|---|
| Web | Reduce motion (OS level) | `@media (prefers-reduced-motion: reduce)`, `matchMedia` with a change listener |
| iOS, iPadOS | Settings, Accessibility, Motion, Reduce Motion | `accessibilityReduceMotion` (SwiftUI), `UIAccessibility.isReduceMotionEnabled` + notification |
| macOS | Accessibility, Display, Reduce motion | `NSWorkspace.shared.accessibilityDisplayShouldReduceMotion` |
| Android | Remove animations, and the animator duration scale | `ValueAnimator.areAnimatorsEnabled()`, `Settings.Global.ANIMATOR_DURATION_SCALE` |
| Windows | Animation effects (Windows 11), Show animations in Windows (Windows 10) | `prefers-reduced-motion` in browsers; `UISettings.AnimationsEnabled` in apps |

- React to changes while the app is running, not only at launch.
- Android's "Remove animations" sets the duration scale to 0; custom animations that ignore it keep moving. Respect it.
- Offer an in-app motion setting too when the product has significant motion; some people want less motion in one app without changing the whole system.

## 7. Haptics
- Haptics confirm physical moments: a snap point reached, a threshold crossed, a toggle, a successful or failed action. Pair them with the visual moment, in the same frame.
- iOS: `UIImpactFeedbackGenerator` (light, medium, heavy, soft, rigid), `UISelectionFeedbackGenerator` for stepping through values, `UINotificationFeedbackGenerator` for success, warning, error; SwiftUI `.sensoryFeedback`. Call `prepare()` just before a likely haptic to cut latency.
- Android: `performHapticFeedback` with `HapticFeedbackConstants` (for example `CONFIRM`, `REJECT`, `CLOCK_TICK`, `GESTURE_THRESHOLD_ACTIVATE` on newer versions).
- Use them sparingly: frequent haptics become noise. Respect system settings for vibration and haptics.

## 8. Cross-platform equivalents

| Idea | Web | SwiftUI | Compose |
|---|---|---|---|
| Critically damped spring | Motion `type: "spring", bounce: 0` | `.smooth` / `.spring(bounce: 0)` | `spring(dampingRatio = 1f)` |
| Decelerate curve | `cubic-bezier(0.05, 0.7, 0.1, 1)` | `.timingCurve(0.05, 0.7, 0.1, 1)` | `CubicBezierEasing(0.05f, 0.7f, 0.1f, 1f)` |
| Shared element | View Transitions | `matchedGeometryEffect` | `SharedTransitionLayout` |
| Enter and exit | `@starting-style`, `AnimatePresence` | `.transition` | `AnimatedVisibility` |
| Reduced motion | `prefers-reduced-motion` | `accessibilityReduceMotion` | `areAnimatorsEnabled()` |
