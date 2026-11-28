# Where design systems fall short, and what to do instead

These gaps come from surveys, practitioners' writing and a reading of the documentation of more than twenty public systems in November 2026. Confidence is how strongly the evidence supports the gap (0 to 1). Survey figures come from small, vendor-run samples; treat them as direction, not measurement.

## Adoption and governance are under-resourced and under-measured

Confidence 0.85.

- Sparkbox 2022: only 44% had governance models or a shared roadmap; only 16% tracked metrics.
- zeroheight 2026 report: about 3 in 5 teams understaffed; buy-in satisfaction fell from 42% to 32%.
- Curtis: federated teams lose decisions without dedicated documentation staff.

**A new system should:** Publish governance (owners, staged contribution criteria like GOV.UK's, lifecycle labels like UX4G's) on day one; define 3-5 adoption metrics and instrument them (e.g. lint counts of system vs off-system UI).

Sources: <https://designsystemssurvey.seesparkbox.com/2022>, <https://report.zeroheight.com/>, <https://nathanacurtis.substack.com/p/team-models-for-scaling-a-design-system-2cf9d03be6a0>

## Docs drift from code, and AI widens the gap

Confidence 0.75.

- zeroheight AI 2026: 59% report UI bypassing the design system; only 17% rate docs 'very AI-ready'.
- Carbon: AI label renamed in docs before code and Figma.
- Atlassian token doc uses a token absent from its own list.
- Adobe says its MCP guideline reader may lag the public site.

**A new system should:** Generate docs, llms.txt and MCP data from the same source as code (Carbon, Atlassian and Clarity already ship docs as Markdown or inside packages); add CI checks that every documented token and prop exists.

Sources: <https://zeroheight.com/resources/state-of-ai-in-design-systems/>, <https://carbondesignsystem.com/guidelines/carbon-for-ai/>, <https://atlassian.design/llms-tokens.txt>, <https://opensource.adobe.com/spectrum-design-data/ai>

## Theme migrations are slow and costly; multi-brand is retrofitted

Confidence 0.7.

- EUI kept Amsterdam and Borealis in parity until removing Amsterdam in 2025, which had slowed Borealis.
- SLDS 2 drops component styling hooks; orgs using them must stay on SLDS 1 themes.
- Spectrum: S1/Express and S2 token packages cannot be mixed.

**A new system should:** Separate structure from theme from the start (semantic tokens only in components; brands and modes as DTCG Resolver sets); set a deadline for removing old themes when starting a new one.

Sources: <https://github.com/elastic/eui/issues/9084>, <https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds1-slds2.html>, <https://unpkg.com/@spectrum-css/tokens@16.0.1/README.md>

## RTL is fixed component by component; Indic scripts are barely documented

Confidence 0.65.

- Open request to document RTL guidelines in Carbon; RTL defects in Fluent (incl. motion), Ant (329 RTL-titled items), PatternFly; USWDS only prototyped logical properties.
- Of the 14 systems reviewed, only UX4G names multilingual content guidance as a foundation; no Indic-script typography guidance was found in the pages read.

**A new system should:** Build on CSS logical properties from day one, include RTL and at least one Indic script (e.g. Devanagari) in visual regression tests, and set per-script type tokens (line-height, font stack, size adjustments).

Sources: <https://github.com/carbon-design-system/carbon/issues/23564>, <https://github.com/microsoft/fluentui/issues/31663>, <https://github.com/uswds/uswds/issues/6030>, <https://www.ux4g.gov.in/foundations>

## Data visualisation is uneven

Confidence 0.55.

- Carbon has data-viz guidance (axes, chart anatomy, colour palettes, dashboards); PatternFly has chart colour guidelines; most public-sector systems reviewed list no chart guidance.

**A new system should:** Treat charts as a foundation: categorical, sequential and diverging palettes validated for contrast and colour-vision deficiency, plus table alternatives for every chart.

Sources: <https://carbondesignsystem.com/llms.txt>, <https://www.patternfly.org/components/charts/colors-for-charts/design-guidelines>, <https://designsystem.digital.gov/llms.txt>

## Content design and AI behaviour design sit outside most systems

Confidence 0.6.

