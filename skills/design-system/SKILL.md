---
name: design-system
description: Plan, build, document, audit and evolve a design system in any tool (Figma, Framer or code), drawing on what the best consumer, enterprise and public-sector systems of the last two decades got right and wrong. Use when someone wants a design system, a component library, design tokens, a UI kit, theming or multi-brand support, dark mode across a product, component specs or docs, a Figma library, or asks "how should we structure our tokens?", "which components do we need?", "turn our brand guide into a system" or "audit our design system". Connects a brief, a product context, a brand guide and a design style into three-tier tokens (DTCG, CSS, Tailwind, Figma variables), a component inventory by context, spec pages bound to the tokens, build steps for Figma, Framer and React, documentation, governance and an AI-assisted workflow with human checkpoints. Works with design-styles, color-palette, type-pairing and motion-design. Read-only tool, no dependencies.
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Design system

A design system is a product that serves other products. Its job is to make good decisions cheap to repeat: the right colour, size, behaviour and words, everywhere, without a meeting. It fails in the same few ways everywhere:
- tokens that cannot retheme;
- components that cover parts but not patterns;
- docs that drift from code;
- accessibility promised but untested;
- no one owning change.

This skill is built to avoid those.

It gives the agent:
1. **A method**, from brief to governed system, below.
2. **A tool**, `scripts/ds.mjs`, that turns a brief, a product context, a brand and a style into a plan, a full token set, spec pages and an audit, exported for any tool.
3. **Knowledge** of how the best systems did it and where they fall short (`references/systems.md`, `references/gaps.md`), and how to build one with AI without losing control (`references/ai-workflow.md`).

## The non-negotiables

1. **The brand core wins, the style adapts, the context decides density.** Brand colours, fonts and rules stay exact (`brand-weave` in design-styles). The chosen style sets radius, elevation, type scale and motion character. The product context sets density, base size and the component inventory.
2. **Three token tiers.** Primitives hold values; semantic tokens name roles; component tokens reference roles. Components never hold raw values.
3. **Native and accessible first.** Every component follows its WAI-ARIA Authoring Practices pattern. Every token pair that carries text passes WCAG 2.2. Focus is always visible. Motion respects reduced-motion settings.
4. **One name per thing** across Figma, code and docs.
5. **Patterns, not only parts.** Forms, empty states, loading, errors, confirmation and undo, and search ship with the components.
6. **Generate what can be generated; write the judgement.** Tables, tokens and props come from the source. Usage, content and do and don't are written by people.
7. **Someone owns change.** Versioning, deprecation and contribution are decided before version 1.0.

## Workflow

### 1. Brief and context
Name the product, its users, the platforms, and the teams who will use the system. Then pick the context. `plan` works before a style is chosen; the palette and faces show as pending:

```
node scripts/ds.mjs contexts
node scripts/ds.mjs plan --brief "fintech app for first-time investors in India" --style nid-indian-graphic-design
```

`plan` picks the context from the brief (or `--context`). It prints every decision with its reason: density, base size and scale ratio, radius, elevation, motion bundle, faces and palette. It then lists the core, next and later components.

### 2. Direction
- With a brand guide: read it into `brand.json` (design-styles `references/brand-intake.md`).
- Run `brand-weave match`, then `weave` with a style.
- Without one: choose a style with `style-graph suggest`.

Pass `--brand brand.json` and `--style <id>` to every `ds` command.

### 3. Tokens
```
node scripts/ds.mjs tokens --brand brand.json --style japandi --context health --format dtcg > tokens.json
node scripts/ds.mjs audit tokens.json
```
Formats: `dtcg`, `css`, `tailwind`, `figma`. Colour can come from `--brand`, `--style` or `--colors "#hex,#hex,#hex"`. Override levers with `--density`, `--radius`, `--ratio`, `--elevation`, `--motion` or `--base`, and record why (`references/tokens.md`).

### 4. Components
`node scripts/ds.mjs spec <component> [inputs]` prints the spec page bound to the tokens:
- anatomy, variants and states;
- keyboard and ARIA pattern;
- content rules, tokens and build notes.

Build core components first (`references/components.md`).

### 5. Build
Follow `references/build-figma.md`, `references/build-framer.md` or `references/build-code.md`. Templates are in `templates/`:
- React components with stories;
- a Framer code component;
- a Figma variables script;
- a documentation page.

### 6. Document and govern
Docs follow `references/documentation.md`. Decide versioning, contribution and deprecation with `references/governance.md`. Publish Markdown and `llms.txt` versions, so agents read the same rules as people.

### 7. Audit and evolve
Run `ds audit` in CI. Keyboard-test and screen-reader-test every component (`references/accessibility.md`). Re-run `brand-weave` and `ds tokens` when the brand changes. The semantic tier absorbs it.

## Output: a design system plan

```
System: <name>, version <n>
Context: <context> (why)  Style: <style>  Brand: <brand or none>
Decisions: density, base size and ratio, radius, elevation, motion, faces, palette, each with its reason
Tokens: tiers, naming, modes (light and dark; compact, comfortable, spacious), formats delivered
Components: core / next / later, with patterns
Build: Figma | Framer | code steps and what was generated
Docs: site map and the generated parts
Governance: owner, versioning, contribution, deprecation
Accessibility: what the system guarantees, what product teams own, how it was tested
Gaps addressed: which known design-system failures this plan avoids, and how
```

## The tool

`scripts/ds.mjs` needs Node 18 or later. It reads its own `data/` and, when available beside it:
- `design-styles` (style axes and proportions);
- `color-palette` (colour roles, required for tokens);
- `type-pairing` (faces).

It writes only to stdout. No network.

| Command | Does |
|---|---|
| `plan --brief "..." [--context] [--style] [--brand]` | Decisions with reasons, palette, faces and the component inventory |
| `tokens [inputs] [--format dtcg\|css\|tailwind\|figma] [--mode] [--version] [levers]` | The three-tier token set as strict DTCG 2025.10, CSS, Tailwind or Figma variables |
| `spec <component> [inputs]` | A documentation page for one component, bound to the tokens |
| `components [--context <id>]` | The catalogue of 74 components, or one context's inventory |
| `contexts` | Ten product contexts and their defaults |
| `audit <tokens.json>` | Any DTCG file: shape, rooted references, cycles, tiers, raw values above primitives, mode locking, contrast in every mode, focus, motion, dark mode, sprawl |

Errors carry a code (`DS_E_ARG`, `DS_E_CONTEXT`, `DS_E_STYLE`, `DS_E_COMPONENT`, `DS_E_BRAND`, `DS_E_TOKENS`, `DS_E_SIBLING`, `DS_E_INPUT`), a message and what to do.

## Reference files

| File | Read when |
|---|---|
| `references/tokens.md` | Structuring, naming, exporting and theming tokens |
| `references/components.md` | Choosing the inventory, designing component APIs, patterns |
| `references/build-figma.md`, `build-framer.md`, `build-code.md` | Building in each tool |
| `references/documentation.md` | The docs site and keeping it true |
| `references/accessibility.md` | What the system guarantees and how to test it |
| `references/systems.md` | What 36 well-known systems do best, so you can borrow on purpose |
| `references/gaps.md` | Where design systems commonly fail, and what to do instead |
| `references/governance.md` | Ownership, versioning, contribution, deprecation, adoption |
| `references/ai-workflow.md` | Building and maintaining a system with AI, with the checkpoints a person owns |
