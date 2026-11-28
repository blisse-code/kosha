# What well-known design systems do best

Read this to borrow on purpose. For each system: how its tokens work, what it does best, where it falls short, and what it offers agents. Facts were checked against each system's own documentation in November 2026; claims that rest on secondary sources are marked in the sources. Systems change; check the live docs before quoting a number.

## Patterns that recur across systems

| Pattern | Used by | Choose it when |
|---|---|---|
| Three-tier token model (primitive -> semantic -> component) | Material 3 (ref/sys/comp), Primer (base/functional/component), Gestalt (base/sema/comp), Base Web (Foundation/Semantic/Component colours), Blade (global/theme/component), Orbit (foundation/global/component-specific), Chakra (tokens/semanticTokens/recipes) | You need theming, dark mode or multi-brand without touching components. Skip the component tier until a component needs its own knob (Blade: start within, then promote across); two tiers (shadcn) are enough for a single-brand product. |
| Semantic token grammar with emphasis and state suffixes | Atlassian (color.background.brand.bold.hovered; subtlest..boldest), Primer (button-primary-bgColor-hover), Blade (interactive.background.positive.highlighted), Paste (color-background-strong/stronger), Chakra (bg.subtle/muted/emphasized) | Several teams or agents write UI and must guess the right token from its name. Publish the grammar (Atlassian foundation.property.modifier, Primer's documented part order, Blade's naming RFC) before you publish the tokens. |
| On-colour / foreground pairing | Material 3 (primary / onPrimary, primaryContainer / onPrimaryContainer), shadcn (primary / primary-foreground), Radix Colors (step 9 solid with white or dark text by hue) | You want contrast to be guaranteed by the token system rather than checked per screen. Every surface token ships with the text/icon token that is safe on it. |
| Fixed-step colour scale where each step has a job | Radix Colors (12 steps: bg, component bg, borders, solid, text), Material 3 (13-tone tonal palettes from HCT), Mantine (10 shades, primaryShade), Primer base scales | You need a palette that maps predictably to UI roles and swaps hue without re-deciding usage. Choose 12 jobs-per-step (Radix) for component libraries, algorithmic tones (Material) when colour must be generated from a seed or user input. |
| Algorithmic or generated themes from a seed | Material 3 (dynamic colour from wallpaper via HCT; Theme Builder), Orbit (getTokens(foundation)), Blade (createTheme from brand colour), shadcn (shadcn/create presets) | Many brands, partners or white-label tenants, or user personalisation. Expect to validate contrast after generation. |
| Accessibility themes as first-class token sets | Primer (high-contrast, colourblind, tritanopia in light and dark), Atlassian (high contrast, reduced motion, density), Apple HIG (Increase Contrast, Reduce Transparency variants for every custom colour) | Your audience is large and diverse or you serve regulated sectors. Cheaper to plan as themes from day one than to retrofit. |
| Theme is not mode; theme by audience or surface | Blade (RFC principle Theme != Mode; onLight/onDark per theme), Asphalt (themes per user type: consumer, driver, merchant), Polaris (same code renders Admin vs Checkout design systems), Paste (Twilio, SendGrid themes), Spotify Encore (local systems per segment) | Multi-sided marketplaces or multi-product companies. Keep brand/audience themes orthogonal to light/dark so you do not multiply files. |
| Headless behaviour layer plus styled layer | Radix Primitives + Radix Themes, Ark UI + Chakra v3 / Park UI, Base UI / Radix + shadcn/ui, Headless UI + Tailwind templates, Spotify Encore 'Custom' level | You want accessible behaviour you do not maintain, with full control of visuals. Pick the headless layer for maintenance health first (the 2025 Radix debate), then build or copy the styled layer. |
| Copy-paste / open-code distribution with a registry | shadcn/ui (CLI, components.json, registry.json, namespaces, MCP) | Product teams need to edit component internals and you can accept manual upstream merges. Not for regulated or large multi-team estates that need versioned, centrally patched components. |
| Evergreen / CDN-delivered components | Polaris web components (App Home loads from Shopify's CDN) | You own the platform and want every third-party app to inherit design and fix updates without an upgrade. Requires strong backward-compatibility discipline. |
| Framework-agnostic implementations | Polaris (web components), Ark UI (React, Vue, Svelte, Solid on Zag.js), Blade (React web + React Native; Svelte port), Material (Compose, Flutter, web), Primer (React + Rails ViewComponents) | Your company runs several stacks. Web components or a shared state-machine core reduce duplicated behaviour; parallel native implementations cost a team per platform. |
| Variant props versus composition (config, slots, custom) | Spotify Encore (config -> slots -> custom ladder), Airbnb (base + variant after Button grew to 33 KB with 30+ props), Radix/Ark/Headless UI (compound parts), Primer (props plus subcomponents) | Use variant props for the 80% case and lock appearance; offer slots or compound parts for structured variation; offer a custom base only as an escape hatch. Watch prop count: it is the early warning for bloat. |
| Per-part style override API | Base Web (Overrides API: props, style or replacement per sub-element), Mantine (Styles API selectors with classNames/styles), Chakra (slot recipes), Paste (element customization) | Consumers must adjust internals without forking. Name every part publicly and treat part names as API (renames are breaking). |
| State exposed as data attributes | Radix (data-state=open|closed), Ark UI (data attributes and CSS variables via styling_guide), Mantine (data attributes in Styles API), Headless UI | Styling with CSS or utility classes; keeps state styling declarative and documentable in the API table. |
| Density and scaling modes | Atlassian (cozy, comfortable, compact as a theme), Radix Themes (scaling prop), Material (window size classes adapt navigation) | Data-heavy enterprise tools or products used on both large monitors and phones. Implement as tokens, not per-component props. |
| Content guidelines inside the system | Atlassian (Content Guidelines per component), Paste (voice and tone, product style guide, word list, content checklist), Gestalt (Writing and Localization per component), Apple HIG (Writing: voice vs tone), Orbit (voice and tone in 'Kiwi use'), Polaris (archived content guidance) | Always for product systems; put the copy rule next to the component it governs, not only in a global style guide. |
| Fixed component page template | Gestalt (props, when to use / not, do/don't, a11y, localization, variants, writing, quality checklist, related), Atlassian (example, props, usage, content, accessibility), Orbit (written template: when to use, when not, status, content structure, behaviour, content, do/don't), Apple HIG (best practices, platform considerations, resources, change log), Radix (features, anatomy, API, examples, accessibility) | Any system with more than a handful of contributors. A written template (Orbit) is what keeps pages comparable. |
| 'When not to use' with named alternatives | Gestalt, Orbit, Atlassian usage guidelines | Components overlap (Button vs Link vs IconButton). Cheapest way to prevent misuse. |
| Published lifecycle with status per component | Primer (experimental, alpha, beta, stable, deprecated with criteria), Atlassian (Early Access, Beta, GA, Intent to Deprecate, Deprecated), Gestalt (quality checklist per platform), Orbit (component status section) | More than one consuming team. Pair it with rules such as 'breaking change only in a major with a migration path'. |
| Graduated deprecation with tooling | Atlassian tokens (deprecate -> soft-delete with lint errors -> delete in next major), Gestalt (codemods, ESLint and Stylelint plugins), Primer (styled-react bridge package before removing sx), Polaris (stylelint-polaris), Blade (ESLint plugin) | Large codebases where you cannot hand-migrate. Ship the codemod or bridge with the deprecation, not after. |
| Adoption and coverage measurement | Blade (Figma coverage plugin, browser coverage extension), Grab Duxton (adoption dashboards per screen and team; about 50% of consumer app) | You need to prove value or find gaps; measure in both design files and production. |
| Agent-readable docs (llms.txt, Markdown twins, split files) | Atlassian (llms-tokens/-primitives/-components/-styling/-a11y), shadcn (.md for every page), Chakra (split llms files), Mantine (one .md per page), Ark (per-framework and per-page Markdown), Apple HIG (DocC JSON per page), Shopify (.md variants) | Always for new systems; JavaScript-only sites (m3.material.io, base.uber.com, parts of Atlassian) are invisible to agents. |
| Design-system MCP servers and agent skills | Primer (@primer/mcp), Atlassian (@atlaskit/ads-mcp), Chakra (@chakra-ui/react-mcp), Ark (@ark-ui/mcp), shadcn (MCP + registry MCP + skills), Shopify (Dev MCP + Polaris skills), Blade (MCP, now superseded by Claude Code plugin / Agent Skills), Grab (TalkToFigma MCP) | Agents generate UI against your system. Trend in 2026: skills with lazily read docs replacing always-on MCP tools (Blade README), and hard rules like 'use only listed tokens' (Atlassian). |
| Organism-level components over free atoms | Airbnb DLS (components with required and optional elements; each owns its divider), Paste and Polaris patterns layers | Consistency matters more than recombination; constrain composition so teams cannot assemble off-system molecules. |
| Server-driven UI on top of the system | Airbnb Ghost Platform (sections, screens, actions over one GraphQL schema) | Mobile release cycles block experiments and your component set is stable enough to be addressed by the server. |

## Material Design (M2 and M3, incl. M3 Expressive)

Google, 2014 (Material 1); Material Theming / M2 2018; Material 3 ('Material You') 2021; M3 Expressive May 2025. consumer (platform design language with open-source implementations). <https://m3.material.io>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Centralised Google team; open-source implementations per platform (Compose, MDC-Android, Flutter, material-web). Expressive was framed as an expansion of M3, not a new version. material-web is in maintenance mode pending new maintainers.
- Does best:
  - Reference -> system -> component token tiers, now the default mental model across the industry.
  - Algorithmic colour: HCT tonal palettes generate accessible light and dark schemes from one seed, including from wallpaper.
  - Role-based colour naming with explicit on-color pairs, which makes contrast a property of the system rather than of each screen.
  - Theme Builder and token export close the design-to-code loop.
- Falls short:
  - Web implementation (material-web) is in maintenance mode, so the web story lags Android (repo README).
  - Documentation site renders only with JavaScript, which hurts crawlers and AI agents (observed 2026-11-29).
  - Strong defaults produce 'looks like Google' sameness; Material Theming (2018) was itself the response to that complaint (9to5Google I/O 2018 coverage).
- For agents: No llms.txt on m3.material.io (404, 2026-11-29). Android developer docs expose .md.txt variants of pages, which are agent-readable.
- Sources: <https://developer.android.com/develop/ui/compose/designsystems/material3>, <https://github.com/material-components/material-web/blob/main/docs/theming/README.md>, <https://github.com/material-components/material-web>, <https://github.com/material-foundation/material-color-utilities>, <https://blog.google/products/android/material-3-expressive-android-wearos-launch/>, <https://9to5google.com/2018/05/11/google-material-design-theming-i-o-roundup/>

## Human Interface Guidelines (HIG)

Apple, 1987 as a printed Macintosh guide (commonly cited; not verified in this pass); current unified cross-platform HIG site 2022; Liquid Glass guidance 2025. consumer (platform guidelines; implementation lives in SwiftUI / UIKit / AppKit). <https://developer.apple.com/design/human-interface-guidelines>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Centralised Apple design team; changes ship with OS releases (WWDC); each page has a change log. No external contribution.
- Does best:
  - Platform-considerations section on every page: one guideline, explicit per-OS deltas.
  - Accessibility settings (Dynamic Type, Increase Contrast, Reduce Transparency) treated as design inputs, not afterthoughts.
  - Per-page change logs make guidance drift auditable.
  - Writing guidance framed around voice versus tone by situation.
- Falls short:
  - No tokens, no component code in the guidelines themselves; teams outside Apple platforms cannot consume it directly.
  - Liquid Glass (2025) drew wide legibility criticism, including a Nielsen Norman Group critique; Apple added an option to reduce transparency in a later update (OSnews, MacRumors).
  - Guidance is prose-heavy with few hard numbers outside typography.
- For agents: No llms.txt (the URL returns an HTML page). Each HIG page has a structured DocC JSON at developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json, which agents can parse (verified 2026-11-29).
- Sources: <https://developer.apple.com/design/human-interface-guidelines/color>, <https://developer.apple.com/design/human-interface-guidelines/dark-mode>, <https://developer.apple.com/design/human-interface-guidelines/typography>, <https://developer.apple.com/design/human-interface-guidelines/writing>, <https://developer.apple.com/design/human-interface-guidelines/buttons>, <https://developer.apple.com/design/human-interface-guidelines/materials>, <https://www.osnews.com/story/143522/liquid-glass-is-cracked-and-usability-suffers-in-ios-26/>, <https://www.macrumors.com/2025/09/17/ios-26-liquid-glass-critiques/>, <https://developer.apple.com/design/human-interface-guidelines/components>

## Polaris

Shopify, 2017 (Polaris React); unified web components early access May 2025, stable Oct 2025. enterprise / platform (third-party app ecosystem). <https://shopify.dev/docs/api/polaris>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Centralised. Polaris React repo archived and unmaintained, no contributions accepted; web components are versioned with the Shopify API version (e.g. 2025-10) and App Home loads them from Shopify's CDN, so apps always get the latest design.
- Does best:
  - Evergreen distribution: components load from a CDN so every app inherits design updates without upgrading.
  - One API, many surfaces: same component code renders in each surface's own design system.
  - Framework-agnostic web components with no React runtime cost in extensions.
  - Lint tooling (stylelint-polaris) enforcing token use and a VS Code extension.
- Falls short:
  - Developers report missing features versus React, e.g. table bulk actions (community.shopify.dev thread).
  - React library deprecated with no further maintenance, forcing migrations (repo README).
  - Design guidance (content, patterns) was richer on the archived site than on the new reference docs.
- For agents: Shopify AI Toolkit: Dev MCP server (@shopify/dev-mcp, local, no auth) plus agent skills including shopify-polaris-app-home, -admin-extensions, -checkout-extensions, -customer-account-extensions; validates code against schemas. shopify.dev pages have .md variants. No llms.txt at polaris-react.shopify.com (redirects).
- Sources: <https://shopify.dev/docs/api/app-home/polaris-web-components>, <https://shopify.dev/changelog/blog/polaris-unified-and-for-the-web>, <https://raw.githubusercontent.com/Shopify/polaris/HEAD/README.md>, <https://raw.githubusercontent.com/Shopify/polaris/HEAD/polaris-tokens/README.md>, <https://shopify.dev/docs/api/ai-toolkit>, <https://community.shopify.dev/t/is-anyone-else-disappointed-with-polaris-web-components-so-many-missing-features/23687>

## Primer

GitHub, about 2016-2017 (Primer CSS predates Primer React; first-release date not verified in this pass). enterprise / product (open source). <https://primer.style>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Central Primer team at GitHub with open-source contributions welcomed. Lifecycle: experimental -> alpha (safe for production, breaking changes expected) -> beta -> stable (breaking change = major bump with migration path) -> deprecated (removal planned, alternatives documented, console warning). Two implementations kept in sync: Primer React and Primer ViewComponents (Rails).
- Does best:
  - Most complete accessibility theming in the batch: high-contrast, colourblind and tritanopia themes as first-class token sets.
  - Explicit, documented token grammar that tells you a token's tier from its name.
  - Published lifecycle with criteria, plus status badges per platform on each page.
  - Official MCP server (@primer/mcp, first published Aug 2025) exposing tokens, components and patterns to agents.
- Falls short:
  - Costly styling migration: styled-components and the sx prop were removed in v38 in favour of CSS Modules, with a temporary @primer/styled-react bridge (GitHub discussion #7086, GitHub engineering blog).
  - Two parallel implementations (React and Rails) mean features and docs can lag on one platform.
  - No llms.txt (404, 2026-11-29); llms-full.txt URL returns the HTML site.
- For agents: @primer/mcp server (stdio, npx @primer/mcp@latest) for tokens, components and patterns; can run locally or in GitHub Actions. No llms.txt.
- Sources: <https://primer.style/product/primitives/token-names>, <https://raw.githubusercontent.com/primer/primitives/main/README.md>, <https://primer.style/product/components/button>, <https://raw.githubusercontent.com/primer/react/main/packages/mcp/README.md>, <https://registry.npmjs.org/@primer/mcp>, <https://primer.style/guides/component-lifecycle>, <https://github.blog/engineering/architecture-optimization/improving-site-performance-by-shipping-more-css/>, <https://github.com/primer/react/discussions/7086>

## Atlassian Design System (ADS)

Atlassian, AtlasKit components date to about 2016-2017; atlassian.design new home announced 2020 (developer community post); tokens 1.0 about 2023. enterprise / product (public docs and packages; internal contribution only). <https://atlassian.design>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Centralised ADS team; contributions only from Atlassians (fixes and small enhancements; new components or patterns may be declined), external users use a feedback collector; ecosystem changes announced as RFCs on the developer community. Release phases Early Access -> Beta -> General Availability, then Intent to Deprecate -> Deprecated; no GA feature removed without an announced deprecation period. Tokens: deprecated in a minor, soft-deleted (still works, raises lint errors) in the next minor, deleted in the next major.
- Does best:
  - Most readable semantic token grammar in the batch, with an explicit emphasis ladder and interaction-state suffixes.
  - Graduated token deprecation (deprecate -> soft-delete -> delete) backed by ESLint and a UI styling standard plugin.
  - Agent-ready docs: llms.txt split into tokens, primitives, components, styling and a11y files, with a hard instruction to use only listed tokens.
  - Non-colour theming (density, reduced motion, typography) treated as themes.
- Falls short:
  - Closed contribution model: outside contributors are not accepted (contribution page).
  - Long migrations: legacy typography, tokens 1.0 and icon changes each required action from app developers (developer community announcements).
  - Primitives package split into compiled and legacy variants, adding confusion during migration (llms.txt marks the legacy one deprecated).
- For agents: llms.txt with split files (llms-tokens, -primitives, -components, -styling, -a11y). Official ADS MCP server @atlaskit/ads-mcp ('to develop apps and user interfaces matching the Atlassian style'), first published June 2025.
- Sources: <https://atlassian.design/llms.txt>, <https://atlassian.design/llms-tokens.txt>, <https://atlassian.design/foundations/tokens/design-tokens>, <https://atlassian.design/contribution>, <https://atlassian.design/release-phases>, <https://developer.atlassian.com/platform/forge/design-tokens-and-theming/>, <https://registry.npmjs.org/@atlaskit/ads-mcp>

## Base (and Base Web)

Uber, Base Web repo created March 2018; public introduction April 2019. consumer + internal tools (open-source web library; design site largely internal). <https://base.uber.com (design system); https://baseweb.design (React library)>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Centralised Uber design platform team; the public repo mirrors internal development and maintainers say they are limiting engagement; Uber developers use internal channels. npm baseui latest 18.2.0 (July 2026).
- Does best:
  - Overrides API: a uniform escape hatch for every sub-element, widely copied (it predates and resembles slot-props patterns in MUI and others).
  - Atomic CSS via Styletron for small payloads on slow networks.
  - Typed theme with explicit foundation / semantic / component colour tiers and a deprecated group for safe renames.
- Falls short:
  - Public engagement is limited; issues from outside are de-prioritised (repo README).
  - Design guidance at base.uber.com is not readable without JavaScript and much of Base is internal, so cross-platform (iOS/Android) details are not public.
  - Styletron is an uncommon styling engine, raising adoption cost outside Uber.
- For agents: Nothing public found (no llms.txt, no MCP) as of 2026-11-29.
- Sources: <https://www.uber.com/blog/introducing-base-web>, <https://github.com/uber/baseweb>, <https://raw.githubusercontent.com/uber/baseweb/main/src/themes/types.ts>, <https://api.github.com/repos/uber/baseweb>, <https://registry.npmjs.org/baseui>

## Gestalt

Pinterest, repo created February 2018 (GitHub). consumer (open-source React library). <https://gestalt.pinterest.systems>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Central Pinterest team, open-source on GitHub with release notes per component; ships eslint-plugin-gestalt, stylelint-plugin-gestalt and gestalt-codemods for migrations. The public site now labels itself legacy documentation and points to a Gestalt 2.0 site; the tokens page asks for an internal sign-in (observed 2026-11-29).
- Does best:
  - Component quality checklist printed on each page (Figma ready, responsive, adaptive, docs) makes maturity visible per platform.
  - Localization as a standard section on every component page.
  - Codemods plus lint plugins shipped with the system to automate migrations.
  - Dedicated data-visualisation token tier.
- Falls short:
  - Public documentation is marked legacy and parts (tokens) now require internal sign-in, so outside readers lose access (observed 2026-11-29).
  - Two parallel token sets (classic and visual refresh) increase complexity during the transition (token folders).
  - Playful palette names (cosmicore, roboflow) are memorable but not self-describing.
- For agents: No llms.txt (URL returns HTML). Third-party listings exist (Algolia DocSearch MCP index, skills marketplaces) but nothing official found.
- Sources: <https://gestalt.pinterest.systems/web/button>, <https://github.com/pinterest/gestalt>, <https://raw.githubusercontent.com/pinterest/gestalt/master/packages/gestalt-design-tokens/README.md>, <https://raw.githubusercontent.com/pinterest/gestalt/master/packages/gestalt-design-tokens/tokens/classic/sema-color-light.json>, <https://api.github.com/repos/pinterest/gestalt/contents/packages/gestalt-design-tokens/tokens/classic>, <https://gestalt.pinterest.systems/foundations/design_tokens/overview>

## Paste

Twilio, 2019 (repo July 2019; tokens package August 2019). enterprise / product (open source, MIT). <https://github.com/twilio-labs/paste (paste.twilio.design now 301-redirects here)>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Open source, PRs welcome, changesets required per package, Chromatic-hosted Storybook. Status changed in 2026: commits in July 2026 retire the docs site, and an August 2026 commit states Paste is no longer actively maintained. Last @twilio-paste/core release 21.5.0 (Aug 2025). paste-dsys.com is an unaffiliated community fork.
- Does best:
  - Patterns layer between components and products (delete, confirmation, empty and error states, filters), each with decision guidance.
  - Content foundation with a word list and content checklist, not only voice principles.
  - Multi-brand theming from one token set (Twilio, SendGrid, evergreen).
  - Early AI experience guidelines with chat components (AI chat log, chat composer).
- Falls short:
  - No longer actively maintained and docs site retired (commit 080ab85, Aug 2026); adopters face an unsupported dependency.
  - Paste-specific styling primitives (token-only style props) lock product code to the system's API.
  - Docs now live as MDX source in the repo, which is harder to browse than the old site.
- For agents: Experiences / Artificial Intelligence guidance with AI chat components; an 'assistant' page existed in the docs site source. No llms.txt or MCP found.
- Sources: <https://raw.githubusercontent.com/twilio-labs/paste/main/README.md>, <https://github.com/twilio-labs/paste/commit/080ab853ecbe94008f8337c68d917d4e1f637d85>, <https://raw.githubusercontent.com/twilio-labs/paste/main/packages/paste-design-tokens/tokens/global/background-color.yml>, <https://api.github.com/repos/twilio-labs/paste/contents/packages/paste-website/src/pages/patterns>, <https://raw.githubusercontent.com/twilio-labs/paste/main/packages/paste-website/src/pages/components/button/index.mdx>, <https://raw.githubusercontent.com/twilio-labs/paste/main/packages/paste-website/src/pages/experiences/artificial-intelligence/index.mdx>, <https://registry.npmjs.org/@twilio-paste/core>, <https://paste-dsys.com/>

## Design Language System (DLS)

Airbnb, 2016 (native app relaunch on April 17, per Karri Saarinen's article). consumer (internal; known from public writing only). <https://airbnb.design (design blog; no public component docs)>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Started as a small dedicated group of designers and engineers in an off-site sprint; later a central DLS team. By 2018 product teams under deadline built their own components, duplicating work. Since about 2021 the Ghost Platform server-driven UI sends sections, screens and actions over one shared GraphQL schema (Viaduct) to web, iOS and Android, which render them with native components.
- Does best:
  - Four principles (unified, universal, iconic, conversational) that became a template for design-principle writing.
  - Organism-level components with required and optional elements, rejecting unconstrained atoms.
  - Base + variant component pattern as a cure for prop bloat.
  - Server-driven UI on top of the design system, so layout and sections ship without app releases.
- Falls short:
  - Own lessons (2016): table-row components were under-designed and multiplied inconsistently; Sketch symbols were hard to maintain; documentation lagged.
  - Adoption decay under deadline pressure in 2018, with teams forking components (React Conf 2019 coverage).
  - Nothing public to consume: no tokens, docs or packages.
- For agents: Nothing public found.
- Sources: <https://airbnb.design/building-a-visual-language/ (read via archive.org snapshot 2024-05-22; live site did not resolve 2026-11-29)>, <https://www.infoq.com/news/2020/02/airbnb-design-system-react-conf>, <https://www.infoq.com/news/2021/07/airbnb-server-driven-ui>

## Encore

Spotify, public writing from 2020 (spotify.design article 'Reimagining design systems at Spotify', now redirecting to a 404); exact launch not verified. consumer (internal; known from engineering and design writing). <no public docs; writing at https://engineering.atspotify.com>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Federated by design: Spotify values team autonomy, so Encore leans towards customisation over configuration, with local systems owning segment needs on a common foundation (2021 and 2024 posts).
- Does best:
  - Named the customisation-versus-configuration trade-off and offers an explicit ladder (config -> slots -> custom).
  - 'Family of systems' / local-systems model for a company with very different products (consumer app, ads, creator tools).
  - Candid public writing on where component-level accessibility stops working.
- Falls short:
  - Self-reported: leaning on customisation weakens cohesion; many-prop components are hard to predict (2023 posts).
  - Accessibility depends partly on product teams following docs (2023 accessibility post).
  - No public docs or tokens; the original spotify.design article URL now 404s (2026-11-29).
- For agents: Nothing public found.
- Sources: <https://engineering.atspotify.com/2023/05/multiple-layers-of-abstraction-in-design-systems>, <https://engineering.atspotify.com/2023/03/encore-x-accessibility-a-balancing-act>, <https://engineering.atspotify.com/2024/02/applying-the-facade-pattern-on-spotify-for-artists>, <https://engineering.atspotify.com/2021/04/customization-vs-configuration-in-evolving-design-systems>

## Orbit

Kiwi.com, 2018 (repo and npm package created February-March 2018). consumer / travel (open-source React library). <https://orbit.kiwi (domain did not resolve on 2026-11-29; docs source in the GitHub repo)>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Central Orbit team, open source, lerna monorepo with changelog; ships ESLint and Babel plugins, a Tailwind preset and tracking. Activity slowed: last publish October 2025, last commit January 2026 (GitHub, checked 2026-11-29).
- Does best:
  - A written component-doc template that every page follows, including 'when not to use' with alternatives.
  - Theme generation from a tiny foundation object, useful for white-label and partner brands.
  - Tailwind preset exposing the same foundations to utility-CSS users.
  - Cursor rules file for accessibility docs in the repo, an early in-repo AI-agent rule.
- Falls short:
  - Docs domain orbit.kiwi does not resolve (DNS ENOTFOUND, 2026-11-29); public guidance only reachable as repo source.
  - Release activity has slowed (last publish Oct 2025).
  - No data-visualisation or motion foundation.
- For agents: Repo contains .cursor/rules/accessibility-docs.mdc (agent rule for writing accessibility docs). No llms.txt or MCP.
- Sources: <https://github.com/kiwicom/orbit>, <https://raw.githubusercontent.com/kiwicom/orbit/master/readme.md>, <https://raw.githubusercontent.com/kiwicom/orbit/master/packages/orbit-design-tokens/README.md>, <https://raw.githubusercontent.com/kiwicom/orbit/master/packages/orbit-tailwind-preset/README.md>, <https://raw.githubusercontent.com/kiwicom/orbit/master/docs/src/documentation/03-components/component.md.template>, <https://registry.npmjs.org/@kiwicom/orbit-components>

## Blade

Razorpay (India), 2020 (current repo created January 2020; an older private blade-old is deprecated). enterprise / fintech (open source, MIT). <https://blade.razorpay.com (Storybook-based docs)>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Central Razorpay design-system team; contributions open; 17 public RFCs; frequent releases (12.131.0 in Nov 2026). Adoption measured with Figma and browser coverage tools and an ESLint plugin.
- Does best:
  - Most complete AI distribution in the batch: an MCP server, now superseded by a Claude Code plugin and Agent Skills that read docs lazily per component.
  - Coverage measurement in both Figma (plugin) and production (browser extension).
  - Public RFCs and per-component API decision records explain why the API is shaped the way it is.
  - One component API across React web and React Native.
- Falls short:
  - Blade MCP was moved to maintenance mode in favour of skills, so early adopters must switch integration (README).
  - Storybook-only docs mix guidance with engineering detail and are hard for non-engineers to browse.
  - Deep semantic token paths (colors.interactive.background.positive.fadedHighlighted) are long to type and read.
- For agents: blade-plugin: Claude Code plugin and Agent Skills ('blade', 'blade-svelte') installable with npx skills add razorpay/blade, covering components, patterns, tokens, upgrades, scaffolding and Figma-to-code; @razorpay/blade-mcp (maintenance mode) can generate the skill (create_blade_skill).
- Sources: <https://raw.githubusercontent.com/razorpay/blade/master/README.md>, <https://raw.githubusercontent.com/razorpay/blade/master/rfcs/2021-01-04-tokens-naming-convention.md>, <https://raw.githubusercontent.com/razorpay/blade/master/packages/blade/src/tokens/theme/bladeTheme.ts>, <https://raw.githubusercontent.com/razorpay/blade/master/packages/blade-plugin/README.md>, <https://api.github.com/repos/razorpay/blade>, <https://registry.npmjs.org/@razorpay/blade>

## Asphalt (Asphalt Aloha)

Gojek (GoTo, Indonesia), Asphalt first; 'Aloha' next version previewed 2019 (per a Dribbble post seen in search, not opened). consumer super-app (public overview site; system internal). <https://asphalt.gojek.io>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Central DLS team serving three super-apps (consumer, driver, merchant) across many products; details not public.
- Does best:
  - Theming by user type (consumer, driver, merchant) from one system, a pattern for multi-sided marketplaces.
  - Explicit physical model for elevation (single perpendicular light source).
- Falls short:
  - Public site is thin: component pages 'coming soon', no tokens or code docs (2026-11-29).
  - Sources beyond the overview site are mostly third-party or personal portfolio posts, so claims are weakly triangulated.
- For agents: Nothing public found.
- Sources: <https://asphalt.gojek.io>, <https://asphalt.gojek.io/pages/foundations.html>, <https://asphalt.gojek.io/pages/principles.html>, <https://asphalt.gojek.io/pages/components.html>, <https://uxdesign.cc/of-dreams-deadlines-and-a-design-system-baf14eb9ad1d (search snippet only)>

## Duxton

Grab (Singapore / Southeast Asia), default Grab design system since late 2023. consumer super-app (internal; known from Figma case study and Grab stories). <no public docs>

- Tokens: [object Object]
- Components: [object Object]
- Governance: About 170 designers and 380 engineers in cross-functional pods (consumer, driver, merchant) plus horizontal systems and localisation teams; dashboards track Duxton adoption by screen and by team. About 50% of the consumer app built with Duxton SDK components by H2 2025 (Figma case study quote from Grab).
- Does best:
  - Adoption measured per screen and team, with a public number (about 50% of the consumer app).
  - Hyperlocal flex built into components for multi-country Southeast Asia.
  - Grab open-sourced TalkToFigma MCP (agent <-> Figma read and write; about 7.1k GitHub stars, 2026-11), used internally by about 1.7k people weekly.
- Falls short:
  - No public documentation or tokens; all claims come from Grab's own or Figma's marketing (single-perspective sources).
  - Half the app still outside the system two years after it became default (by Grab's own figure).
- For agents: TalkToFigma MCP (github.com/grab/cursor-talk-to-figma-mcp, open source since 2025) connects Cursor, Claude Code and Codex to Figma for reading designs and bulk edits such as text replacement and component swaps; Grab is exploring AI tools to ease Duxton adoption and contributions.
- Sources: <https://www.figma.com/customers/how-grab-scales-hyperlocal-experiences-across-southeast-asia-with-figma-and-ai/>, <https://www.grab.com/inside-grab/stories/a-grab-engineer-built-this-design-tool-for-his-team-now-were-improving-it-for-everyone/>, <https://api.github.com/repos/grab/cursor-talk-to-figma-mcp>

## NeoPOP

CRED (India), 2022 (web, Android, iOS and Flutter repos created June 2022). consumer / fintech (open-source component libraries). <https://playground.cred.club>

- Tokens: [object Object]
- Components: [object Object]
- Governance: CRED design team; open source but low activity: iOS last pushed July 2022, web October 2023, Android July 2024, Flutter March 2024 (GitHub, 2026-11-29).
- Does best:
  - A brand-led visual language (neo-brutalist 'POP' elevation) shipped as code on four platforms at once.
  - Shows a design system as brand expression rather than neutral infrastructure.
- Falls short:
  - Effectively unmaintained publicly (last pushes 2022-2024).
  - Mobile-only web components; no published accessibility guidance.
  - Depends on styled-components.
- For agents: Nothing found.
- Sources: <https://raw.githubusercontent.com/CRED-CLUB/neopop-web/main/README.md>, <https://api.github.com/repos/CRED-CLUB/neopop-web>, <https://api.github.com/repos/CRED-CLUB/neopop-ios>, <https://api.github.com/repos/CRED-CLUB/neopop-flutter>

## Radix (Primitives, Themes, Colors)

WorkOS (originally Modulz), Primitives repo June 2020; Themes repo June 2023. headless (Primitives) + open-source styled library (Themes). <https://www.radix-ui.com>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Maintained by WorkOS after the Modulz team was acquired; slower release pace and open-issue backlog led to public debate in 2025 about relying on it, while WorkOS says it is investing (DEV Community summary, secondary). Several original authors went on to build Base UI (v1.0 reported Dec 2025; @base-ui/react 1.9.0 Oct 2026). The unified radix-ui package is current (1.8.1, Oct 2026).
- Does best:
  - The 12-step colour scale with a fixed job per step, copied by shadcn, Tailwind-based kits and many in-house systems.
  - Parts-based anatomy plus asChild and data-state attributes: the template for modern headless APIs.
  - Per-part API tables that list data attributes and CSS variables, so styling hooks are documented, not discovered.
- Falls short:
  - Maintenance confidence: 2025 commentary (including a co-creator, as reported second-hand) called it a liability for new projects (DEV Community).
  - Themes ships no content, data-viz or pattern guidance; it is a component kit, not a full system.
  - Fixed 12 steps can be too coarse or too fine for brand palettes outside the provided hues.
- For agents: No llms.txt (URL returns HTML, 2026-11-29). Reached by agents mostly through shadcn's registry, MCP and skills.
- Sources: <https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale>, <https://www.radix-ui.com/themes/docs/theme/overview>, <https://www.radix-ui.com/primitives/docs/components/dialog>, <https://api.github.com/repos/radix-ui/primitives>, <https://registry.npmjs.org/radix-ui>, <https://dev.to/mashuktamim/is-your-shadcn-ui-project-at-risk-a-deep-dive-into-radixs-future-45ei>

## shadcn/ui

shadcn (Vercel), 2023 (repo January 2023). open-source code distribution (copy-paste components over headless primitives). <https://ui.shadcn.com>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Single-maintainer-led open source (about 129k GitHub stars, 2026-11). No versioning of your copies: the CLI adds or diffs components, the 'default' style is deprecated in favour of 'new-york', and style cannot change after init. Registry system lets anyone publish compatible components (namespaces, auth, an open registry index).
- Does best:
  - Copy-paste distribution ('not a component library; how you build your component library') that ends wrapper and override fights.
  - Registry spec (registry.json, registry-item.json) turning distribution into a protocol any team can host.
  - AI-first: llms.txt, .md docs, an MCP server for browsing and installing from registries, agent skills, and Open in v0.
  - Semantic surface/foreground token pairing that keeps contrast pairs explicit.
- Falls short:
  - Upstream updates are manual for the layer you own; copies drift from the source (its own FAQ addresses this).
  - Visual sameness: default style is now so common that unmodified apps look alike (widely discussed; no single primary source opened).
  - Dependence on Radix maintenance raised risk in 2025; mitigated by Base UI support (DEV Community article; docs intro now cites @base-ui/react).
- For agents: llms.txt; Markdown twin for every page; shadcn MCP server (browse, search, install from any registry; works with Claude Code, Cursor, VS Code Copilot, Codex); Registry MCP; Skills page for AI assistants; Open in v0.
- Sources: <https://ui.shadcn.com/llms.txt>, <https://ui.shadcn.com/docs>, <https://ui.shadcn.com/docs/theming>, <https://ui.shadcn.com/docs/components-json>, <https://api.github.com/repos/shadcn-ui/ui>, <https://registry.npmjs.org/shadcn>

## Chakra UI

Chakra Systems (Segun Adebayo and team), 2019 (repo August 2019); v3 October 2024. open-source styled library. <https://chakra-ui.com>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Open source, small core team that also maintains Ark UI, Zag.js and Panda CSS; v3 was a breaking rewrite with a migration guide; frequent releases (3.38.0, Nov 2026).
- Does best:
  - Recipe and slot-recipe model: variants declared as data, applied per part.
  - Semantic token set small enough to memorise (bg / fg / border with emphasis steps).
  - Shared behaviour layer with Ark UI, so styled and headless tracks stay in step.
  - Split llms files and an official MCP server.
- Falls short:
  - v3 was a large breaking rewrite (v2 to v3 migration doc), costly for existing apps.
  - Runtime CSS-in-JS heritage; the move to a Panda-style system changes how teams author styles.
  - No content, pattern or data-viz guidance beyond chart components.
- For agents: llms.txt with llms-full, -components, -charts, -styling, -theming, -v3-migration; official MCP server @chakra-ui/react-mcp (first published July 2025).
- Sources: <https://chakra-ui.com/llms.txt>, <https://chakra-ui.com/llms-theming.txt>, <https://registry.npmjs.org/@chakra-ui/react>, <https://registry.npmjs.org/@chakra-ui/react-mcp>, <https://api.github.com/repos/chakra-ui/chakra-ui>

## Mantine

Mantine (Vitaly Rtishchev and contributors), 2021 (repo January 2021); v9 current. open-source styled library. <https://mantine.dev>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Open source led by its creator; the roadmap is private and only available to the team (FAQ). Frequent majors (v9) with migration guides.
- Does best:
  - Styles API: every inner element is a named selector you can target with classNames or styles, inline or theme-wide.
  - Breadth: 100+ components and about 84 hooks in one coherent package family (dates, charts, forms).
  - Task-shaped FAQ pages that agents and people can hit directly.
- Falls short:
  - Roadmap is private (FAQ), which limits planning for adopters.
  - Fixed 10-shade requirement forces palette fitting.
  - Limits on mixing with third-party styling engines (FAQ on Emotion/styled-components/Tailwind).
- For agents: llms.txt index with one Markdown file per page under /llms/, and llms-full.txt; no MCP found.
- Sources: <https://mantine.dev/llms.txt>, <https://mantine.dev/llms/theming-colors.md>, <https://mantine.dev/llms/styles-styles-api.md>, <https://mantine.dev/llms/q-ten-shades-per-color.md>, <https://registry.npmjs.org/@mantine/core>, <https://api.github.com/repos/mantinedev/mantine>

## Ark UI

Chakra team (Segun Adebayo, Christian Busch), 2022 (repo October 2022). headless (multi-framework). <https://ark-ui.com>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Open source (MIT), maintained by the Chakra team; frequent releases (5.40.1, Nov 2026).
- Does best:
  - One headless API for React, Vue, Svelte and Solid, powered by framework-agnostic state machines.
  - Exemplary agent docs: per-framework full files and per-page Markdown.
  - MCP server exposing components, examples and a styling guide (data attributes and CSS variables).
- Falls short:
  - No styling or design guidance at all; teams must build the system layer.
  - State-machine abstraction (Zag.js) adds a concept teams must learn to extend behaviour.
  - Smaller adoption than Radix (about 5.5k stars vs about 19.6k, GitHub 2026-11).
- For agents: llms.txt plus llms-react/-vue/-svelte/-solid.txt and per-page Markdown; MCP server @ark-ui/mcp (stdio) with list_components, list_examples, get_example, styling_guide.
- Sources: <https://ark-ui.com/llms.txt>, <https://ark-ui.com/llms.txt/overview/about>, <https://ark-ui.com/llms.txt/guides/composition>, <https://ark-ui.com/llms.txt/ai/mcp-server>, <https://registry.npmjs.org/@ark-ui/react>

## Headless UI

Tailwind Labs, 2020 (repo September 2020); v2 current. headless. <https://headlessui.com>

- Tokens: [object Object]
- Components: [object Object]
- Governance: Tailwind Labs; React docs on v2 while Vue docs remain on v1; last npm release 2.2.10 (April 2026), slower than peers.
- Does best:
  - Smallest useful headless set, tuned to utility-first styling.
  - Pairs with Tailwind's commercial styled templates, showing a headless-plus-paid-styling business model.
- Falls short:
  - Vue support lags (v1 docs).
  - Narrow catalogue (16 components) compared with Radix, Ark or React Aria.
  - Release cadence has slowed (last release April 2026).
- For agents: No llms.txt (URL returns a 404 page, 2026-11-29); nothing else found.
- Sources: <https://headlessui.com/>, <https://api.github.com/repos/tailwindlabs/headlessui>, <https://registry.npmjs.org/@headlessui/react>

## Open UI

W3C Community Group, 2019 (repo May 2019). standards research (not a design system; informs headless libraries and browsers). <https://open-ui.org>

- Tokens: [object Object]
- Components: [object Object]
- Governance: W3C Community Group process; proposals 'graduate' to browser standards work. Graduated: Customizable Select, Popover API, Invoker Commands, Interest Invokers, popover=hint. Active: Combobox, Menu elements, Toolbar element, Focusgroup, others.
- Does best:
  - Cross-system research (Component Name Matrix) that any design system can use to name things the way the industry does.
  - Turns design-system pain (custom selects, popovers) into native platform features, shrinking what systems must build.
- Falls short:
  - Standards pace: proposals take years to reach all browsers.
  - Not consumable as a design system; no tokens, styles or code to install.
- For agents: None.
- Sources: <https://open-ui.org/>, <https://api.github.com/repos/openui/open-ui>

## IBM Carbon

IBM, 2017. enterprise, open source (Apache-2.0), multi-framework (React, Web Components). <https://carbondesignsystem.com>

- Tokens: Four themes (White, Gray 10, Gray 90, Gray 100). Core tokens named by UI role with $ prefix ($background, $layer-01, $field-02) and state/level suffixes; component tokens are reserved for their own component; a separate AI token set lives inside the main themes.
- Components: Shared design language implemented in React and Web Components, with Sass component tokens; Carbon Labs for incubating work.
- Governance: Central IBM team with open-source contribution on GitHub; Carbon Labs as an incubation track before stable.
- Does best:
  - Layering model: tokens numbered by surface depth so nested containers stay legible in all four themes.
  - Carbon for AI: an AI label, explainability popover, AI-styled variants of core inputs, and revert-to-AI behaviour.
  - Carbon MCP (repo created Jan 2026) gives agents current components, tokens, icons and guidance; docs ship as Markdown with an llms.txt index.
- Falls short:
  - RTL guidance is still an open request; RTL fixes arrive component by component.
  - AI label rename (from 'AI Slug') not yet carried into code and Figma until it reaches stable, so names differ across surfaces.
  - Carbon MCP roadmap still lists Carbon Patterns context and v10-to-v11 agentic migration as planned, not shipped.
- For agents: {"mcp":"Carbon MCP (carbon-design-system/carbon-mcp); docs on concepts, setup, prompts and token conservation","llms_txt":true,"ai_design_guidance":"Carbon for AI: AI label, explainability, AI styling used only to identify AI, never as decoration","other":"Carbon Figma Tools: AI Figma-to-Carbon-React and v11 compliance checks (per llms.txt)"}
- Sources: <https://carbondesignsystem.com/elements/color/tokens/>, <https://carbondesignsystem.com/guidelines/carbon-for-ai/>, <https://carbondesignsystem.com/llms.txt>, <https://www.carbondesignsystem.com/getting-started/carbon-mcp/overview.md>, <https://github.com/carbon-design-system/carbon-mcp>

## Salesforce Lightning Design System (SLDS 1 and SLDS 2)

Salesforce, 2015. enterprise platform design system (CSS framework + Lightning Base Components). <https://www.lightningdesignsystem.com>

- Tokens: SLDS 1: design tokens (--lwc- syntax) plus component styling hooks (--slds-c-*). SLDS 2: semantic global styling hooks in the --slds namespace as CSS custom properties, named namespace/scope/category/property/.../state/range; tokens are not in SLDS 2 themes.
- Components: Lightning Base Components (preferred) and CSS blueprints; SLDS 2 separates structure from theme so themes (Cosmos default, Lightning Blue in SLDS 1) swap without markup changes.
- Governance: Central Salesforce UX; enforcement through SLDS Linter (rule sets, bulk fixes) and SLDS Validator.
- Does best:
  - Structure/theme separation through semantic styling hooks, with fallbacks to raw values.
  - Enforcement tooling as part of the system: SLDS Linter with bulk auto-fix, also wired into agent skills.
  - User-controlled density as a system-level setting.
- Falls short:
  - SLDS 2 does not support component-level styling hooks; orgs relying on them are told to stay on SLDS 1 themes for now.
  - SLDS 2 not available on Experience Cloud at time of the comparison guide.
  - SLDS Linter parses only HTML and CSS; React coverage limited.
  - Public source repo archived; the open blueprint codebase is no longer the place to contribute.
- For agents: {"mcp":"No standalone SLDS MCP; SLDS knowledge reaches agents via Salesforce DX MCP Server LWC tools (beta; SLDS 2 uplift fix tool non-GA)","llms_txt":false,"ai_design_guidance":"Trailhead calls SLDS 2 the foundation of Salesforce's agentic design system; next-gen components for agent-first experiences","other":"Agentforce Vibes skills applying-slds and validating-slds (scored report; linter = 30% of score)"}
- Sources: <https://trailhead.salesforce.com/content/learn/modules/salesforce-lightning-design-system-2-for-developers/explore-salesforce-lightning-design-system-2>, <https://github.com/salesforce-ux/design-system>, <https://github.com/salesforce-ux/slds-linter>, <https://www.npmjs.com/package/@salesforce-ux/slds-linter>, <https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds1-slds2.html>

## Microsoft Fluent (Fluent 1 and Fluent 2)

Microsoft, 2016. enterprise, cross-platform (Web React v9, Web Components, iOS, Android, Windows). <https://fluent2.microsoft.design>

- Tokens: Two layers: global tokens (context-agnostic raw values) and alias tokens (semantic, can bundle many values such as shadow or type). Supports light, dark, high-contrast and brand themes.
- Components: Per-platform implementations (React v9, Web Components, iOS, Android, Windows) sharing one design language; Fluent 1 remains linked from the footer.
- Governance: Central Microsoft design team; open-source code on GitHub.
- Does best:
  - Treats prompt and system-behaviour writing ('content engineering') as a design-system discipline, with eval guidance.
  - AI harm taxonomy (six categories) tied to review scoring; failing 'prevent overreliance' fails the review.
  - AI chat component family (chat input, Copilot message, citations, ghost text, prompt starters) listed in the docs.
- Falls short:
  - AI component usage pages redirect to a Microsoft login, so external teams cannot read them.
  - Long-open RTL defects, including RTL support for motion APIs.
  - No real llms.txt (path serves the HTML app shell) and no first-party MCP server found.
- For agents: {"mcp":"None found","llms_txt":false,"ai_design_guidance":"AI harm guidance, content engineering (system prompts, evals), AI chat components (login-gated)","other":"Microsoft Learn agent guidelines say to build agents on Fluent UI React v9"}
- Sources: <https://fluent2.microsoft.design/design-tokens>, <https://fluent2.microsoft.design/>, <https://fluent2.microsoft.design/ai-harm/>, <https://fluent2.microsoft.design/content-engineering/>, <https://fluent2.microsoft.design/sitemap-0.xml>, <https://github.com/microsoft/fluentui>

## Adobe Spectrum (Spectrum 1 and Spectrum 2)

Adobe, 2019. enterprise, multi-implementation (React Spectrum, Spectrum Web Components, Spectrum CSS). <https://spectrum.adobe.com>

- Tokens: Tokens and component schemas held as 'design data' in adobe/spectrum-design-data; values resolve by colour scheme, scale (medium/large) and contrast; S2 token data graduated to main.
- Components: Three implementations; React Spectrum S2 uses a build-time style macro that emits classes from S2 tokens; Spectrum Web Components switch via sp-theme system 'spectrum-two'.
- Governance: Central Adobe Spectrum team; schemas and registry vocabulary as a controlled contract.
- Does best:
  - Design data as a product: tokens plus component schemas (variants, sizes, states) with a controlled vocabulary.
  - Offline MCP server that suggests existing tokens before inventing new ones and resolves values in context.
  - Accessibility layer (React Aria) separated from visual layer.
- Falls short:
  - Spectrum 1/Express and Spectrum 2 token packages cannot be mixed: S1 component mappings need tokens v14.x, and loading them with S2 globals breaks components.
  - MCP guideline reader may lag the public site (stated by Adobe).
- For agents: {"mcp":"@adobe/design-data-mcp (query, suggest, inspect schema, resolve, guidelines, primer) and @adobe/s2-docs-mcp","llms_txt":"repo-root llms.txt in spectrum-design-data (not on spectrum.adobe.com)","ai_design_guidance":"None found for AI UX patterns","other":"Claude Code / Copilot plugin bundling MCP + design-data skill"}
- Sources: <https://opensource.adobe.com/spectrum-design-data/ai>, <https://opensource.adobe.com/spectrum-web-components/migrating-to-spectrum2>, <https://github.com/adobe/spectrum-design-data>, <https://www.npmjs.com/package/@adobe/design-data-mcp>

## SAP Fiori (SAP Design System)

SAP, 2019. enterprise application design system (web, iOS, Android). <https://www.sap.com/design-system/fiori-design-web/>

- Tokens: Central theming parameters (colours, metrics, fonts) shipped as Less, CSS variables, Sass and JSON per theme; connected to the UI Theme Designer branding tool.
- Components: Multi-technology: SAPUI5/OpenUI5 and UI5 Web Components on web; Fiori for iOS and Android blend platform conventions with SAP patterns.
- Governance: Central SAP design; modular so products extend centrally defined components.
- Does best:
  - Generative AI guidelines scoped to front-end UX: frame output as inspiration, help users verify, cite sources, keep humans in the loop.
  - One theming source feeding many UI frameworks and a branding tool.
  - UI5 MCP server with linter, manifest validation and guideline tools.
- Falls short:
  - Official guideline site returns 403 to non-browser clients, so agents cannot read current guidance directly.
  - Guidance spread over many versioned copies; search surfaces older versions (v1-136, v1-139) alongside newer.
- For agents: {"mcp":"@ui5/mcp-server (UI5/mcp-server): scaffold, API reference, guidelines, linter, manifest validation","llms_txt":false,"ai_design_guidance":"AI and Joule Design foundations: generative AI design principles; site homepage describes a 'compositional design system' for AI-composed experiences","other":"Fiori for iOS/Android carry Joule and in-app AI sections"}
- Sources: <https://web.archive.org/web/2026/https://www.sap.com/design-system/fiori-design-web/>, <https://github.com/SAP/theming-base-content>, <https://github.com/UI5/mcp-server>, <https://github.com/UI5/webcomponents>

## Ant Design

Ant Group, 2015. enterprise React UI library and design language (open source, MIT). <https://ant.design>

- Tokens: Seed tokens (intent) -> Map tokens (derived by algorithms) -> Alias tokens (batch component styling), plus component tokens; algorithms (default, dark, compact) combine; CSS-in-JS with cssVar option; v6 adds zeroRuntime static CSS.
- Components: Large React component set aimed at back-office/admin apps; semantic DOM structure documented for styling hooks.
- Governance: Ant Group core team, very large open-source community (about 100k GitHub stars).
- Does best:
  - Algorithmic theming: a handful of seed values generate the full palette, enabling dark and compact modes by composition.
  - Most complete agent surface found: llms.txt, full and semantic docs, a for-agents page, and an official MCP via @ant-design/cli with 8 tools and 2 prompts.
  - Changelog analysis tool for agents (antd_changelog).
- Falls short:
  - Runtime CSS-in-JS cost led to the v6 zeroRuntime option; teams must choose a styling mode.
  - Recurring RTL defects (329 RTL-titled issues/PRs at time of search).
- For agents: {"mcp":"Official: `antd mcp` from @ant-design/cli (antd_list, antd_info, antd_doc, antd_demo, antd_token, antd_design_md, antd_semantic, antd_changelog)","llms_txt":true,"ai_design_guidance":"for-agents doc","other":"Ant Design X (AI chat components) exists but was not verified in this pass"}
- Sources: <https://ant.design/docs/react/customize-theme>, <https://ant.design/llms.txt>, <https://ant.design/docs/react/mcp.md>, <https://github.com/ant-design/ant-design>

## Atlassian Design System (enterprise aspects)

Atlassian. product-ecosystem design system (Atlassian apps and Marketplace add-ons). <https://atlassian.design>

- Tokens: Hierarchical category.role.variant.state names (color.text.subtle, color.background.brand.bold.hovered); light and dark values; elevation.surface family (raised, overlay, sunken) with paired shadows; read through token().
- Components: Atlaskit packages: components, primitives, CSS-in-JS styling standards; codemods (hypermod) to migrate to tokens.
- Governance: Enforcement through @atlaskit/eslint-plugin-design-system and codemods; licence limits use to Atlassian-integrated add-ons.
- Does best:
  - Migration at scale: codemods plus an ESLint plugin that pushes token usage across codebases.
  - Hosted remote MCP endpoint and local @atlaskit/ads-mcp, including accessibility tooling.
  - Docs sliced by concern for agents.
- Falls short:
  - Licence limits ADS use to add-ons that integrate with Atlassian products; not a general-purpose system.
  - The agent skill built from the docs is internal-only.
  - Token doc example uses a token not in its own list (color.background.disabled), a small docs-drift signal.
- For agents: {"mcp":"Remote https://mcp.atlassian.com/v1/ads/public/mcp and local npx @atlaskit/ads-mcp","llms_txt":true,"ai_design_guidance":"Not checked","other":"internal atlassian-design-system skill"}
- Sources: <https://atlassian.design/llms.txt>, <https://atlassian.design/llms-tokens.txt>, <https://atlassian.design/license>, <https://www.npmjs.com/package/@atlaskit/ads-mcp>

## Elastic UI (EUI)

Elastic, 2017. product design system for Elastic (Kibana, Elastic Cloud); open source. <https://eui.elastic.co>

- Tokens: JavaScript theme object (euiTheme) via Emotion; Borealis default since v100 with semantic tokens (backgroundBaseDisabled, border.radius.control); many legacy shade tokens deprecated; Amsterdam theme removed in 2025.
- Components: React components with Emotion CSS-in-JS; strong data-dense components (data grid, tables, charts via Elastic Charts).
- Governance: Elastic team; public GitHub; theme refresh run as a tracked 'Visual Refresh' meta project.
- Does best:
  - Dense data UI (data grid, tables) for observability and analytics.
  - Ran a full theme replacement (Amsterdam to Borealis) and then removed the old theme, documented in public issues.
- Falls short:
  - Keeping two themes in parity slowed the new theme, per the removal issue.
  - No llms.txt and no first-party MCP found.
- For agents: {"mcp":"None found","llms_txt":false,"ai_design_guidance":"None found","other":null}
- Sources: <https://github.com/elastic/eui>, <https://github.com/elastic/eui/issues/9084>, <https://eui.elastic.co/docs/getting-started/theming/tokens/colors/>

## Red Hat PatternFly

Red Hat, 2017. open-source enterprise design system (hybrid cloud products). <https://www.patternfly.org>

- Tokens: Three layers: palette (never used directly) -> base (numbered, no duplicates per concept) -> semantic (use by default; dark mode for free). Naming --pf-t--[scope]--[component]--[property]--[concept]--[variant]--[state]. Figma variables in the PF6 kit.
- Components: Core CSS + React components; extensions (e.g. ChatBot) as separate packages.
- Governance: Open-source community led by Red Hat.
- Does best:
  - Clear rule on which token layer to use and when to fall back.
  - Chart colour guidance inside the system.
  - PatternFly ChatBot extension and PatternFly MCP server.
- Falls short:
  - RTL demo defects still being cleaned up.
  - No llms.txt; MCP server is young (repo created Oct 2025).
- For agents: {"mcp":"@patternfly/patternfly-mcp (rules and documentation)","llms_txt":false,"ai_design_guidance":"ChatBot extension for conversational UI","other":null}
- Sources: <https://www.patternfly.org/foundations-and-styles/design-tokens/overview>, <https://github.com/patternfly/patternfly-mcp>, <https://www.npmjs.com/package/@patternfly/chatbot>, <https://github.com/patternfly/patternfly-react>

## VMware Clarity

VMware (Broadcom), 2022. enterprise design system, now Angular-only. <https://clarity.design>

- Tokens: Static styles in @clr/ui; token detail not verified in this pass.
- Components: @clr/angular components on @clr/ui styles; AppFX addons (@clr/addons).
- Governance: VMware/Broadcom team; GitHub issues.
- Does best:
  - Agent guidance shipped inside the npm packages, so it versions with the code.
  - One skill reference file per component, each with when-to-use and when-not-to-use notes.
- Falls short:
  - Clarity Core (framework-agnostic web components) is no longer supported and archived.
  - Angular-only after Core's end, limiting cross-framework adoption.
- For agents: {"mcp":"None found","llms_txt":true,"ai_design_guidance":null,"other":"AGENTS.md + clarity-angular and clarity-addons skills"}
- Sources: <https://clarity.design/llms.txt>, <https://github.com/vmware-clarity/ng-clarity>, <https://github.com/vmware-clarity/core>

## GOV.UK Design System

Government Digital Service (UK), 2016. public sector. <https://design-system.service.gov.uk>

- Tokens: Sass settings and helpers in GOV.UK Frontend; no multi-theme token layer; no native dark mode.
- Components: Styles, components and patterns; patterns (ask users for...) are first-class beside components.
- Governance: Contribution criteria by stage: proposal (useful, unique), development (usable, consistent, versatile), publication review. Community backlog, Slack, monthly calls, research sessions.
- Does best:
  - Evidence-gated contribution criteria tied to user research including disabled users.
  - Patterns for whole questions and journeys, not just widgets.
  - Docs say when NOT to use a component and publish known issues.
- Falls short:
  - No dark mode; browser auto-dark issues open since 2022.
  - No llms.txt or MCP.
  - Meeting WCAG 2.2 AA is not automatic: services must still check, especially when extending components.
- For agents: {"mcp":"None found","llms_txt":false,"ai_design_guidance":"None found","other":null}
- Sources: <https://design-system.service.gov.uk/community/>, <https://design-system.service.gov.uk/community/contribution-criteria/>, <https://github.com/alphagov/govuk-frontend>

## U.S. Web Design System (USWDS)

GSA Technology Transformation Services, 2015. public sector. <https://designsystem.digital.gov>

- Tokens: Curated finite token sets (colour, type, spacing units, z-index, etc.) as quoted strings or unitless numbers; used through Sass functions, mixins and generated utility classes; components never embed raw values.
- Components: HTML/CSS/JS components plus utilities; agencies theme via Sass settings.
- Governance: GSA/TTS core team; open-source contributions; links to federal website standards.
- Does best:
  - Constrained token vocabulary: limited, named values instead of free ranges.
  - Tokens reachable only through functions, mixins and utilities, preventing raw values in components.
  - Ships llms.txt and an AGENTS.md for contributors.
- Falls short:
  - No dark-mode theme; only favicon/SVG dark handling merged.
  - RTL work limited to prototyping logical properties in one component.
- For agents: {"mcp":"None found","llms_txt":true,"ai_design_guidance":"None found","other":"AGENTS.md for contributors to USWDS itself"}
- Sources: <https://designsystem.digital.gov/design-tokens/>, <https://designsystem.digital.gov/llms.txt>, <https://github.com/uswds/uswds>

## Australian Government design systems (AuDS -> GOLD -> AgDS)

AuDS: Australian Government (repo govau); GOLD: community; AgDS: Department of Agriculture, Fisheries and Forestry, 2017. public sector. <https://design-system.agriculture.gov.au>

- Tokens: AgDS: React/TypeScript packages building on GOLD visual language; token detail not verified.
- Components: AgDS React component library via npm.
- Governance: AgDS team reviews proposals; open for comment from the design community.
- Does best:
  - Case study in continuity: a department-level system (AgDS) carried the national system's visual language forward after it was decommissioned.
- Falls short:
  - National system decommissioned in 2021; community fork GOLD shows no pushes since Sept 2021.
  - No current whole-of-government system found; only departmental ones.
- For agents: {"mcp":"None found","llms_txt":false,"ai_design_guidance":"None found","other":null}
- Sources: <https://www.designsystemau.org/>, <https://github.com/govau/design-system-components>, <https://github.com/designsystemau/gold-design-system>, <https://github.com/agriculturegovau/agds-next>

## UX4G (India)

MeitY / National e-Governance Division (NeGD), Digital India. public sector. <https://www.ux4g.gov.in>

- Tokens: Design tokens as copyable CSS variables for colour, spacing (base-4), type and radius.
- Components: React, Angular, Flutter and Web Components (Webcore and Fluttercore docs), Storybook; Figma Theme Craft.
- Governance: Core team with design, engineering and product leads; GitHub issues for proposals; lifecycle labels alpha, beta, production, deprecated; no removal without migration path.
- Does best:
  - Lifecycle labels plus a promise of migration path and notice before removal.
  - Accessibility toolkit and alignment with the Rights of Persons with Disabilities Act, 2016.
  - Multilingual content guidance as a foundation (F-08).
  - Compliance built into components per its case study: DPDP Act 2023 consent flows, GIGW 3.0 accessibility, grievance guidelines.
- Falls short:
  - Bare domain ux4g.gov.in returned 403 to automated clients; only www. responded.
  - Site testimonials are named but unverifiable; treat adoption claims as marketing until data is published.
- For agents: {"mcp":"None found","llms_txt":false,"ai_design_guidance":"None found","other":null}
- Sources: <https://www.ux4g.gov.in/community/governance>, <https://www.ux4g.gov.in/foundations/accessibility>, <https://www.ux4g.gov.in/foundations>, <https://www.ux4g.gov.in/case-studies/ux4g-design-system.php>

