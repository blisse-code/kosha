# Components

## Choosing the inventory

Start from the product context, not from a list of every component that exists. `ds plan` gives three tiers:
- **core:** build first;
- **next:** build once the core is in use;
- **later:** build only when a real screen needs it.

Each context is in `data/contexts.json`: SaaS, enterprise and data, finance, e-commerce, health, editorial, marketing sites, consumer mobile, government services and developer tools.

A component earns a place in the system when three screens need it, or when it carries risk that one team should own (dialogs, forms, data tables, anything about money or consent).

## What every component spec holds

`ds spec <component>` prints one page from `data/components.json`, bound to the system's tokens. The fields:
- purpose;
- other names it goes by;
- do and don't;
- anatomy;
- variants;
- states;
- accessibility (role, keyboard, and the WAI-ARIA pattern);
- content rules;
- tokens;
- related components;
- build notes.

The documentation template is `templates/docs/component-page.md`.

## Designing a component API

- **Native first.** A `<button>`, `<dialog>`, `<details>` or `<select>` brings keyboard and screen-reader behaviour for free. Add ARIA only where no native element carries the pattern.
- **Variants are a small, closed set.** For example `primary`, `secondary`, `tertiary` and `destructive`. Five boolean props that combine into thirty-two looks is not a variant set.
- **Composition for structure, props for style.** A card takes children or slots (`media`, `header`, `actions`); it does not take `title`, `subtitle`, `image`, `footerLeft`, and so on.
- **States are designed, not left to chance.** Every interactive component needs rest, hover, focus-visible, active, disabled, plus loading, error, empty and read-only where they apply. Each one needs a story or a Figma variant.
- **Same names everywhere.** Use one name per thing across Figma, code and docs. When Figma calls a property `Type` and code calls it `variant`, every handoff pays for it.
- **Headless and styled.** Behaviour can come from a headless library (Radix Primitives, React Aria, Ark UI, Headless UI) and style from your tokens. That separates the hardest accessibility work from the brand.

## Patterns, not only parts

A system that only ships parts leaves every team to solve the same problems on their own:
- forms (labels, hints, validation, the error summary);
- empty states;
- loading;
- confirmation and undo;
- search and filters;
- notifications.

Write these as patterns that name the components they combine.
