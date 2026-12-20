---
name: harness-atelier
description: "Plan a complete AI harness for a designer or design team: interview them about how they actually work, map the harness (pipeline, owners, guides and sensors, approvals, confidentiality) and write the plan and its config where they say. It plans only; it never edits configuration files, adds automatic checks, runs git or starts background loops. Use whenever a design lead, studio or agency, freelancer or in-house product designer wants Claude set up around their design or research process, asks for a \"harness\", \"AI workflow\", \"agent setup\", \"project instructions file for my team\", \"design ops with AI\", \"a project template for design work\", or wants every session to follow their process and leave reusable output behind, even if they never say \"harness\"."
---

> Some files this skill names are not included in this plugin. Read `INCLUDED.md` first.


# Harness Atelier

A harness is everything around the model that makes it reliable for one kind of work: what it reads first, what it may and may not do, where it writes, how its output is checked, and how the setup improves after each mistake. Most of the quality gap between a good AI session and a bad one comes from the harness, not the model. Designers feel this as "it was great yesterday and forgot everything today", "it invents spacing values", "feedback got lost between the meeting and the file".

This skill builds that harness for one designer or team, fitted to how they really work, and stops at a plan the person signs off: the parts below, mapped to their work, with a config to build from.

## What gets built: seven parts in two tiers

Every harness gets the **Core** parts. The **add-ons** join only when the work calls for them, at the start (the interview picks the tier) or later, when the harness's own check reports a growth signal. Nothing a harness can have is forced on every project.

