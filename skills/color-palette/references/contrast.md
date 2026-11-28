# Contrast

## The rules this skill enforces (WCAG 2.2)

| Content | Minimum | Criterion |
|---|---|---|
| Body text | 4.5:1 | 1.4.3 Contrast (Minimum), AA |
| Large text (24px regular, or 18.66px bold, and up) | 3:1 | 1.4.3 |
| Body text, enhanced | 7:1 | 1.4.6 Contrast (Enhanced), AAA |
| UI components and meaningful graphics (input borders, focus rings, icons, chart marks) | 3:1 against adjacent colours | 1.4.11 Non-text Contrast, AA |
| Logos and purely decorative text | no requirement | |

A focus indicator must also be visible. WCAG 2.2 adds 2.4.11 Focus Not Obscured, and 2.4.13 Focus Appearance (AAA) sets a size and a 3:1 change of contrast.

## How the ratio is computed

The relative luminance of each colour comes from linearised sRGB with the weights 0.2126, 0.7152 and 0.0722. The ratio is (lighter + 0.05) / (darker + 0.05).

The tool judges the rounded six-digit hex that ships, not the floating-point colour it computed, because a 4.497 that rounds to "4.5" in a design tool still fails.

## APCA, as guidance

APCA (the Accessible Perceptual Contrast Algorithm) is a newer model, developed for the WCAG 3 drafts. It accounts for polarity (dark on light differs from light on dark), and it ties the needed contrast to font size and weight. It reports Lc values: positive for dark text on light, negative for light text on dark. Rough guides:
- Lc 75 or more for body text;
- Lc 60 for larger text;
- Lc 45 for headlines and large fills.

The tool prints APCA next to every WCAG ratio. WCAG 2.2 is the conformance test today. Use APCA to break ties and to catch cases WCAG 2 gets wrong:
- WCAG 2 tends to overrate light-on-dark pairs and mid-tone oranges.
- APCA is stricter on thin fonts.

## Common traps

- **Light accents** (gold, sky blue, coral) on light grounds rarely reach 4.5:1. Keep them for fills, and use accent-ink for text.
- **Pure white on a saturated mid-tone button** is often around 3:1. The tool shifts the button fill, not the brand colour.
- **Placeholder text and disabled states.** Disabled controls are exempt, but placeholder text is not, if it carries information.
- **Text on images and gradients.** Measure against the lightest area behind the text, or add a scrim.
