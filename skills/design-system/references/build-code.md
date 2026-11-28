# Building in code

## Order

1. **Tokens.**
   - `ds tokens --format css > tokens.css`, loaded once at the app root.
   - `--format tailwind` if the team uses Tailwind; it points at the same CSS variables.
   - `--format dtcg` for Style Dictionary pipelines that also feed iOS and Android.
2. **Primitives.** Choose a headless base for complex widgets, or write them on native elements:
   - complex widgets: combobox, menu, dialog, tabs, popover;
   - headless options: Radix Primitives, React Aria, Ark UI, Headless UI, or the platform's own `<dialog>`, `popover` and `<details>`.
3. **Components.** Start from `templates/react/` (Button, TextField, Dialog, with CSS bound to tokens):
   - one folder per component: component, styles, stories, tests;
   - props match the Figma properties.
4. **Stories.** One story per state (`templates/react/Button.stories.tsx`). Storybook's accessibility add-on runs axe on each story.
5. **Tests.**
   - keyboard behaviour (Tab, Enter, Space, Esc, arrows) for each interactive component;
   - visual regression on the stories;
   - `ds audit tokens.json` in CI.
6. **Docs.**
   - Generate a page per component from `ds spec` and the stories.
   - Publish with the changelog.

## Rules

- No raw colour, size or duration in component CSS. Only `var(--...)`.
- `:focus-visible` styles use the focus tokens.
- Every animation respects `prefers-reduced-motion`.
- Components never set margins on themselves; layouts space them.
- Ship ESM, with tree-shakeable exports and no global CSS beyond tokens and a reset.

## Distribution

- **Package** (npm): versioned releases that teams upgrade on purpose.
- **Copy-in** (shadcn/ui's model): teams copy component source into their project, which suits product teams that want to edit freely, at the cost of drift.

Choose one deliberately. A registry with a CLI can offer both.
