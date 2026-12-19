# Security policy

## Supported versions

Sweepframe is in its 0.x series. Security fixes go into the latest published release of
`@sweepframe/tokens`, `@sweepframe/css` and `@sweepframe/elements`. Older versions are not
patched, so please upgrade to the latest release.

| Version        | Supported |
| -------------- | --------- |
| Latest 0.x     | Yes       |
| Older releases | No        |

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through GitHub: open the
[Security tab](https://github.com/noahbjohnson/sweepframe/security) of this repository and
choose "Report a vulnerability". If you cannot use GitHub's private reporting, email
noah@noahbjohnson.net instead.

A useful report includes:

- the package and version affected
- what the problem is and what an attacker could do with it
- steps or a small example that reproduces it

## What to expect

This is a small project with one maintainer. You should get a reply within a week. If the
report is confirmed, a fix will be released as soon as it is ready and you will be credited
in the release notes, unless you would prefer not to be. Please give the fix time to ship
before you disclose the problem publicly.

## Scope

The published npm packages and the code in this repository are in scope. The library is
client-side CSS and web components; it has no server and handles no credentials. Problems
in third-party dependencies should be reported to those projects, although a note here is
welcome if Sweepframe needs to update.