| Part | Tier | Job | Generated as |
|---|---|---|---|
| **Rails** | Core | Keep output inside what's allowed: tokens, components, patterns, user constraints, confidentiality | `system/`, `context/ux-context.md`, `.harness/confidential.txt`, a write-time guard |
| **Memory** | Core | Hold the truth between sessions and people | the project map file (a short map), `context/`, `docs/decisions.md`, `records/handovers.md` |
| **Moves** | Core | The workflow itself | stage table in the project map file, 8 workflow skills, evaluator and reconciler roles, automatic checks |
| **Checks** | Core | Catch problems before a person reviews, and prove the harness itself still works | deterministic sensors (`scripts/harness_check.py`), a gate run by a separate evaluator, and evals of the harness (`evals/`, the `evals` skill): script tests, behaviour cases run in a throwaway copy, seeded-gate and flow checks |
| **Learning** | Core | Turn every miss into a permanent fix | `docs/evolution.md` (failure register, rituals), decisions log, past-work index; every logged miss also becomes an eval case |
| **Automation** | Add-on: a team of 3 or more, or a project longer than about 8 weeks | Run the work and improve the harness without a session open | an orchestration loop (every open task routed: person's work → a request; the rest → fresh worker, independent checks and judge, retry on evidence, PR a person merges) and a meta-harness (one harness change per run, kept only if the behaviour evals score better with no regression; slips mined into draft eval cases the lead approves). Both run only when due (a request, 2 working days before a review, or weekly), because each run costs real usage. Reference scripts copied to `scripts/automation/` when the config sets `"automation": true`, to adapt. See `references/automation.md` |
| **Ontology** | Add-on: regulated or evidence-heavy work | Semantic layer, knowledge graph, GraphRAG: make every claim, decision and sensitive field traceable, and turn resolved problems into checks | definitions and rules (core classes, shapes, policies, a project pack) → a semantic layer (shared vocabulary, concept tagging) → a knowledge graph built from the records with provenance on every link (standard library, SQLite) → GraphRAG (text and concept hits expanded through the graph into the prompt context); three hooks: gates that block an unevidenced claim or an unclassified sensitive field before it is written, and a context hook that brings the related evidence and decisions into each prompt; owned points of view, reasoning capture, an append-only ledger, learnings that prevent, foresee or fix repeats and travel from a master to new projects. Copied when the config sets `"ontology": true`. See `references/ontology.md` |

Name these precisely when you hand over: the **harness** is what the person built; the **orchestration loop** runs their work; the **meta-harness** improves the harness itself. Don't call a harness or a retry loop a meta-harness (`references/automation.md`).



Read `references/principles.md` once before your first build: it explains why each part exists, which is what lets you tailor it well instead of filling in a template.

## Ground rules

- **Reference material is read-only.** When the person points you at an existing harness, repo or folder "to learn from", read it, never write to it, and list it in the config as protected. If you're working through a device bridge, use read-only commands only (`cat`, `ls`, `find`, `grep`).
- **Learn, don't copy.** Take principles from references; build the harness from this skill's templates and the interview. Never copy another repo's files, wording or structure wholesale, and never add third-party skills or plugins into the harness without the person reviewing them.
- **Never guess what a person must answer.** Unknowns become `[[ASK: ...]]` markers in the generated files. A confident wrong value in a harness is worse than a visible gap, because every future session obeys it.
- **Never create secrets, keys, passwords or rate figures**, and never ask for them.
- **Keep chat short; put detail in files.** The person reviews the map and the generated files, not a wall of chat.

## Workflow

Use a task list; this takes several turns. Tell the person what you're about to do in one sentence, then start.

### Phase 0: Look before building

1. Find out where the harness should live (a new folder, or an existing project), whether it's a **master** they'll copy per client/project or a single **project** harness, and which folders are reference-only. Ask if it isn't clear; never pick a location inside a reference folder.
2. Inventory what already exists there and in anything they point to: an existing project instructions file, skills, a design-system file (Figma, tokens in code), research repositories, project templates. Note what each existing piece already does. You'll merge with it, not replace it: the scaffold never overwrites a file, and when something overlaps, the person picks which survives.
3. If a reference harness exists, read its docs on *why* it was built the way it was (decision logs are gold). Write down the lessons as principles in your own words.

### Phase 1: Interview (how they actually work)

Follow `references/interview.md`. The essentials:

- **Anchor on a real past project**, start to finish, and then one that went badly. People describe their ideal process when asked in the abstract; the harness has to fit the real one, including the messy parts (out-of-order feedback, mid-project re-scopes, the approval nobody logged).
- Ask **one question at a time**, with concrete options and your recommendation (use AskUserQuestion when available). Skip anything you can learn from files.
- **Four rounds, roughly:** context and people → walk the real project → rails (design system, confidentiality, standards, and the starting tier: whether the Automation or Ontology add-on is called for) → checks and gates (who signs off, what reviewers keep catching). Start at Core unless an answer calls for an add-on.
- Write answers into a copy of `assets/harness.config.example.json` as you go (save it in your working folder, not in a reference folder). Every bad experience they mention goes into `known_failures`: each one will become a concrete fix.

If the person can't or won't do an interview ("just give me the scaffold"), fill the config from whatever you have (a brief, their description, a reference project), leave every unknown empty, and say plainly that the result is a scaffold with open questions, not a fitted harness.

### Phase 2: Show the harness map before generating files

This is information architecture before screens: the cheapest moment to correct the structure. Show one compact view (an artifact page or a table in chat, whichever the person will read):

- the pipeline: stage → owner → output → what "done" means;
- for each stage, its **guide** (what steers it beforehand: skill, rule, rail) and its **sensor** (what catches problems afterwards: check, gate criterion, record);
- the approval chain, and where approval ends and shipping starts;
- the tier: the Core parts, plus any add-on the interview called for and why;
- each known failure → the fix you'll build for it;
- what is deliberately left out, and why.

Get a yes or corrections. Corrections here are worth more than anything after generation. Wait for that yes before writing anything.

### Phase 3: Hand over the plan

This skill stops at the plan. Building the harness changes the person's machine (configuration, git, and loops that run without a session open), so the person does that themselves, from the plan.

1. Ask where to save the plan, and wait for the answer. Write only there, and only new files: `harness-map.md` (the map from Phase 2 with the person's corrections) and `harness.config.json` (the interview answers, shaped as `references/interview.md` describes, unknowns left empty).
2. Do not edit any configuration file, do not run `git` or add git checks, do not run scripts, and do not schedule or start anything.
3. Tell the person, in a short list, what building it would add: the files and folders, the automatic checks and where they would run, the git pre-commit check, and any Automation loop with its schedule and cost.

## Fitting the context

| Context | Emphasise | Watch for |
|---|---|---|
| **Agency / studio** | Per-client rails, client gate, cross-team scope edges, out-of-order feedback, several people per repo (reconciler), confidentiality | Studio-wide design systems (wrong: each client has its own); approval logged nowhere |
| **Solo / freelance** | The evaluator (you review your own work), handovers to your future self, one master copied per client, other clients' names kept machine-local, upkeep time-boxed to an hour a week | Over-building: cut records before cutting checks; no reconciler for an occasional contractor |
| **In-house product** | Design system shared with engineering (code may be the source of truth), decisions that outlive projects, engineering handoff specs, post-launch evidence | A harness that duplicates the team's existing tracker; link to it instead |

Context rules land in the generated the project map file automatically from `references/contexts/`. Edit them there if a context needs a better default.

