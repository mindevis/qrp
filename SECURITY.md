# QRP security policy

## Supported Versions

Only the current state of the `main` branch is supported. There are no separate releases, and older commits do not receive fixes.

| Version | Supported |
| --- | --- |
| `main` | yes |
| earlier commits | no |

## Reporting a Vulnerability

Report a vulnerability through a private GitHub security advisory, not through a public issue or pull request.

1. Open a [new security advisory](https://github.com/mindevis/QRP/security/advisories/new).
2. Describe the problem, which commit or file is affected, and what impact is possible.
3. If there is a safe way to reproduce it, include that. Do not send an exploit or secrets to public channels.

A public issue is only for questions that do not include vulnerability details.

## Disclosure Policy

After a report is received, the maintainer confirms it in the advisory and arranges the fix on `main`. Details stay unpublished until the fix is on `main` and the maintainer opens the advisory. Until then, please do not disclose the details publicly.
