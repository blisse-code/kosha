# Building in Framer

Framer suits marketing sites, launch pages and prototypes. Its design system lives in three places.

1. **Colour and text styles.** Create colour styles from the semantic colour tokens (light and dark values), and text styles from the typography tokens. Name them as the tokens are named.
2. **Components.** Build each core component as a canvas component with variants (primary or secondary, size, state) and its own properties for text, icon and link. Use the colour and text styles, never raw values.
3. **Code components** for anything that needs logic or exact accessibility, such as forms, menus, tabs and dialogs. `templates/framer/Button.framer.tsx` shows the pattern: a React component with `addPropertyControls`, its values pasted from `ds tokens --format dtcg`.

Checks:
- Every interactive element works with the keyboard in the preview.
- Focus is visible.
- Motion respects reduced-motion settings (see the motion-design skill).
- Text contrast holds in both themes.
