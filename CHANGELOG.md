# Changelog

Kosha follows [semantic versioning](https://semver.org). A skill updated upstream is a patch, a skill or layer added is a minor version, and a skill removed or renamed is a major version.

## Unreleased

## 1.0.0 (2026-11-28)

- First release: 12 skills in five layers, gathered from seven repos and pinned to their commits.
- `kosha` CLI with `list`, `info`, `add`, `update`, `remove` and `status`, for Claude Code (`~/.claude/skills`), Codex and other agents (`~/.agents/skills`), a project folder or any folder.
- Installs are copies with a `.kosha.json` marker. Links, folders kosha did not install and locally edited skills are left alone unless `--force` is given.
- Claude Code plugin manifest, so the repo also installs with `/plugin marketplace add blisse-code/kosha`.
- One build step writes the catalogue, the README tables, NOTICE, the plugin manifest and the animated diagrams; CI fails when any of them is stale.
- Weekly sync workflow that opens a pull request when an upstream skill changes, and a release workflow that publishes to GitHub and npm from a version tag.
