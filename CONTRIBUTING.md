# Contributing to kosha

Kosha gathers skills that each live in their own repo. Most changes to a skill belong in that repo; kosha picks them up at the next sync. Changes to the CLI, the build, the layers or the diagrams belong here.

## Setup

```sh
git clone https://github.com/blisse-code/kosha && cd kosha
npm test
```

There is nothing to install. Node 18.17 or later and git are all the scripts need.

## The files

| File | Who writes it |
| --- | --- |
| `kosha.json` | You. Layers, skills and where each skill comes from |
| `skills/<name>/` | `npm run sync` for upstream skills; you, for skills kept only in kosha |
| `kosha.lock.json` | `npm run sync`. The commit each upstream skill was copied from |
| `catalog.json`, `NOTICE`, `.claude-plugin/*.json`, `docs/*.svg`, the marked parts of `README.md` | `npm run build`. Never edit these by hand; the next build overwrites them and CI fails until they match |
| `docs/fonts/` | `npm run fonts`. Font subsets the diagrams embed, and the characters each one covers |
| `bin/`, `lib/`, `scripts/`, `tests/` | You |

## Add a skill

1. Add an entry under `skills` in `kosha.json`. `name` is the folder name and must match the `name` in the skill's front matter. `layer` is one of the layer ids. `source.path` is the folder inside the repo that holds `SKILL.md`, and `source.exclude` lists files or folders to leave out, relative to that folder.
2. Run `npm run sync -- <name>`, then `npm run build`.
3. Look at the layers picture in `docs/layers-light.svg` and the skill table in the README. If the build stops with `KOSHA_E_LAYOUT`, the name is too long for its layer; shorten it upstream.
4. Run `npm test` and `npm run slop`, then open a pull request. Note the change under `## Unreleased` in `CHANGELOG.md`.

A skill kept only in kosha has no `source`. Put its folder in `skills/<name>/` with a `SKILL.md` and a licence file, then build.

## Add a layer

Add an entry to `layers` with `id`, `label`, `sanskrit` (romanised), `devanagari`, `gloss` and `summary`, and move or add at least one skill into it. Order matters: the first layer is the outermost. When the Devanagari needs letters the embedded fonts lack, the build stops with `KOSHA_E_GLYPH`; run `npm run fonts` (it needs the network), then build again.

## Change the diagrams

The pictures are drawn by `lib/art.mjs` from the catalogue. Keep these rules when you change them:

- Every picture rests on its finished state. Motion only plays on top of it, and `prefers-reduced-motion` shows the finished picture with nothing hidden.
- Entrances run once. The only loop is the pulse on the two flow pictures.
- Two families, as recorded in `docs/type-pairing.md`. No new colours outside `THEME`.
- Text that people read sits in the mono face, so the layout code can measure it.

Check them in a browser at their finished state and while they move, in both light and dark, before you open the pull request.

## Release

See [Releases and versions](README.md#releases-and-versions). In short: write the notes under `## Unreleased`, run `npm version patch|minor|major`, then `git push --follow-tags`. The release workflow does the rest. It publishes through npm trusted publishing: the `kosha-skills` package on npm trusts `release.yml` in this repo, so no token is stored. A fork or a renamed workflow cannot publish.

## Errors

Every error the CLI or the scripts raise has a stable `KOSHA_E_*` code, a plain sentence and a next step. A new failure gets its own code; never reuse a generic one for a different cause.
