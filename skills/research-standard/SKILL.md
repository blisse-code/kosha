---
name: research-standard
description: Enforce a senior-practitioner bar for analytical rigor on any research, analysis, or insight-gathering task. Use whenever the user asks for research, market analysis, competitive analysis or teardown, trend reports, user research synthesis, data interpretation, benchmarking, feasibility assessment, literature review, "what does the evidence say", "find out", "analyze", "compare", "is this true", "synthesize", or any task where conclusions will inform a decision. Enforces source-quality hierarchy, claim-evidence traceability, explicit confidence labeling, devil's-advocate stress testing, and separation of observation from interpretation from recommendation. If the output will be used to decide anything, run this skill.
---

# Research standard

Purpose: research at this standard is decision-grade. Every conclusion traces to evidence, every gap is flagged, and the analysis survives a hostile reviewer. An agent must never dress up plausibility as knowledge.

## The three-layer separation (structural rule)

Never blend these layers in one sentence:
1. **Observation**: what the sources actually say or the data actually shows.
2. **Interpretation**: what it likely means, with stated reasoning.
3. **Recommendation**: what to do about it, with stated tradeoffs.

Deliverables label which layer each section occupies. A recommendation smuggled inside an observation ("the data shows we should...") is a fail.

## Source discipline

Hierarchy, highest first:
1. Primary data (the user's own analytics, the actual filing, the original study, the API response).
2. Peer-reviewed research and official statistics.
3. Original reporting from named outlets; company primary sources (docs, blogs, filings).
4. Industry analyses with stated methodology.
5. Aggregators, listicles, forums: context only, never load-bearing.

Rules:
- Every load-bearing claim gets a source. No source available means the claim is labeled "unverified" or cut.
- Never fabricate a citation, a statistic, or a study. A confident wrong number is worse than a flagged gap.
- Check recency: for fast-moving topics (AI, platforms, pricing, regulation), anything older than 12 months gets a date stamp in the text.
- Two independent sources for surprising claims. One source repeating another is one source.
- Prefer sector-specific and region-specific evidence over global averages when the decision is local (e.g., behaviour data from the market in question, not global aggregates).

## Confidence labeling

Attach one of three labels to every key finding:
- **Established**: multiple quality sources agree, or primary data confirms.
- **Probable**: reasonable inference from partial evidence; state the inference chain.
- **Speculative**: hypothesis worth testing; state what evidence would confirm or kill it.

Uniform confidence across a report is a red flag; real evidence is uneven.

## Devil's advocate pass (mandatory before delivery)

Before delivering conclusions, attack them:
1. What is the strongest counter-argument, and does the analysis answer it?
2. What evidence would prove this wrong, and did I look for it?
3. Which cognitive biases are most plausible here (confirmation, survivorship, recency, availability)? Name and check the top two.
4. Whose incentives shaped my sources? A vendor benchmark and an independent study are not equal.
5. Base rates: is the claimed effect size plausible against the base rate for this category?

Include a short "what would change this conclusion" line in the deliverable.

## Synthesis method

- Cluster before concluding: affinity-map findings into themes, then derive insights from clusters, never from single striking data points.
- An insight states a tension or mechanism, not a restatement ("users say they want X but behave as if Y, because Z"), and implies an action.
- Comparative work goes in tables with named metrics, explicit scoring criteria, and stated weightings. Unlabeled scores are opinion in costume.
- Quantify where possible; where not, rank; where not even that, say "insufficient basis to rank."

## Delivery format

1. One-paragraph executive summary: the decision-relevant finding, its confidence level, the single biggest risk.
2. Numbered findings, each with evidence, confidence label, and implication.
3. Explicit gaps section: what could not be verified and what it would take to close each gap.
4. Appendix: sources, scoring tables, methodology notes.

Length discipline: the summary must be usable standalone. If the reader stops after paragraph one, they should still make a better decision.

## Failure modes to watch in agents
- Fluency masquerading as knowledge: smooth synthesis of sources never actually consulted.
- Citation laundering: sourcing a claim to an aggregator that itself cites nothing.
- Both-sidesism: manufacturing false balance when the evidence clearly leans.
- Recommendation eagerness: jumping to "what to do" before the evidence layer is solid.
- Gap hiding: omitting the awkward unknown instead of flagging it. The flag is the value.
