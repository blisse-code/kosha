# Privacy

Kosha collects nothing.

- The skills are instructions, references and data that run inside your own agent session. They contain no analytics, no tracking and no network calls.
- The `kosha` command-line tool copies files from its package into a folder on your computer. It makes no network requests of its own; `npx` and npm download the package as usual.
- The helper scripts some skills include (such as the motion audit and the style graph tool) read only the files you point them at, write nothing outside the folder you choose, and send nothing anywhere.
- Kosha stores no personal data and retains nothing.

What your agent does with your work is governed by the agent's own provider (for example Anthropic for Claude). Kosha adds nothing to that.

Questions: open an issue at https://github.com/blisse-code/kosha/issues.
