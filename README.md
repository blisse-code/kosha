<!-- kosha:hero:start -->
<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/hero-dark.svg">
  <img src="docs/hero-light.svg" width="100%" alt="Kosha, कोश: a treasury, and a sheath that holds. 19 agent skills in 5 nested layers drawn as rings that touch at the base: make, voice, think, judgement, system.">
</picture>
</p>
<!-- kosha:hero:end -->

# Kosha: agent skills for running real design projects with AI

Kosha (कोश, *kośa*) is Sanskrit for a treasury, and for a sheath that holds something inside it. This one holds <!-- kosha:count:start -->19 skills in 5 layers<!-- kosha:count:end --> that Claude Code, Codex and other AI agents use while doing project work: design styles, motion design, slides, logo marks, image direction, project storytelling, research, design reasoning, writing, quality gates and the harness that runs it all. Each skill is a folder with a `SKILL.md` the agent reads and follows, written to a senior practitioner's standard and checked before it ships.

```sh
npx kosha-skills add --all
```

That copies every skill into `~/.claude/skills`. Start a new Claude Code session and each skill loads when a task calls for it. No dependencies, no network calls after download, and nothing you already have is overwritten.

[![CI](https://github.com/blisse-code/kosha/actions/workflows/ci.yml/badge.svg)](https://github.com/blisse-code/kosha/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/kosha-skills?color=8a5b12&label=npm)](https://www.npmjs.com/package/kosha-skills)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-5b5448)](LICENSE)

<p align="center">
  <a href="docs/motion-audit.gif"><img src="docs/motion-audit-poster.png" width="100%" alt="A terminal: npx kosha-skills add motion-design, then the motion audit finds 20 problems in a sample site (missing reduced-motion support, a flash risk, layout animation and more). After the fixes the same audit reports 0 findings. Select to watch the 20-second run."></a>
  <br><sub>Select the image to watch the 20-second run: install, audit, fix, audit again.</sub>
</p>

## A project, run with Kosha

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/harness-dark.svg">
  <img src="docs/harness-light.svg" width="100%" alt="A brief (landing page, pitch deck and launch film for a fintech app for first-time investors in India) flows through four steps inside a harness-atelier loop. Think: design-styles picks a Swiss anchor with an Indian signage accent, research-standard checks evidence. Make: motion-design and presentation-design. Voice: project-storytelling and writing-standard. Judgement: slop-guard and coding-standard. Three outputs ship with slop-guard, motion-audit and accessibility checks passing.">
</picture>

Skills load only when the work calls for them, so every skill can sit installed while the agent pulls in two or three at a time. In a harness built with `harness-atelier`, the same skills run inside a loop of plan, make, check and ship, with slop-guard and the motion audit as the gate before anything goes out.

- [A project, run with Kosha](#a-project-run-with-kosha)
- [Install](#install)
- [The five layers](#the-five-layers)
- [Featured: design-styles](#featured-design-styles)
- [Featured: from a brand guide to a design system](#featured-from-a-brand-guide-to-a-design-system)
- [Featured: motion-design](#featured-motion-design)
- [How it works](#how-it-works)
- [Commands](#commands)
- [Adding a skill](#adding-a-skill)
- [Releases and versions](#releases-and-versions)
- [Where each skill comes from](#where-each-skill-comes-from)
- [Licence](#licence)

## Install

You need Node 18.17 or later. Kosha has no dependencies, so `npx` fetches one small package and nothing else.

| You use | Run |
| --- | --- |
| npm, for any agent | `npx kosha-skills add <skill>` |
| Claude Code plugins | `/plugin marketplace add blisse-code/kosha`, then `/plugin install kosha@kosha` |
| GitHub, without the npm registry | `npx github:blisse-code/kosha add <skill>` |

The common cases:

```sh
npx kosha-skills list                      # every skill, grouped by layer
npx kosha-skills add motion-design         # one skill
npx kosha-skills add --layer think         # a whole layer
npx kosha-skills add --all --agent all     # everything, for Claude Code and Codex
npx kosha-skills add bespoke --project     # into ./.claude/skills of the repo you are in
```

If you will use it often, install it once with `npm install -g kosha-skills` and type `kosha` instead.

Pick one way per machine. The plugin route keeps its own copy under Claude Code's plugin folder and names the skills `kosha:<skill>`, so the same skill installed both ways shows up twice.

<!-- kosha:terminal:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/terminal-dark.svg">
  <img src="docs/terminal-light.svg" width="100%" alt="The output of npx kosha-skills list: 19 skills grouped under Make, Voice, Think, Judgement, System, each with the first sentence of its description.">
</picture>
<!-- kosha:terminal:end -->

## The five layers

The Taittiriya Upanishad describes a person as five sheaths, each one inside the next: food, breath, mind, discernment and, at the centre, bliss. Kosha borrows that order for running a project with AI. On the outside is what you make. Inside it sits the voice it speaks in, then the thinking that shapes it, then the judgement that checks it, and at the centre the system that holds the rest.

<!-- kosha:layers:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/layers-dark.svg">
  <img src="docs/layers-light.svg" width="100%" alt="5 nested panels, one per layer, each listing its skills. Make holds motion-design, presentation-design, geometric-logo-blueprint, cinematic-image-craft, emotional-prompt-craft, creative-standard. Voice holds bespoke, project-storytelling, headline-craft, writing-standard. Think holds design-styles, color-palette, type-pairing, research-standard, design-standard. Judgement holds slop-guard, coding-standard. System holds design-system, harness-atelier.">
</picture>
<!-- kosha:layers:end -->

<!-- kosha:skills:start -->
#### Make · *annamaya*

For what people see: motion, slides, logo marks, images and the creative bar they are held to.

| Skill | What it does |
| --- | --- |
| [`motion-design`](skills/motion-design/SKILL.md) | Design, build, review and fix motion in web and app interfaces, from a single button press to a full motion system. |
| [`presentation-design`](skills/presentation-design/SKILL.md) | Generate exceptional, editorially-crafted presentation slides that break from AI-generated sameness. |
| [`geometric-logo-blueprint`](skills/geometric-logo-blueprint/SKILL.md) | Design, revise, or audit a logo mark on a geometric blueprint (construction grid, circles, triangles, halved angles) that anyone can rebuild without measuring, then prove it with measured tests and a variation tournament. |
| [`cinematic-image-craft`](skills/cinematic-image-craft/SKILL.md) | Transform any text-to-image prompt into an award-worthy, scroll-stopping, cinematically composed version. |
| [`emotional-prompt-craft`](skills/emotional-prompt-craft/SKILL.md) | Transform any text-to-image or text-to-video prompt into an emotionally resonant version that evokes deep viewer connection. |
| [`creative-standard`](skills/creative-standard/SKILL.md) | Enforce a senior-practitioner bar for creative craft on any creative deliverable including image prompts, video prompts, cinematic direction, brand content, campaign concepts, storytelling, naming, scripts, and art direction. |

#### Voice · *prāṇamaya*

Keeps writing in a real person's voice.

| Skill | What it does |
| --- | --- |
| [`bespoke`](skills/bespoke/SKILL.md) | Act as Bespoke, a content refiner that builds writing from a specific person's real voice instead of generic prose. |
| [`project-storytelling`](skills/project-storytelling/SKILL.md) | Shape the stories a project runs on, from the real evidence of the work. |
| [`headline-craft`](skills/headline-craft/SKILL.md) | Write headlines, taglines, hook lines, subject lines, and opening lines that sound like an interesting human said them, not a brand or algorithm. |
| [`writing-standard`](skills/writing-standard/SKILL.md) | Enforce a senior-practitioner bar for writing quality on any prose output. |

#### Think · *manomaya*

Research that holds up, design reasoning before any screen, and an atlas of styles, palettes and type pairings to choose from, woven with any brand guide.

| Skill | What it does |
| --- | --- |
| [`design-styles`](skills/design-styles/SKILL.md) | Choose, blend and apply visual styles with taste for any design or creative work, from a sourced knowledge graph of 270+ styles: history, movements, digital UI, lifestyle aesthetics, Indian roots (Madhubani, Warli, Kalamkari, Indo-Saracenic, Indian modernism) and world traditions (kintsugi, Rinpa, shodō, Chinese calligraphy, Iznik, Mexican muralism and more). |
| [`color-palette`](skills/color-palette/SKILL.md) | Build, check and hand off colour palettes for any interface, brand, illustration, deck or print work, from a design style, a brand guide or a few colours. |
| [`type-pairing`](skills/type-pairing/SKILL.md) | Choose and justify typefaces for any design work, from a merged library of about 2,250 families (Google Fonts, Fontshare, Fontsource, Adobe Fonts, foundries) with curated classes, scripts, weights, axes and licences. |
| [`research-standard`](skills/research-standard/SKILL.md) | Enforce a senior-practitioner bar for analytical rigor on any research, analysis, or insight-gathering task. |
| [`design-standard`](skills/design-standard/SKILL.md) | Enforce a senior-practitioner bar for design judgment on any UX, UI, product design, or design-strategy task. |

#### Judgement · *vijñānamaya*

Checks AI-made work, and the code behind it, before anyone else sees it.

| Skill | What it does |
| --- | --- |
| [`slop-guard`](skills/slop-guard/SKILL.md) | Anti-slop rules for any AI-made work, split by context (websites, app and dashboard UI, decks, documents and reports, social and marketing copy, imagery, and code in JavaScript, TypeScript and Python), with a checker (check-slop.mjs) that needs no dependencies and a done checklist. |
| [`coding-standard`](skills/coding-standard/SKILL.md) | Enforce a senior-practitioner bar for engineering discipline on any coding task. |

#### System · *ānandamaya*

Builds what the other layers run inside: the design system and the harness.

| Skill | What it does |
| --- | --- |
| [`design-system`](skills/design-system/SKILL.md) | Plan, build, document, audit and evolve a design system in any tool (Figma, Framer or code), drawing on what the best consumer, enterprise and public-sector systems of the last two decades got right and wrong. |
| [`harness-atelier`](skills/harness-atelier/SKILL.md) | Build a complete, working AI harness for a designer or design team from scratch. |
<!-- kosha:skills:end -->

## Featured: design-styles

`design-styles` gives an agent the taste to choose a visual style for a purpose, blend styles with control, and make work in them without pastiche.

- **An atlas of 272 styles in eight families:** historic, modern movements, postwar and postmodern, digital and interface, lifestyle and internet aesthetics, techniques and type, 42 world traditions (Japan's kintsugi, shibori, kamon, Rinpa, shodō and postwar graphic design; Chinese calligraphy and seal carving; Lai Thai, wayang kulit, Khmer and Vietnamese lacquer; Iznik, tezhip and ebru; Mexican muralism, Mesoamerican glyphs, Brazilian modernism and Ethiopian manuscripts, among others), and 45 Indian traditions (Mughal, Rajput and Pahari miniature, Madhubani, Warli, Gond, Kalamkari, Ajrakh, Pichwai, Indo-Saracenic, Indian modernism in art and architecture, truck art, NID-era identities and more).
- **Each style as a recipe:** its origin (places, people, institutions, works to study), principles, signature moves, how to make it step by step, what it never does, starting colours with contrast checked, typefaces with free alternatives, proportions, prompt terms, clichés, accessibility risks, a note on respectful use, and at least two authoritative sources.
- **A knowledge graph:** influences, kinship, contrasts and good blends, each blend with what each style supplies, the treatment and a ratio.
- **A method:** read the brief, shortlist by purpose, mood and seven position axes, choose an anchor, an accent and a seasoning, translate the blend into type, colour, layout, imagery, motion and copy, then critique it against a taste rubric and a cultural-respect check.
- **A tool:** `scripts/style-graph.mjs` searches the atlas, shows a style, finds the chain between two styles, scores a blend and prints the anchor's recipe, and shortlists styles for a brief. No dependencies.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/blend-dark.svg">
  <img src="docs/blend-light.svg" width="100%" alt="A blend drawn from the atlas: Swiss International as anchor (70%, structure) with its white, black, red, grey and blue swatches and Archivo; Indian hand-painted signage as accent (20%, surface) with yellow, black, red, green and blue enamel colours and Yatra One; Kolam as seasoning (10%) with its swatches and Tiro Tamil. The graph tool scores the blend 54 out of 100, with structure from Swiss and surface from signage.">
</picture>

```sh
npx kosha-skills add design-styles
node ~/.claude/skills/design-styles/scripts/style-graph.mjs suggest --for "fintech app for first-time investors" --mood trustworthy,clear --axes ornament=2
node ~/.claude/skills/design-styles/scripts/style-graph.mjs blend swiss-international madhubani
```

## Featured: from a brand guide to a design system

Four skills work as one chain. Each also works alone.

1. **Read the brand.** `design-styles` reads a brand guide in whatever form it arrives into one `brand.json`:
   - read directly: design tokens, CSS, Markdown, a spreadsheet export, HTML, SVG, a Figma variables export;
   - read by the agent: PDF brand books, slides, images, Google Docs, live websites and Figma files.
2. **Weave it with a style.** `brand-weave` ranks the styles the brand already sits near. For the one you choose, it keeps the brand's colours, fonts and rules exactly, and lets the style decide structure, layout, texture, motion and how colour and type are spent.
3. **Colour.** `color-palette` turns the brand or style into a full role palette in light and dark:
   - ground, ink, muted, lines, an accent for text, for UI and for buttons, and four signal colours;
   - every pair checked against WCAG 2.2 (with APCA as guidance) and simulated for three kinds of colour blindness;
   - CSS and design-token output.
4. **Type.** `type-pairing` pairs faces from 2,258 families:
   - free sources: Google Fonts, Fontshare, Fontsource;
   - paid: Adobe Fonts and commercial foundries, each paid face with its closest free relatives;
   - scripts: Latin, Devanagari and other Indic scripts, CJK, Arabic and Thai;
   - it never replaces a brand's own font, only finds its partners.
5. **The system.** `design-system` makes the plan, the tokens and the documentation:
   - **context:** picks one of ten product contexts, from fintech to government services to editorial;
   - **parameters:** sets density, radius, type scale, elevation and motion from the style's own character, and says why;
   - **tokens:** writes three-tier tokens as DTCG, CSS, Tailwind or Figma variables;
   - **components:** specs 74 components to the WAI-ARIA patterns;
   - **builds and docs:** has build steps for Figma, Framer and React, plus governance and an AI workflow with the checkpoints a person keeps;
   - **lessons:** learns from 36 design systems, including what they get wrong.

```sh
npx kosha-skills add design-styles color-palette type-pairing design-system
node ~/.claude/skills/design-styles/scripts/brand-read.mjs tokens.json brand.css guide.md > brand.json
node ~/.claude/skills/design-styles/scripts/brand-weave.mjs weave brand.json japandi
node ~/.claude/skills/design-system/scripts/ds.mjs tokens --brand brand.json --style japandi --context health --format css
```

## Featured: motion-design

`motion-design` gives an agent the judgement of a senior motion designer and the discipline of a front-end engineer, for web and native apps.

- **A brief before code:** a one-line motion thesis, a personality bundle (precise, calm, lively or expressive), the ranked moments that earn motion, and the list of things that stay still.
- **A token system:** durations, curves, springs and stagger as CSS custom properties and W3C design tokens, with spring conversions between duration-and-bounce and stiffness-and-damping.
- **Fifteen pattern families:** feedback, hover, focus, disclosure, overlays, navigation, lists, loading, errors, success, scroll, text, charts, brand moments and ambient motion, each with numbers and a reduced-motion version.
- **The modern platform:** View Transitions, scroll-driven animations, `@starting-style`, FLIP, WAAPI, Motion and GSAP, SwiftUI, UIKit and Jetpack Compose, gestures with velocity handoff, rubber-banding and haptics.
- **Accessibility mapped to WCAG 2.2:** reduced motion that replaces rather than removes, vestibular triggers, flashing, pause controls, focus and announcements during transitions.
- **Performance and review:** property costs, 120 Hz frame budgets, INP, a table of named failure shapes, a symptom table, and test recipes.
- **A checker:** `scripts/motion-audit.mjs` reads CSS, HTML, JS, TS, JSX, Vue and Svelte, finds 17 kinds of motion defect with file and line, and changes nothing. No dependencies.

```sh
npx kosha-skills add motion-design
node ~/.claude/skills/motion-design/scripts/motion-audit.mjs src/
```

The README pictures follow it too: every animation here plays once, finishes within five seconds, and rests on its final frame for anyone who has asked their system for reduced motion.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/install-dark.svg">
  <img src="docs/install-light.svg" width="100%" alt="Four cards on a line. You run npx kosha-skills add slop-guard. Kosha looks it up in catalog.json and reads its layer, licence, commit and hash. Kosha copies the folder into ~/.claude/skills with a .kosha.json marker. Your agent reads the skill's description and opens SKILL.md when a task matches.">
</picture>

1. **The catalogue travels with the package.** `catalog.json` lists every skill with its layer, licence, the upstream commit it was copied from and a hash of its files. Once `npx` has the package, kosha needs no network.
2. **`add` copies the folder.** It never links into the `npx` cache, which your system clears. Next to `SKILL.md` it writes `.kosha.json`, a small record of what it installed and that hash.
3. **The agent does the rest.** Claude Code reads the name and description of every installed skill when a session starts, and opens a skill's `SKILL.md` only when your task matches it. Codex reads `~/.agents/skills` and `.agents/skills` the same way ([Codex docs](https://developers.openai.com/codex/skills)).
4. **`update` reinstalls only what changed.** It compares the hash in each marker with the catalogue. `status` shows which skills are current, which have an update and which you edited.

Kosha leaves alone anything it did not make:

| It finds | Without `--force` | With `--force` |
| --- | --- | --- |
| A symbolic link, such as one to your own working copy | Leaves it and says where it points | Replaces the link with a copy. The folder it pointed to is never touched |
| A skills folder that is itself a link | Writes nothing there | Writes into the folder the link points to |
| A folder of that name that kosha did not install | Leaves it | Moves it to `.kosha-backups/<name>-<time>` beside the skills folder, where no agent loads it, then installs |
| A kosha skill you edited after installing | Leaves your edits | Overwrites them |
| Anything without a `.kosha.json` marker, on `remove` | Leaves it | Leaves it |

Every failure prints a stable code with a plain description and what to do next, and exits with 1 (2 for a usage mistake). Add `--json` to `list`, `info` or `status` for machine-readable output.

| Code | Means |
| --- | --- |
| `KOSHA_E_UNKNOWN_SKILL` | No skill by that name; the message suggests the closest names |
| `KOSHA_E_UNKNOWN_LAYER` | No layer by that id |
| `KOSHA_E_TARGET_IS_LINK` | The destination is a symbolic link |
| `KOSHA_E_NOT_KOSHA` | The destination exists and kosha did not install it |
| `KOSHA_E_LOCAL_CHANGES` | The installed skill was edited after kosha put it there |
| `KOSHA_E_TARGET_IS_FILE` | A plain file sits where the skill folder would go |
| `KOSHA_E_TARGET_PARENT_LINK` | The skills folder, or the folder above it, is a link |
| `KOSHA_E_WRITE` | The system refused a write; whatever was there before is still in place |
| `KOSHA_E_USAGE` | An unknown command or option, or a missing value |

## Commands

| Command | What it does |
| --- | --- |
| `kosha list [--layer <id>] [--json]` | Every skill grouped by layer, marked when installed |
| `kosha info <skill> [--json]` | One skill's description, layer, licence, source commit, size and where it would go |
| `kosha add <skill...>` | Install skills by name |
| `kosha add --layer <id>` / `--all` | Install a whole layer, or every skill |
| `kosha update [skill...]` | Bring installed skills up to this version of the catalogue |
| `kosha remove <skill...>` / `--all` | Delete skills kosha installed |
| `kosha status [--json]` | What is installed and whether it is current |

Where skills go, for `add`, `update`, `remove`, `status` and `list`:

| Option | Folder |
| --- | --- |
| `--agent claude` (the default) | `~/.claude/skills`, read by Claude Code |
| `--agent agents` | `~/.agents/skills`, read by Codex and other agents that use that folder |
| `--agent all` | Both |
| `--project` | The same folders under the current directory, so the skills travel with that repo |
| `--dir <path>` | Exactly this folder, for any other agent |

`--dry-run` says what would change and changes nothing.

## Adding a skill

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/maintain-dark.svg">
  <img src="docs/maintain-light.svg" width="100%" alt="Five cards on a line: add an entry to kosha.json, npm run sync, npm run build, npm run check in CI, then npm version minor and push the tag to release. A dashed arrow returns from Release to Sync: every Monday a workflow syncs again and opens a pull request when an upstream skill has changed.">
</picture>

`kosha.json` is the only file you edit by hand. Everything else follows from it.

1. **Add an entry** to `skills` in `kosha.json` with the skill's name, its layer, and where it lives:

   ```json
   { "name": "my-skill", "layer": "make", "source": { "repo": "you/repo", "path": ".", "ref": "main" } }
   ```

   `path` is the folder inside the repo that holds `SKILL.md`. Add `"exclude": ["README.md"]` for files the skill does not need. For a skill that lives only in kosha, leave out `source` and put the folder in `skills/my-skill/` yourself.
2. **`npm run sync -- my-skill`** copies the folder from GitHub, pins the commit in `kosha.lock.json`, and copies the repo's licence into the folder when the skill sits deeper in the repo.
3. **`npm run build`** writes `catalog.json`, the skill tables and source list in this README, `NOTICE`, the Claude Code plugin manifest and every picture on this page. The layers picture redraws itself with the new skill.
4. **Open a pull request.** CI runs `npm run check`, which fails when any generated file is out of date, the tests on Node 18, 20 and 22 on Linux, macOS and Windows, `claude plugin validate`, and slop-guard over this README.

The build refuses a skill when its folder name, `kosha.json` entry and `SKILL.md` front matter disagree on the name, when the description is missing, when there is no licence, or when the folder holds a symbolic link. It also refuses a folder in `skills/` that `kosha.json` does not list, and a layer with no skills.

A new layer is one more entry in `layers` with an `id`, `label`, `sanskrit`, `devanagari`, `gloss` and `summary`. If its Devanagari uses letters the diagrams have not needed before, the build stops and asks you to run `npm run fonts`, which fetches font subsets that include them.

More detail is in [CONTRIBUTING.md](CONTRIBUTING.md).

## Releases and versions

Kosha follows [semantic versioning](https://semver.org) for what a person installs:

| Change | Version |
| --- | --- |
| A skill's content updated upstream | Patch, 1.0.x |
| A skill or a layer added | Minor, 1.x.0 |
| A skill removed or renamed, or a command changed in a way that breaks a script | Major, x.0.0 |

To release, write the changes under `## Unreleased` in `CHANGELOG.md`, then:

```sh
npm version minor          # checks, rebuilds, dates the changelog, commits and tags
git push --follow-tags
```

The release workflow checks that the tag matches `package.json`, runs everything CI runs, creates the GitHub release from that changelog section and publishes to npm through npm's trusted publishing, so no token is stored anywhere and every version carries a provenance record of the build that made it.

Every Monday the sync workflow copies each upstream skill again. When one has changed, it rebuilds and opens a pull request, so an update upstream reaches kosha after one review.

## Where each skill comes from

Each skill keeps its own repo, and that is where its work happens. Kosha copies a pinned commit of it.

<!-- kosha:provenance:start -->
| Skill | Upstream | Commit | Licence |
| --- | --- | --- | --- |
| `motion-design` | kept in kosha | - | MIT |
| `presentation-design` | [blisse-code/presentation-design-skill](https://github.com/blisse-code/presentation-design-skill) | `4e598ec` | MIT |
| `geometric-logo-blueprint` | [blisse-code/geometric-logo-blueprint](https://github.com/blisse-code/geometric-logo-blueprint) | `0c585ed` | MIT |
| `cinematic-image-craft` | kept in kosha | - | MIT |
| `emotional-prompt-craft` | kept in kosha | - | MIT |
| `creative-standard` | kept in kosha | - | MIT |
| `bespoke` | [blisse-code/bespoke](https://github.com/blisse-code/bespoke) | `c7f36e1` | MIT |
| `project-storytelling` | kept in kosha | - | MIT |
| `headline-craft` | kept in kosha | - | MIT |
| `writing-standard` | kept in kosha | - | MIT |
| `design-styles` | kept in kosha | - | MIT |
| `color-palette` | kept in kosha | - | MIT |
| `type-pairing` | kept in kosha | - | MIT |
| `research-standard` | kept in kosha | - | MIT |
| `design-standard` | kept in kosha | - | MIT |
| `slop-guard` | [blisse-code/slop-guard](https://github.com/blisse-code/slop-guard) | `6e5d6db` | Apache-2.0 |
| `coding-standard` | kept in kosha | - | MIT |
| `design-system` | kept in kosha | - | MIT |
| `harness-atelier` | [blisse-code/harness-atelier](https://github.com/blisse-code/harness-atelier) | `7f5bbee` | MIT |
<!-- kosha:provenance:end -->

## Licence

The kosha CLI, scripts and packaging are under the [MIT licence](LICENSE). Each skill keeps its own licence file inside its folder; [NOTICE](NOTICE) lists them. The diagrams embed subsets of Tiro Devanagari Sanskrit and JetBrains Mono under the SIL Open Font License, included in [`docs/fonts`](docs/fonts).

Made by [Chiranjeet Banerjee](https://github.com/blisse-code) at Blisse Code.
