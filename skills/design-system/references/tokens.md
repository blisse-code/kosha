# Tokens

Tokens are the design decisions written once, by name, so every tool reads the same thing. A design system is only as rebrandable, themeable and auditable as its tokens.

## Three tiers

| Tier | Holds | Example | Who changes it |
|---|---|---|---|
| Primitive | Raw values, named for what they are | `color.brand.leaf = #0F5C4D`, `color.palette.accent.600`, `space.5 = 16px` | Rarely; a rebrand |
| Semantic | Roles, named for what they do; reference primitives | `color.accent-ink = {color.palette.accent.700}`, `space.inset-card = {space.7}` | When a decision changes across the product |
| Component | One component's choices; reference semantic tokens | `button.primary.background = {color.accent-button}` | When one component changes |

Rules:
- Components never hold raw values. `ds audit` flags any that do.
- Modes change the semantic tier only. Kosha writes two kinds:
  - **light and dark**, on colour roles and elevation;
  - **compact, comfortable and spacious**, on control sizes.

  Each mode value sits in the token's `$extensions["com.kosha"].modes`, and `$value` holds the default. A high-contrast mode is not generated; add one as a third colour mode if your audience needs it.
- Keep primitives boring and complete; put the judgement in the semantic names.

## Naming

- Use lowercase kebab-case, from general to specific: `color.text.muted`, `space.stack-md`, `button.primary.background`.
- Name the role, not the look: `danger`, not `red`; `accent-ink`, not `dark-green`.
- Size names hold their order (`sm`, `md`, `lg`; or numbers on a scale). Never `small2`.
- Never put a value in a name (`space-16`) at the semantic tier. That freezes the decision.

## Format

Kosha writes one Design Tokens Community Group (DTCG) tree in the first stable format, 2025.10 (Format, Color and Resolver modules, October 2025):
- every token has `$type` and `$value`, including aliases;
- references are rooted at the top of the file (`{color.palette.accent.600}`);
- dimensions and durations are `{ value, unit }`, colours are `{ colorSpace, components, alpha, hex }`, and curves are four-number arrays;
- typography is a composite (`fontFamily`, `fontSize`, `fontWeight`, `letterSpacing`, `lineHeight`), and shadows are objects.

Tool support for 2025.10 varies. Style Dictionary's full support was still in progress for v5 in late 2026, so pin tool versions and test the export. `--version draft` writes the older string values for tools that need them.

From one tree:
- **`--format dtcg`:** the tree. Add `--mode dark` or `--mode compact` to resolve a mode, for pipelines that build one file per mode, such as iOS and Android.
- **`--format css`:** custom properties. Primitives hold values and everything else is `var()`. Dark comes by preference and by `[data-theme]`, density by `[data-density]`, and a reduced-motion block shortens every duration. Mode blocks re-declare dependent tokens, so a nested `data-density` reaches the components.
- **`--format tailwind`:** a v3 theme extension pointing at the custom properties. Tailwind v4 can load it through `@config`.
- **`--format figma`:** five variable collections plus text styles and effect styles:
  - Primitives;
  - Colour roles (Light and Dark);
  - Density (Compact, Comfortable and Spacious);
  - Semantic;
  - Component.

  Every alias points at a variable of the same type (`templates/figma/variables.js` applies them).

## What the generator decides, and why

`ds plan` prints every decision with its reason. The levers:

- **Density** (compact, comfortable, spacious). It comes from the product context, nudged by the style's density axis. It sets control heights (24 to 56px), gutters and insets.
- **Radius.** A radius the style records wins, for example Claymorphism's 24 to 40px or Swiss's zero. Otherwise it is estimated from the hand and geometry axes.
- **Type scale.** The base size comes from the context: 14px for dense tools, 18 to 19px for reading and public services. The ratio comes from the style's volume (1.125 to 1.375), capped for compact density.
- **Elevation:**
  - **borders** for flat, geometric styles;
  - **soft** shadows for handmade or inset styles;
  - **hard** offset shadows for brutalist styles;
  - **standard** shadows, tinted with the ink, otherwise.
- **Motion bundle** (precise, calm, lively, expressive), from the motion-design skill. It sets durations and curves.
- **Colour roles.** These come from color-palette. The brand's colours are kept exactly; anything derived is named as derived.

Override any lever with `--density`, `--radius`, `--ratio`, `--elevation`, `--motion` or `--base`, and record why.

## Modes and brands

- **Light and dark:** these live in the semantic colour tier. In CSS they come from the media query plus `[data-theme]`; in Figma, from variable modes.
- **Multi-brand:** generate each brand with `ds tokens --brand <brand>.json`. The component tier and the token names stay identical across brands, so components never change. Only `color.brand.*`, the palette ramps and the semantic references differ. Diff two brand files to review a rebrand.
- **Density modes:** all three control-size sets are generated. Switch them with `data-density` on any element, or with the Density collection in Figma.
