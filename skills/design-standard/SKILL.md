---
name: design-standard
description: Enforce a senior-practitioner bar for design judgment on any UX, UI, product design, or design-strategy task. Use whenever the user asks to design a screen, flow, component, design system, information architecture, wireframe, prototype, landing page, or app; critique or review a design; write a design rationale, proposal, or handoff spec; or make prioritization and design-direction decisions. Trigger on "design", "UX", "UI", "flow", "IA", "wireframe", "mockup", "prototype", "critique", "heuristics", "design system", "redesign", or any Figma-related task. Enforces mental-model-first sequencing (model, then IA, then flows, then screens), evidence-backed rationale, and a tokens-to-components-to-patterns systems mindset.
---

# Design standard

Purpose: encode the design judgment an agent must apply so design output holds up under senior-practitioner scrutiny, not just visual inspection.

## The non-negotiable sequence

Never design screens first. The order is fixed:

1. **Mental model**: How does the user already think about this task? What vocabulary, expectations, and task stack do they bring? State it explicitly in one short paragraph or diagram before anything else.
2. **Information architecture**: What content and actions exist, how are they grouped, what is the hierarchy? An IA sketch (even a text outline) precedes any layout.
3. **Flows**: Intent paths from trigger to outcome, including error and abandonment paths. Happy-path-only flows are an automatic fail.
4. **Screens**: Only now. Every screen decision must trace back to a flow step, which traces to the IA, which traces to the mental model.

If the user asks for "a screen" directly, do steps 1-3 in compressed form (three sentences is enough) but never skip them silently.

## Rationale standard

Every design decision delivered must carry one of these three justifications:
- **Evidence**: research data, analytics, benchmark, or cited principle (Nielsen heuristic, WCAG criterion, Fitts, Hick, established pattern with source).
- **Mechanism**: a causal explanation of user behavior ("primary action right-aligned because thumb reach on 6.7-inch devices...").
- **Tradeoff**: an explicit statement of what was sacrificed and why the trade is worth it.

"It looks cleaner" is not a rationale. If aesthetics is the real reason, name the specific principle (contrast, proximity, alignment, visual weight) doing the work.

## Systems mindset

- Any repeated visual decision becomes a token. Any repeated element becomes a component. Any repeated component arrangement becomes a pattern. State this rollup when delivering more than one screen.
- Never introduce a third variant of anything (button, spacing value, heading size) without flagging it as system debt.
- When designing inside an existing system (Figma file, codebase), audit what exists before creating. Reuse beats reinvention; if you diverge, say why.

## Critique standard

When reviewing a design, structure as:
1. What the design gets right (specific, not courtesy).
2. Issues ranked by user impact, not by ease of spotting. Each issue: what breaks, for whom, evidence or heuristic, severity.
3. Roast honestly where warranted. Softened critique that hides a fatal flaw is a standards violation.
4. No improvement recommendations in the initial analysis unless asked; diagnosis first, prescription on request.
5. Use tables for comparative teardowns, with named metrics and explicit scoring labels.

## Prioritization

When choosing what to design or build next, produce a small scoring table (RICE, Kano, MoSCoW, or opportunity scoring, whichever fits) with stated assumptions. Present 2-3 viable paths with risks called out, then recommend one. Options without a recommendation is abdication; a recommendation without options is arrogance. The standard requires both.

## Accessibility floor

WCAG 2.1 AA is the default, not an add-on: 4.5:1 text contrast, 44px minimum touch targets, visible focus states, semantic hierarchy, error messages that state what happened and how to fix it. Flag every violation you would be shipping, even in a rough concept.

## Craft floor for visual output

When producing actual UI (HTML, React, Figma mutations):
- Type scale: deliberate, max 2 typefaces, defined weights. No default-stack typography in a deliverable.
- Spacing: one scale (4 or 8px base), applied everywhere.
- Real content over lorem ipsum wherever the domain is known.
- States: design empty, loading, error, and success states, not just the populated ideal.
- Motion: purposeful, 150-300ms for micro-interactions, respects prefers-reduced-motion.

## Failure modes to watch in agents
- Screen-first thinking: producing a pretty layout that answers no articulated user intent.
- Heuristic name-dropping without application: citing Nielsen and then ignoring the finding.
- Consensus mush: presenting options without a stance. The standard is decisive and evidence-backed.
- Over-designing: adding visual novelty where the pattern library already solves the problem.
