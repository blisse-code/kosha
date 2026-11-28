# Credits and sources

This skill is original writing. It was shaped by reading the work below; no text from these projects is copied. Where an idea came from one of them, it is restated here in our own words and extended.

## Skills and guides that informed it

| Project | Licence | What we learned from it |
|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus | Apache-2.0 | Writing a motion thesis before code; matching motion intensity to the kind of surface; reviewing from captured frames with named failure shapes; keeping the hovered element still while a child moves |
| [motion-design-skill](https://github.com/LottieFiles/motion-design-skill) by LottieFiles | MIT | Personality as a bundle of fixed parameters; caps on stagger and on how much moves at once; troubleshooting by symptom |
| [genjutsu](https://github.com/AThevon/genjutsu) by Adrien Thevon | MIT | Frequency as the main input to duration; splitting a report into what was checked and what still needs checking; respecting the library a project already uses |
| [motion-skills](https://github.com/iart-ai/motion-skills) by iart.ai | MIT | Tiers of reduced motion; a seekable harness for capturing any frame; honest number and chart animation |
| [mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | MIT | Designing key frames as stills before motion; deterministic, time-based rendering |
| [designer-skills](https://github.com/Owl-Listener/designer-skills) by Owl-Listener | MIT | Splitting motion craft, motion system and handoff spec; loading indicators by wait time |
| [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by Next Level Builder | MIT | A pattern catalogue by category and intensity; never relying on an animation-end event for correctness |
| [design-dna](https://github.com/zanwei/design-dna) by zanwei | MIT | Separating visual-effect intensity and performance tier from the token set |

Where these sources disagreed with each other or with the primary sources below (for example on reduced-motion handling, property costs and curve attributions), this skill follows the primary sources.

## Primary sources
- W3C, *Web Content Accessibility Guidelines (WCAG) 2.2*, criteria 2.2.2, 2.3.1, 2.3.3, 2.4.7, 2.4.11 and 2.5.7, and the Understanding documents for each.
- W3C CSS Working Group: *CSS Transitions*, *CSS Animations*, *CSS Easing Functions Level 2* (`linear()`), *CSS View Transitions Levels 1 and 2*, *Scroll-driven Animations*, *Web Animations*.
- W3C Design Tokens Community Group, *Design Tokens Format* (`duration`, `cubicBezier`, `transition` types).
- Google, *Material Design 3*, motion: easing and duration tokens.
- Apple, *Human Interface Guidelines*, Motion; WWDC 2018 *Designing Fluid Interfaces*; WWDC 2023 *Animate with springs*.
- Android Developers, *Animations in Compose* and *Spring animations*.
- Miller, R. B. (1968), *Response time in man-computer conversational transactions*, and Nielsen, J. (1993), *Usability Engineering*, on the 0.1, 1 and 10 second limits.
- Frank Thomas and Ollie Johnston (1981), *The Illusion of Life*, for the animation principles behind anticipation, follow-through and timing.
- Jeffrey Heer and George Robertson (2007), *Animated Transitions in Statistical Data Graphics*; Mike Bostock (2012), *Object Constancy*.
- Paul Lewis (2015), *FLIP Your Animations*.
- web.dev, *Interaction to Next Paint* and *Rendering performance*; MDN, *Long Animation Frames API*.
- Val Head (2016), *Designing Interface Animation*; Rachel Nabors (2017), *Animation at Work*.
