# Security

Kosha installs plain files. The CLI has no dependencies, makes no network requests, runs no install scripts, and only writes inside the skills folder you point it at. It never writes through a symbolic link and never deletes a folder it did not install.

Some skills include scripts (for example slop-guard's checker and harness-atelier's scaffold). They run only when you or your agent run them, and each is readable in its folder before you do.

## Report a problem

Please report a vulnerability privately through [GitHub's private reporting](https://github.com/blisse-code/kosha/security/advisories/new), not in a public issue. Say which skill or file, what an attacker could do, and how to reproduce it. You will get a reply within seven days.

## What counts

- Anything in the CLI or scripts that could write outside the chosen folder, follow a link, or run code the user did not ask for.
- A skill whose instructions would make an agent leak secrets, fetch and run remote code, or act without the user's consent.
- A release on npm that differs from the tagged source. Every version is published from GitHub Actions through npm trusted publishing, with provenance you can check with `npm audit signatures`.
