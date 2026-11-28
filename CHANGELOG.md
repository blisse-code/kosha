# Changelog

Kosha follows [semantic versioning](https://semver.org). A skill updated upstream is a patch, a skill or layer added is a minor version, and a skill removed or renamed is a major version.

## Unreleased

## 2.2.1 (2026-11-28)

- Fix: the palette, type-pair, brand-read, brand-weave and ds tools printed nothing when run through a symlinked folder (common for skills folders, and for macOS temp folders). They now compare real paths. A test runs every CLI through a symlink.

## 2.2.0 (2026-11-28)

- New: `color-palette`. Builds full role palettes, light and dark, from a style, a brand or a few colours:
  - OKLCH ramps that keep a brand colour exactly;
  - WCAG 2.2 checks, with APCA as guidance;
  - protan, deutan and tritan simulation;
  - CSS and DTCG output;
  - 62 sourced principles from 35 colour and type authorities.
- New: `type-pairing`. Pairs type from 2,258 families:
  - sources: Google Fonts, Fontshare, Fontsource, Adobe Fonts and commercial foundries, with each paid face mapped to free relatives;
  - script-aware stacks for Indic, CJK, Arabic and Thai;
  - modular and fluid scales;
  - brand fonts are kept and given companions.
- New: `design-system`. Plans, generates, documents and audits a design system for Figma, Framer or code:
  - ten product contexts and a 74-component catalogue mapped to WAI-ARIA patterns;
  - three-tier tokens (DTCG, CSS, Tailwind, Figma variables);
  - templates;
  - references drawn from 36 design systems, their gaps, and an AI workflow with human checkpoints.
- `design-styles`:
  - 23 more styles, for 272: Japanese, Chinese, Southeast Asian, Ottoman, Mesoamerican, Mexican, Brazilian and Ethiopian traditions;
  - a brand connector, `brand-read` and `brand-weave`, that reads a brand guide in any form and weaves it with a style (the brand keeps its colours, fonts and rules);
  - suggestions now recognise place names such as "Japanese" or "Mexican", and no longer misfire on generic words in a style's avoid list.
- The System layer now holds the design system and the harness; Think holds styles, palettes and type.
- Hardening after two independent reviews:
  - the brand reader caps file size and line length and reads CSS and tables in one pass, so hostile files no longer hang it;
  - palettes handle dark-first, one-colour and two-colour brands;
  - colour parsing is strict;
  - every CLI reports unexpected failures with a stable code;
  - design-system tokens are strict DTCG 2025.10 with rooted references, modes for dark and density, and a Figma script whose aliases always match their type.
- New brand files in `docs/brand/`: the Kosha mark, its construction rules and colourways.

## 2.1.1 (2026-11-28)

- `design-styles`: adds Indian modernist architecture (Chandigarh, Kahn's IIM Ahmedabad, Doshi, Correa, Laurie Baker), for 249 styles; `suggest` now reads domain words (fintech, meditation, museum and more) and favours styles from a place the brief names.

## 2.1.0 (2026-11-28)

- New: `design-styles`, an atlas of 248 design styles as a sourced knowledge graph (44 of them Indian traditions), each with origin, principles, signature moves, a step-by-step recipe, exclusions, starting colours, typefaces and proportions, relations and blend treatments, plus a method for choosing and blending styles and a read-only graph tool (`scripts/style-graph.mjs`) with tests.
- New: a directory edition of Kosha for the Claude plugin directory, published automatically to the `directory` branch, and a privacy policy.
- `motion-design`: the audit has a one-line-per-finding mode (`--brief`) and no longer reports the same rule twice on one line.

## 2.0.0 (2026-11-28)

Kosha now holds only skills used while running a project. This is a breaking change: some skills from 1.x are no longer included. If you installed them with kosha, `kosha status` lists them as "no longer in kosha" and `kosha remove <name>` removes them; nothing is deleted without that command.

- New: `motion-design`, a complete motion skill for web and native apps, with a read-only checker (`scripts/motion-audit.mjs`, 17 rules) and its own tests.
- New: `project-storytelling`, for kickoffs, readouts, sponsor pitches, bad news and project closes.
- New: `design-standard`, `research-standard`, `coding-standard`, `writing-standard`, `creative-standard`, `cinematic-image-craft`, `emotional-prompt-craft` and `headline-craft`.
- The third layer is now Think (research and design reasoning).
- The README diagrams redraw from the new catalogue; their motion plays once and stays under five seconds.
- Releases publish through npm trusted publishing, with no stored token.
- Added a security policy, a code of conduct, issue forms and a pull request checklist.

## 1.0.0 (2026-11-28)

- First release: 12 skills in five layers, gathered from seven repos and pinned to their commits.
- `kosha` CLI with `list`, `info`, `add`, `update`, `remove` and `status`, for Claude Code (`~/.claude/skills`), Codex and other agents (`~/.agents/skills`), a project folder or any folder.
- Installs are copies with a `.kosha.json` marker. Links, folders kosha did not install and locally edited skills are left alone unless `--force` is given.
- Claude Code plugin manifest, so the repo also installs with `/plugin marketplace add blisse-code/kosha`.
- One build step writes the catalogue, the README tables, NOTICE, the plugin manifest and the animated diagrams; CI fails when any of them is stale.
- Weekly sync workflow that opens a pull request when an upstream skill changes, and a release workflow that publishes to GitHub and npm from a version tag.
