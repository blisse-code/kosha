# Accessibility in a design system

A design system can guarantee accessibility for its components, but not for products built with them. Say which is which.

**What the system owns:**
- contrast of every token pair it ships (color-palette checks them);
- focus styles;
- keyboard behaviour that follows the WAI-ARIA Authoring Practices pattern for each component;
- names and roles;
- reduced motion;
- target sizes (24 by 24 CSS pixels minimum, WCAG 2.5.8; 44 is better);
- text that resizes to 200%, and reflow at 320px.

**What product teams still own:**
- page structure and headings;
- landmark order;
- meaningful alt text;
- form error copy;
- reading order;
- the combination of components into flows.

The system helps them with patterns and with lint rules in CI.

**Test with:**
- automated checks (axe) on every story;
- keyboard-only walkthroughs of each component;
- screen readers: VoiceOver with Safari, NVDA with Firefox or Chrome, TalkBack on Android;
- zoom to 200% and 400%;
- forced-colours mode.

Record what each component was tested with, and when.