- Fluent 2 alone treats system prompts and evals as 'content engineering' within the system.
- GOV.UK pairs components with a style guide; UX4G lists a content design system; most enterprise systems reviewed do not cover AI voice or prompts.

**A new system should:** Ship content guidance as tokens-like rules (voice, terminology, error copy patterns) and, for AI features, prompt templates and output-quality rubrics versioned with components.

Sources: <https://fluent2.microsoft.design/content-engineering/>, <https://design-system.service.gov.uk/community/contribution-criteria/>, <https://www.ux4g.gov.in/foundations>

## Motion is documented but weakly tokenised and rarely RTL- or reduced-motion-aware

Confidence 0.45.

- Carbon documents motion choreography and code; Fluent has an open request for RTL support in motion APIs.

**A new system should:** Define duration and easing tokens, choreography rules, direction-aware motion, and a reduced-motion variant for every animated component.

Sources: <https://carbondesignsystem.com/llms.txt>, <https://github.com/microsoft/fluentui/issues/31663>

## Accessibility stops at the component boundary

Confidence 0.75.

- GOV.UK Frontend: meeting WCAG 2.2 AA still requires service-level checks, especially when components are extended.
- UX4G: its toolkit does not replace semantic HTML, contrast and screen-reader testing.
- LLM code does well on contrast and alt text but struggles with ARIA (Suh et al. 2025).

**A new system should:** Document accessibility at pattern and journey level (focus order across pages, error recovery, timeouts, zoom and reflow like Clarity's addons), and test composed screens, not just components.

Sources: <https://github.com/alphagov/govuk-frontend>, <https://www.ux4g.gov.in/foundations/accessibility>, <https://arxiv.org/abs/2503.15885>

## AI readiness is uneven, and some systems block agents

Confidence 0.8.

- MCP servers: Carbon, Atlassian (hosted and local), Ant, Spectrum, UI5 (SAP), PatternFly. None found for Fluent, EUI, GOV.UK, USWDS, AU or UX4G.
- Real llms.txt: Carbon, Ant, Atlassian, Clarity, USWDS; Fluent's path serves HTML.
- SAP and Salesforce docs return 403 to automated clients; Fluent AI component docs need a Microsoft login; ux4g.gov.in bare domain 403.

**A new system should:** Publish llms.txt, Markdown docs, a read-only MCP with suggest-before-invent token tools, and agent rules inside the package; make sure docs are reachable by non-browser clients.

Sources: <https://carbondesignsystem.com/llms.txt>, <https://atlassian.design/llms.txt>, <https://ant.design/docs/react/mcp.md>, <https://opensource.adobe.com/spectrum-design-data/ai>, <https://github.com/UI5/mcp-server>, <https://github.com/patternfly/patternfly-mcp>, <https://clarity.design/llms.txt>, <https://designsystem.digital.gov/llms.txt>

## AI UX patterns are emerging but not shared across systems

Confidence 0.7.

- Carbon for AI (AI label, explainability, revert), Fluent AI harm taxonomy and chat components, SAP generative-AI principles (verify, cite, human in loop), PatternFly ChatBot; each uses different names and rules.

**A new system should:** Include AI disclosure, explanation, source citation, edit/revert and feedback patterns as core components, with an overreliance check in design review (Fluent's automatic-fail rule).

Sources: <https://carbondesignsystem.com/guidelines/carbon-for-ai/>, <https://fluent2.microsoft.design/ai-harm/>, <https://www.npmjs.com/package/@patternfly/chatbot>

## Sustainability and openness: systems get archived, restricted or orphaned

Confidence 0.75.

- Australian Government Design System decommissioned 2021; community GOLD fork dormant since Sept 2021.
- Clarity Core archived and unsupported; SLDS public repo archived.
- Atlassian's licence limits ADS to Atlassian-integrated add-ons.

**A new system should:** Plan for continuity: open licence, documented hand-over owner, and token and docs formats (DTCG, Markdown) that survive the tooling.

Sources: <https://github.com/govau/design-system-components>, <https://github.com/designsystemau/gold-design-system>, <https://github.com/vmware-clarity/core>, <https://github.com/salesforce-ux/design-system>, <https://atlassian.design/license>

