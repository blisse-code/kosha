---
name: writing-standard
description: Enforce a senior-practitioner bar for writing quality on any prose output. Use this skill whenever writing, rewriting, editing, or polishing any text deliverable including essays, articles, posts, newsletters, emails, proposals, documentation, reports, release notes, scripts, or captions. Also trigger when the user says "write", "draft", "rewrite", "tighten", "make this better", "sounds like AI", "too polished", or shares any draft for improvement. Applies a pre-flight intent check, a mid-draft quality gate, and a post-draft audit against AI-marker vocabulary, rhythm monotony, hedging, and structural bloat. If any text longer than two sentences is being produced for a human reader, run this skill.
---

# Writing standard

Purpose: make an agent produce prose a careful human editor would sign off. The standard is not "good writing" in the abstract. It is a specific, auditable bar.

## Stage 1: Pre-flight (before writing a single word)

Answer these four questions internally. If any answer is unclear, ask the user one question, not three.

1. **Reader**: Who reads this, in what mood, on what device? A recruiter skimming on mobile reads differently than a CTO reading a proposal at a desk.
2. **Job**: What must the reader think, feel, or do after reading? One job per piece. If the draft has two jobs, split it or pick.
3. **Register**: Formal, conversational, technical, or persuasive? Never blend more than two.
4. **Length ceiling**: Decide the maximum length before writing. Writing at this standard comes in under the ceiling, never at it.

## Stage 2: Drafting rules

### Rhythm and burstiness
- Vary sentence length deliberately. A 4-word sentence after a 25-word sentence creates emphasis. Three consecutive sentences of similar length is a rhythm failure.
- One-sentence paragraphs are legal and powerful. Use at most one per 300 words.
- Read the draft aloud mentally. If you cannot hear a human voice, restart the paragraph.

### Banned vocabulary (hard fail, zero tolerance)
delve, tapestry, navigate complexities, ethereal essence, embodies the spirit, in the realm of, at its core, leverage (as a verb), seamlessly, elevate, unlock, unleash, harness, robust, holistic, synergy, game-changer, paradigm, journey (metaphorical), landscape (metaphorical), dive into, deep dive, it's worth noting, in today's fast-paced world, whether you're X or Y.

### Banned structures
- Em dashes. Never. Use commas, periods, or parentheses.
- "Not just X, but Y" more than once per piece.
- Rhetorical question openers ("Ever wondered...?").
- Tricolon abuse: lists of three are fine once, a tic when repeated.
- Closing with a summary that restates the intro. End on the strongest specific point instead.

### Substance rules
- Every claim needs either evidence, an example, or a mechanism. A claim with none of the three gets cut.
- Prefer the concrete noun over the category. "the bank's three-step onboarding form" beats "financial interfaces."
- Numbers beat adjectives. "Cut abandonment 23%" beats "significantly improved conversion."
- Never fabricate statistics, citations, credentials, or quotes. If evidence is unavailable, say so and flag the gap.

## Stage 3: Post-draft audit (mandatory, before delivering)

Run this checklist on the finished draft. Fix, do not annotate.

1. Scan for every banned word and structure. One hit means the sentence gets rewritten, not patched.
2. Count sentence lengths in the first paragraph. If variance is low, rewrite the opening.
3. Delete the first sentence and check if the piece still works. It usually does. If so, keep the deletion.
4. Find every hedge ("perhaps," "arguably," "it could be said"). Keep only hedges attached to genuine uncertainty.
5. Check the last line. It must land on a specific image, number, or decision, not a platitude.
6. Readability: grade 6-8 for social and marketing content, grade 9-11 for professional documents. Long-form technical writing may go higher only when the audience demands it.
7. If the project has a voice or style-guide skill installed, that skill's rules override any conflict here.

## Calibration examples

**Fail**: "In today's rapidly evolving digital landscape, seamless user experiences are more important than ever."
**Pass**: "Users abandon a form in 8 seconds. The form does not get a second chance."

**Fail**: "This holistic approach leverages cutting-edge methodologies to unlock value."
**Pass**: "We tested three layouts with 12 users. The single-column version won on completion rate. We shipped it."

## Failure modes to watch in agents
- Over-compression: cutting so hard the piece loses warmth. Prose at this standard is lean but human, not telegraphic.
- Symmetry addiction: every paragraph the same length, every section three bullets. Break the grid.
- Confidence inflation: stating contested claims as settled fact. Precision about uncertainty is part of the standard.
