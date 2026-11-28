<!-- slop-guard: ignore-file (this file lists the patterns themselves) -->

[Back to the index](RULES.md).

## code: Code (JavaScript, TypeScript, Python): source files and diffs

| Rule | Don't | Instead | How to check | Severity |
|---|---|---|---|---|
| code-narrating-comments | Comments that say what the next line plainly does: '// increment the counter' above count++, '# create user' above user = User(). | Delete them. Keep comments that say why: a constraint, a workaround, a link to the decision. | machine, judgement | low |
| code-debug-output | Debug output left in: console.log, print('here'), debugger, breakpoint() and pdb calls. | Remove it, or send real messages through the project's logger. Command-line tools that print on purpose are fine. | machine | medium |
| code-dead-code | Dead code: blocks commented out 'for later', lines after a return or throw, and branches behind if (false). | Delete it. Version control keeps the old code. | machine | medium |
| code-swallowed-errors | Error handling that hides failures: empty catch blocks, bare except or except: pass, .catch(() => {}), a catch that only logs and carries on, and try/catch or null checks wrapped round internal calls that cannot fail. | Catch only what you can handle, say why in a comment when you ignore an error on purpose, and let the rest fail loudly. Guard the real boundaries: user input, the network, files. | machine, judgement | high |
| code-needless-wrappers | Layers nobody asked for: a function that only passes its arguments on to another, a class or factory with one caller, an interface with one implementation, settings for a value that never changes. | Call the real thing directly. Add a layer when a second use or a real seam needs it. | machine, judgement | low |
| code-generic-names | Names that say nothing: data, result, temp, obj, stuff, handleStuff, processData, helper. | Name the thing by what it holds or does: overdueLoans, parseInvoice, sendReminder. | machine | low |
| code-redundant-casts | Casts that change nothing or silence the type checker: as any, as unknown as T, String() round a string, Boolean(!!x), str() round a string literal, list(list(x)). | Fix the type where it starts and drop the cast. Where a cast is needed, cast once, to the narrowest type. | machine | medium |
| code-loose-types | any as the type of choice: : any, any[], Record<string, any>, -> Any. | Write the real type, or use unknown and narrow it with a check. | machine | low |
| code-todo-residue | TODO and placeholder residue: vague TODOs with no owner or ticket ('TODO: add error handling'), '... rest of the code here', 'implement this', and stubs that throw 'Not implemented' on paths people use. | Finish it, or turn the TODO into a ticket and link it. Never ship a stub on a path people use. | machine | medium |
| code-style-drift | New code that ignores the file round it: tabs among spaces, single quotes among double, var among const, snake_case among camelCase. | Match the surrounding file and the project's formatter, even where you prefer another style. | machine, judgement | low |
| code-unused-imports | Imports that nothing in the file uses. | Delete them. Keep side-effect imports (styles, polyfills) and deliberate re-exports. | machine | medium |
| code-deep-nesting | Pyramids of nested if, for and try, five or more levels deep. | Return early, pull a block into a named function, or turn the condition round. | machine, judgement | low |
| code-docstring-bloat | Long docstrings and JSDoc blocks on trivial functions that only restate the name and the arguments. | Keep a docstring when it says something the signature cannot: units, side effects, errors, a surprising rule. | machine, judgement | low |
| code-generic-errors | Errors thrown with a message that names no cause: 'Something went wrong', 'Error', 'Failed', 'Invalid input'. | Give each failure a stable code and a plain message that says what failed and what to do next. | machine | medium |
| code-scratch-files | Working notes committed with the change: NOTES.md, PLAN.md, SCRATCH.md, TODO.md, IMPLEMENTATION_SUMMARY.md. | Keep notes out of the repo, or fold what matters into the README, the docs or the pull request. | machine | low |
| code-scope-creep | A diff that does more than was asked: drive-by refactors, renamed files, new dependencies, reformatted lines and features nobody requested. | Keep the change to the task. Raise the other ideas on their own, as separate changes. | judgement | medium |
| code-mock-heavy-tests | Tests that mock so much they test nothing real: four or more patches on one test, assertions about the mocks themselves, snapshots nobody reads. | Test behaviour through real code paths, and mock only slow or outside boundaries. | judgement | low |

**Before you say it's done:**
- [ ] Code: it builds, the type check and the tests pass, and the diff touches only what was asked for.
- [ ] Then say what you checked and what you couldn't check.
