# Changelog

Kosha follows [semantic versioning](https://semver.org). A skill updated upstream is a patch, a skill or layer added is a minor version, and a skill removed or renamed is a major version.

## Unreleased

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
