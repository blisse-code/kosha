# Building in Figma

## Order

1. **Variables, text styles and effect styles.** Run `ds tokens --format figma` and paste the output into `templates/figma/variables.js`. Run it through the Figma connector (`use_figma`) or as a development plugin. It creates:
   - five collections: Primitives; Colour roles (Light, Dark); Density (Compact, Comfortable, Spacious); Semantic; Component;
   - aliases kept as aliases, each pointing at a variable of the same type;
   - one text style per `textStyles` entry (font size bound to its variable, line height as a percentage);
   - one effect style per elevation level.

   The fonts must be available in the file; any that are not are listed in the console. Borders-elevation systems get no effect styles: strokes bind to `elevation/edge` instead.
2. **Check modes.** Switch a test frame between Light and Dark, and between the three densities. Nothing should stay fixed.
3. **Scopes.** Set each variable's scopes (fills only for colours, corner radius only for radii and so on) so the pickers stay short.
4. **Components.** Build core components first, from `ds plan`:
   - one component set per component;
   - variants as component properties named as in code (`variant`, `size`, `state`);
   - text, boolean and instance-swap properties for content, icons and slots;
   - auto layout everywhere, with padding and gap bound to spacing variables;
   - every fill, stroke, radius and spacing bound to a variable, with no hard-coded values.
5. **States.** Show every state in the spec as a variant, or with interactive components for hover and pressed.
6. **Documentation in the file.**
   - One page per component: the spec from `ds spec`, the variants grid, and do and don't examples.
   - A cover page that states the version.
7. **Publish** the library, and connect it to code with Code Connect if the team uses it.

## Checks before publishing

- **No detached values.** Every layer's fills and strokes resolve to variables.
- **Light and dark.** Switch the Semantic colour mode on a test frame; nothing stays light.
- **Contrast.** Text styles on their real backgrounds meet the ratios in color-palette.
- **Names** match code: component names, property names and values.

## Tools

The Figma connector (the official MCP server) can read files, create and edit through `use_figma`, and generate designs. A local command-line bridge works the same way where one is installed. Both follow the order above. Read what is already in the file first, and never overwrite an existing library page; add new pages beside it.
