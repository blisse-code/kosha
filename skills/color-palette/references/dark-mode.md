# Dark mode

A dark theme is a second design, not an inversion.

- **Ground:** near-black, with the hue and a little of the chroma of the light theme's ink (OKLCH lightness 0.14 to 0.20). Pure black makes bright text bloom on most screens, and it removes room for elevation.
- **Elevation:** higher surfaces get lighter, a few lightness points per level. Shadows barely read on dark grounds.
- **Ink:** off-white from the light theme's ground. Body text around 13:1 to 16:1 reads comfortably; pure white at 21:1 can glare.
- **Accent:** re-check it against the dark ground. A dark brand colour (a deep green, a navy) usually needs a lighter step from its ramp to reach 3:1 for fills and 4.5:1 for text. The tool does this and notes it. The brand colour stays exact in the light theme and in the logo.
- **Signals:** lighten them to keep 4.5:1, and keep their icons.
- **Saturation:** large areas of saturated colour vibrate on dark grounds. Use lower-chroma tints for big fills.
- **Images:** consider a slight dim (about 90% brightness) so photos do not glare. Never invert them.
- **Respect the choice.** Honour `prefers-color-scheme`, and let an explicit toggle win both ways. The `--css` output carries both: a media query guarded by `:root:not([data-theme="light"])`, and a `[data-theme="dark"]` block.
