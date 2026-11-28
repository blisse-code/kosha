# Building and maintaining a design system with AI

Agents are good at inventories, audits, migrations, documentation drafts and generating screens from a system that already exists. They are poor at inventing a system's judgement: naming, colour, type, contrast and what counts as accessible. Practitioners report AI is most satisfying for writing documentation and least for generating new designs (zeroheight, State of AI in Design Systems 2026 (n=123) (<https://zeroheight.com/resources/state-of-ai-in-design-systems/>)). Brad Frost's point holds: AI output is only as good as the materials it is constrained to, and the design system is that constraint (Brad Frost, 'Agentic Design Systems in 2026' (Dec 2025) (<https://bradfrost.com/blog/post/agentic-design-systems-in-2026/>, <https://storybook.js.org/docs/ai/mcp/overview>)).

The workflow below keeps people in charge of decisions and lets agents do the volume. Each step names the checkpoint a person owns.

## 1. Inventory and audit before generating

- Do: Have an agent read the existing code, Figma libraries (get_libraries, search_design_system, get_variable_defs) and docs, and list components, tokens, duplicates and raw values in use.
- Person owns: Design-system lead confirms the inventory and marks which duplicates are intentional.
- Guards against: hallucinated components, token sprawl
- Sources: <https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/>

## 2. Write the token grammar and source of truth

- Do: Define naming order and tiers (palette/global -> semantic/alias -> component), author tokens as DTCG 2025.10 JSON in Git, build per platform with a pinned Style Dictionary.
- Person owns: Humans own the grammar, tier rules and the colour, type and contrast decisions; the agent may draft but not approve.
- Guards against: token sprawl, drift
- Sources: <https://www.designtokens.org/TR/2025.10/>, <https://styledictionary.com/info/dtcg/>, <https://nathanacurtis.substack.com/p/naming-tokens-in-design-systems-9e86c7444676>

## 3. Give agents a 'suggest before invent' tool

- Do: Expose tokens and component schemas through MCP (pattern: Spectrum's suggest/resolve tools; Ant's antd_token; Carbon MCP) so agents reuse an existing token before proposing one.
- Person owns: Any new token proposal needs at least three consumers and a named human approver.
- Guards against: token sprawl, hallucinated components
- Sources: <https://opensource.adobe.com/spectrum-design-data/ai>, <https://ant.design/docs/react/mcp.md>, <https://www.carbondesignsystem.com/getting-started/carbon-mcp/overview.md>

## 4. Bind design to code

- Do: Map every published Figma component to its code component with Code Connect; generate a design-system rules file with Figma's create_design_system_rules prompt and commit it.
- Person owns: Component owners review each mapping; on Professional plans confirm the single active framework.
- Guards against: hallucinated components, drift
- Sources: <https://developers.figma.com/docs/code-connect/>, <https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/>

## 5. Write agent-facing guidelines

- Do: Ship an entry file (Guidelines.md or llms.txt) plus short per-component and per-token rule files: when to use, when not to, correct and incorrect examples, banned patterns (raw HTML where a component exists, arbitrary values).
- Person owns: Content designer and DS lead edit rules for precision; AI drafts are acceptable here (zeroheight: docs are AI's best use).
- Guards against: drift, hallucinated components
- Sources: <https://help.figma.com/hc/articles/43602393097239>, <https://zeroheight.com/resources/state-of-ai-in-design-systems/>, <https://carbondesignsystem.com/llms.txt>

## 6. Make Storybook the contract

- Do: Enable the component manifest and @storybook/addon-mcp; require agents to look up components and props, write stories with interaction tests, and run test-run including accessibility checks before handing back.
- Person owns: Humans define the a11y test configuration and what counts as passing.
- Guards against: accessibility regressions, hallucinated components
- Sources: <https://storybook.js.org/docs/ai/mcp/overview>

## 7. Generate inside the system only

- Do: Prototype with tools constrained to the system: Figma Make kits with your npm package, v0 or the shadcn CLI pulling from your registry, Storybook MCP. Treat freehand generation as throwaway.
- Person owns: Designer reviews every generated screen; zeroheight reports design generation as AI's least satisfying use.
- Guards against: drift, hallucinated components
- Sources: <https://help.figma.com/hc/articles/43602393097239>, <https://v0.app/docs/design-systems>, <https://ui.shadcn.com/docs/registry>, <https://bradfrost.com/blog/post/agentic-design-systems-in-2026/>, <https://zeroheight.com/resources/state-of-ai-in-design-systems/>

## 8. Lint and gate in CI

- Do: Run system linters (pattern: SLDS Linter, Atlassian ESLint plugin, UI5 linter via MCP) for raw values, deprecated tokens and unknown components; add automated a11y checks; block merges on failure.
- Person owns: Humans own exceptions; each waiver is logged with a reason and expiry.
- Guards against: drift, token sprawl, accessibility regressions
- Sources: <https://www.npmjs.com/package/@salesforce-ux/slds-linter>, <https://www.npmjs.com/package/@atlaskit/eslint-plugin-design-system>, <https://github.com/UI5/mcp-server>

## 9. Human accessibility review beyond automation

- Do: Test generated and changed UI with keyboard and screen readers; automated checks miss semantic failures (ARIA misuse is where LLM code still struggles).
- Person owns: Accessibility specialist signs off; research with disabled users for new patterns (GOV.UK criterion 'usable').
- Guards against: accessibility regressions
- Sources: <https://arxiv.org/abs/2503.15885>, <https://design-system.service.gov.uk/community/contribution-criteria/>

## 10. Watch for off-system UI and drift

- Do: Schedule agent audits that compare product code and Figma files against the inventory; report UI built outside the system.
- Person owns: DS team decides whether each finding is a product fix, a system gap to fill, or an accepted exception.
- Guards against: drift
- Sources: <https://zeroheight.com/resources/state-of-ai-in-design-systems/>

## 11. Version, migrate, deprecate with notice

- Do: Publish lifecycle labels and changelogs agents can read (pattern: Ant's antd_changelog, UX4G alpha/beta/production/deprecated); use codemods for migrations (Atlassian hypermod).
- Person owns: Humans approve breaking changes and set deprecation timelines.
- Guards against: drift
- Sources: <https://ant.design/docs/react/mcp.md>, <https://www.ux4g.gov.in/community/governance>, <https://atlassian.design/llms.txt>

## How Kosha's tools fit

- Step 1: `ds audit` on an existing token file; the Figma connector to read libraries and variables.
- Step 2: `ds tokens --format dtcg` writes a three-tier source of truth; `references/tokens.md` is the naming grammar.
- Step 3: before proposing a token, search the existing set; the audit flags sprawl.
- Steps 5 and 6: `ds spec` pages become the per-component guideline files; templates/react includes a story per state.
- Step 8: run `ds audit` and the color-palette contrast checks in CI.
