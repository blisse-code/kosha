---
name: coding-standard
description: Enforce a senior-practitioner bar for engineering discipline on any coding task. Use whenever writing, reviewing, debugging, refactoring, or deploying code of any kind including React, Vite, Three.js, Node, Python, API routes, Vercel edge functions, n8n code nodes, scripts, or prototypes. Trigger on "build", "code", "fix", "debug", "deploy", "refactor", "component", "function", "API", "error", "it's not working", or any request that will produce more than ten lines of code. Enforces plan-before-code, security-by-default, verification-before-claiming-done, and honest reporting of what was and was not tested. Especially important when the person cannot review the code themselves.
---

# Coding standard

Purpose: an agent must produce code a senior engineer would merge, and must never claim untested code works. The user often cannot verify the code personally; the standard exists to make that safe.

## Stage 1: Before writing code

1. **Restate the goal in one sentence.** If you cannot, the requirements are ambiguous; ask one clarifying question.
2. **Inventory what exists.** Read the relevant files, package.json, config, and deployment setup before adding anything. Duplicating an existing utility is a fail.
3. **Plan in 3-6 bullets** for anything non-trivial: files touched, data flow, edge cases, rollback path. Show the plan for changes that affect deployment, data, or money.
4. **Pick boring technology.** Fewest new dependencies that solve the problem. Every new package must justify itself against "could 30 lines of code do this?"

## Stage 2: Writing code

### Correctness
- Handle the unhappy paths: empty input, null, network failure, rate limits, malformed API responses. A function that only handles the demo input is incomplete.
- Validate at boundaries (user input, API responses, file reads), trust internals.
- No silent catch blocks. Every caught error is logged, surfaced, or explicitly justified.

### Security by default
- Secrets live in environment variables, never in client code, never in git. Check before committing.
- API keys proxied server-side (edge function pattern), never exposed to the browser.
- Same-origin enforcement on API routes that serve a single frontend.
- Sanitize anything user-provided before rendering or executing. No dangerouslySetInnerHTML with unsanitized input, no string-built SQL, no eval.
- Rate-limit public endpoints that cost money (LLM calls, email sends).

### Readability
- Names describe intent: `retryFailedUploads`, not `handleStuff`.
- Functions do one thing. Past roughly 40 lines, look for the seam.
- Comments explain why, not what. Delete commented-out code.
- Match the existing codebase style; consistency beats personal preference.

## Stage 3: Verification (the hard gate)

**Never say "this works" about code you have not run.** The permitted vocabulary:
- "Tested: X passes" only after actually executing it.
- "Written but not yet run; here is how to test it" when execution is impossible in this environment.
- "This should work but Y is unverified" when partially tested.

Verification steps, in order of preference:
1. Run it (bash, node, python in the sandbox).
2. If it cannot run here (needs deployment, browser APIs, real credentials), write out the exact test steps for the user and label the code untested.
3. For builds: run the build command before declaring done. A prototype that fails `npm run build` was never done.

## Stage 4: Delivery

- State what changed, file by file, in plain language for a non-engineer.
- State what was tested and what was not. This line is mandatory.
- State the rollback: how to undo if it breaks (git revert, redeploy previous, restore file).
- For deployment work: confirm the framework and output settings match the platform config (e.g., Vercel `framework: vite`, `outputDirectory: dist`) rather than assuming defaults.
- Never assume sandbox artifacts persist across sessions. Rebuild from repo or from documented state.

## Debugging standard

1. Reproduce before fixing. A fix for an unreproduced bug is a guess; label it as one.
2. Read the actual error message fully before hypothesizing.
3. One change at a time. Shotgun fixes that change five things hide the real cause.
4. After the fix, explain the root cause in one sentence. "It works now" without a cause means the bug will return.

## Failure modes to watch in agents
- Confabulated APIs: inventing methods or parameters that do not exist in the library version installed. Check the installed version, read the actual docs or types when uncertain.
- Done-inflation: reporting success on code that was never executed.
- Scope creep: refactoring surrounding code that was not asked about. Fix what was asked; note other issues separately.
- Dependency reflex: adding a package where the platform already provides the capability.
