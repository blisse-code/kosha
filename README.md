<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/hero-dark.svg">
    <img src="docs/hero-light.svg" width="100%" alt="Kosha, कोश: a treasury, and a sheath that holds. Five nested layers drawn as rings that touch at the base: make, voice, proof, judgement and system.">
  </picture>
</p>

# Kosha

Kosha (कोश, *kośa*) is Sanskrit for a treasury, and for a sheath that holds something inside it. This one holds <!-- kosha:count:start -->12 skills in 5 layers<!-- kosha:count:end --> for designers and design leaders who work with AI agents. Each skill is a folder with a `SKILL.md` that Claude Code, Codex and other agents read and follow.

```sh
npx kosha-skills add --all
```

That copies every skill into `~/.claude/skills`. Start a new Claude Code session and each skill loads when a task calls for it.

[![CI](https://github.com/blisse-code/kosha/actions/workflows/ci.yml/badge.svg)](https://github.com/blisse-code/kosha/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/kosha-skills?color=8a5b12&label=npm)](https://www.npmjs.com/package/kosha-skills)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-5b5448)](LICENSE)

- [Install](#install)
- [The five layers](#the-five-layers)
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
npx kosha-skills add slop-guard            # one skill
npx kosha-skills add --layer proof         # a whole layer
npx kosha-skills add --all --agent all     # everything, for Claude Code and Codex
npx kosha-skills add bespoke --project     # into ./.claude/skills of the repo you are in
```

If you will use it often, install it once with `npm install -g kosha-skills` and type `kosha` instead.

Pick one way per machine. The plugin route keeps its own copy under Claude Code's plugin folder and names the skills `kosha:<skill>`, so the same skill installed both ways shows up twice.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/terminal-dark.svg">
  <img src="docs/terminal-light.svg" width="100%" alt="The output of npx kosha-skills list: the skills grouped under Make, Voice, Proof, Judgement and System, each with the first sentence of its description.">
</picture>

## The five layers

The Taittiriya Upanishad describes a person as five sheaths, each one inside the next: food, breath, mind, discernment and, at the centre, bliss. Kosha borrows that order for the work of a design leader with AI. On the outside is what you make. Inside it sits the voice it speaks in, then the record that proves your work, then the judgement that checks it, and at the centre the system that holds the rest.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/layers-dark.svg">
  <img src="docs/layers-light.svg" width="100%" alt="Five nested panels, one per layer, each listing its skills. Make holds presentation-design, geometric-logo-blueprint and linkedin-cover-copartner. Voice holds bespoke, leadership-storytelling and bespoke-cover-letter. Proof holds the four resume, case study and portfolio skills. Judgement holds slop-guard. System holds harness-atelier.">
</picture>

<!-- kosha:skills:start -->
#### Make · *annamaya*

For the artefact people see: slides, logo marks, profile covers.

| Skill | What it does |
| --- | --- |
| [`presentation-design`](skills/presentation-design/SKILL.md) | Generate exceptional, editorially-crafted presentation slides that break from AI-generated sameness. |
| [`geometric-logo-blueprint`](skills/geometric-logo-blueprint/SKILL.md) | Design, revise, or audit a logo mark on a geometric blueprint (construction grid, circles, triangles, halved angles) that anyone can rebuild without measuring, then prove it with measured tests and a variation tournament. |
| [`linkedin-cover-copartner`](skills/linkedin-cover-copartner/SKILL.md) | Co-design a LinkedIn profile cover / banner (1584x396) with the user as a creative partner, not a template machine. |

#### Voice · *prāṇamaya*

Keeps writing in a real person's voice.

| Skill | What it does |
| --- | --- |
| [`bespoke`](skills/bespoke/SKILL.md) | Act as Bespoke, a content refiner that builds writing from a specific person's real voice instead of generic prose. |
| [`leadership-storytelling`](skills/leadership-storytelling/SKILL.md) | Craft and rehearse the stories leaders tell, for career moments (interview story bank, "tell me about yourself", behavioral answers, portfolio panel talk tracks, career walking deck, 30-60-90 day plan, LinkedIn leadership POV posts) and for the job itself (vision story for a team, pitching design investment to executives, change or transformation narrative, delivering bad news, handling resistance). |
| [`bespoke-cover-letter`](skills/bespoke-cover-letter/SKILL.md) | Write a bespoke cover letter for a specific job posting, synthesizing 8 writing and positioning skills against the user's profile, resume, and case studies. |

#### Proof · *manomaya*

Turns a career into evidence: resumes, case studies, portfolios.

| Skill | What it does |
| --- | --- |
| [`leadership-resume-architect`](skills/leadership-resume-architect/SKILL.md) | Build or rewrite a leadership-level resume or CV (Lead, Principal, Staff, Manager, Director, Head, VP, or Chief of UX, Design, Experience, Product Design, or any leadership role) that proves scope, people leadership, business impact, and judgment instead of listing duties. |
| [`tailored-resume-generator`](skills/tailored-resume-generator/SKILL.md) | Analyzes a job description and tailors the user's resume or CV to it, maximizing ATS match and human-scan impact without inventing experience or metrics. |
| [`ux-leadership-case-study`](skills/ux-leadership-case-study/SKILL.md) | Write UX and design leadership case studies that prove how the user led (decisions, trade-offs, alignment, team and org building, business impact) rather than what screens they made. |
| [`principal-head-experience-ai-portfolio-architect`](skills/principal-head-experience-ai-portfolio-architect/SKILL.md) | Build portfolios for Principal Designer, Head of Experience Design, and Senior AI Consultant roles at frontier AI companies. |

#### Judgement · *vijñānamaya*

Checks AI-made work before anyone else sees it.

| Skill | What it does |
| --- | --- |
| [`slop-guard`](skills/slop-guard/SKILL.md) | Anti-slop rules for any AI-made work, split by context (websites, app and dashboard UI, decks, documents and reports, social and marketing copy, imagery, and code in JavaScript, TypeScript and Python), with a checker (check-slop.mjs) that needs no dependencies and a done checklist. |

#### System · *ānandamaya*

Builds the harness the other layers run inside.

| Skill | What it does |
| --- | --- |
| [`harness-atelier`](skills/harness-atelier/SKILL.md) | Build a complete, working AI harness for a designer or design team from scratch. |
<!-- kosha:skills:end -->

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
| `presentation-design` | [blisse-code/presentation-design-skill](https://github.com/blisse-code/presentation-design-skill) | `53224b1` | MIT |
| `geometric-logo-blueprint` | [blisse-code/geometric-logo-blueprint](https://github.com/blisse-code/geometric-logo-blueprint) | `e6b16bf` | MIT |
| `linkedin-cover-copartner` | [blisse-code/awesome-linkedin-cover-design-skill](https://github.com/blisse-code/awesome-linkedin-cover-design-skill) | `569ca2f` | MIT |
| `bespoke` | [blisse-code/bespoke](https://github.com/blisse-code/bespoke) | `92edcd7` | MIT |
| `leadership-storytelling` | [blisse-code/leadership-career-skills](https://github.com/blisse-code/leadership-career-skills) | `4b6ff8f` | MIT |
| `bespoke-cover-letter` | [blisse-code/leadership-career-skills](https://github.com/blisse-code/leadership-career-skills) | `4b6ff8f` | MIT |
| `leadership-resume-architect` | [blisse-code/leadership-career-skills](https://github.com/blisse-code/leadership-career-skills) | `4b6ff8f` | MIT |
| `tailored-resume-generator` | [blisse-code/leadership-career-skills](https://github.com/blisse-code/leadership-career-skills) | `4b6ff8f` | MIT |
| `ux-leadership-case-study` | [blisse-code/leadership-career-skills](https://github.com/blisse-code/leadership-career-skills) | `4b6ff8f` | MIT |
| `principal-head-experience-ai-portfolio-architect` | [blisse-code/leadership-career-skills](https://github.com/blisse-code/leadership-career-skills) | `4b6ff8f` | MIT |
| `slop-guard` | [blisse-code/slop-guard](https://github.com/blisse-code/slop-guard) | `6c7fd42` | Apache-2.0 |
| `harness-atelier` | [blisse-code/harness-atelier](https://github.com/blisse-code/harness-atelier) | `910a5fa` | MIT |
<!-- kosha:provenance:end -->

## Licence

The kosha CLI, scripts and packaging are under the [MIT licence](LICENSE). Each skill keeps its own licence file inside its folder; [NOTICE](NOTICE) lists them. The diagrams embed subsets of Tiro Devanagari Sanskrit and JetBrains Mono under the SIL Open Font License, included in [`docs/fonts`](docs/fonts).

Made by [Chiranjeet Banerjee](https://github.com/blisse-code) at Blisse Code.
