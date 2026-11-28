# Governance, versioning and adoption

A design system without an owner decays into a folder of components. Decide these before version 1.0, write them on the docs site, and revisit them each quarter.

## Team model

Choose one on purpose (Nathan Curtis, <https://nathanacurtis.substack.com/p/team-models-for-scaling-a-design-system-2cf9d03be6a0>).

| Model | Works when | Watch out for |
|---|---|---|
| Solitary | One product team builds a system for itself | It serves only that product; other teams fork it. |
| Central | A dedicated team serves many products | It lacks product context; ship through pilots so real work tests it. |
| Federated | Product designers and engineers contribute, with a small core | Decisions get lost unless someone is funded to record and broadcast them. |

Start and grow the system through pilots: two or three real products chosen by explicit criteria, with every component shipping first inside one of them (Dan Mall, <https://rosenfeldmedia.com/books/design-that-scales/>, <https://bigmedium.com/ideas/links/design-systems-pilots-scorecards.html>). Validate each new component on at least one real page with real content (Brad Frost, <https://atomicdesign.bradfrost.com/chapter-2/>).

## Contribution

Use staged acceptance, the way the GOV.UK Design System does (<https://design-system.service.gov.uk/community/contribution-criteria/>):
1. **Propose.** Is it useful, and not already in the system?
2. **Develop.** Is it usable, including in research with disabled people, consistent with the rest and versatile enough for more than one team?
3. **Publish.** It gets reviewed again before release.

The same bar applies to components an agent proposes.

## Token rules

- Write the naming grammar down before creating tokens, and lint new names against it (Curtis, <https://nathanacurtis.substack.com/p/naming-tokens-in-design-systems-9e86c7444676>).
- A token starts local to its component. It becomes global only when about three components need the same decision (<https://nathanacurtis.substack.com/p/naming-tokens-in-design-systems-9e86c7444676>). This is the main brake on sprawl, including from agents.
- Components consume semantic tokens, never palette values. Raw values are a lint error (PatternFly and Carbon, <https://www.patternfly.org/foundations-and-styles/design-tokens/overview>, <https://carbondesignsystem.com/elements/color/tokens/>; USWDS, <https://designsystem.digital.gov/design-tokens/>).
- Tokens live in version control as DTCG JSON, and Figma syncs from the repository (<https://www.designtokens.org/>, <https://www.designtokens.org/TR/2025.10/>; <https://docs.tokens.studio/>).

## Versioning and deprecation

- Use semantic versioning:
  - **patch:** a fix with no visual change;
  - **minor:** a new component, token or variant;
  - **major:** a removed or renamed component, prop or token, or a visual change that breaks layouts.
- Every deprecation names its replacement, a removal date at least one minor release away, and a codemod or migration note.
- Lifecycle labels on every component: alpha, beta, stable, deprecated. India's UX4G publishes these openly, and that helps teams judge risk.
- Keep a public changelog and roadmap.

## Adoption

Surveys keep finding the same thing: few teams have a governance model, and fewer track metrics (Sparkbox, <https://designsystemssurvey.seesparkbox.com/2022>, <https://sparkbox.com/foundry/2021_design_systems_survey>). Measure three to five things from the start:
- share of product UI built from system components, from lint or code search;
- count of raw colour and size values in product code;
- time from a request to a released component;
- accessibility defects traced to system components versus product code;
- docs usage, including by agents (llms.txt and MCP requests).

Budget onboarding, office hours and migration help as core work, not extras. Teams are often under-resourced (zeroheight, <https://report.zeroheight.com/>, <https://zeroheight.com/resources/state-of-ai-in-design-systems/>).

## Continuity

Systems get archived. Australia's national government system closed in 2021. Choose an open licence and plain formats (DTCG and Markdown) that outlive the tools, and name a successor owner in the README.
