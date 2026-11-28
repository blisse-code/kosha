# Documentation

People use a design system through its docs. Docs that drift from the code teach the wrong thing.

## The site

- **Getting started:** install, load tokens, use your first component, and where to ask.
- **Foundations:**
  - colour (roles, the palette, contrast rules, dark mode);
  - type (faces, scale, text styles);
  - space, radius, elevation, motion, grid and breakpoints, iconography;
  - content and voice;
  - accessibility.
- **Components:** one page each, from `templates/docs/component-page.md` and `ds spec`.
- **Patterns:** forms, empty states, loading, errors, confirmation and undo, search, notifications.
- **Tokens:** the full list with values per mode, generated from the DTCG file.
- **Changelog and versioning:** what changed, what is deprecated, the replacement, and the removal date.
- **Contributing:** how to propose a change, what review it needs, and who decides.

## Keeping it true

- Generate whatever can be generated (token tables, props tables, live examples from the real components). Write by hand only the judgement: when to use it, content rules, and do and don't.
- Every page shows the version it describes.
- Publish an `llms.txt` and plain Markdown versions of the pages, so agents building with the system read the same rules people do.
