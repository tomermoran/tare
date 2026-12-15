# Review guide

How Claude Code Review should review pull requests in this repo. The project
rules live in `CLAUDE.md`; this file says what matters when reviewing them.

## Important

Mark a finding **Important** only when the change:

- **Breaks behaviour**: a user flow, a server action, a query or a domain rule
  (drift, suggestions, invites, households) no longer does what it did, or does
  the wrong thing.
- **Leaks personal data**: real names, emails or other personal details in
  code, docs, fixtures, tests, stories or prompts; or data from one household
  reachable by another.
- **Adds a migration that isn't backward compatible**: it drops or renames a
  column or table still read by the deployed code, or adds a non-null column
  without a default. Production migrations run before the deploy, so the old
  code must keep working against the new schema.
- **Breaks a CLAUDE.md rule** that lint doesn't catch:
  - **i18n**: copy outside `src/i18n/messages/en.json`, or a number and unit
    joined by hand instead of formatted with `Intl` or `src/lib/units.ts`.
  - **Logical CSS**: physical directions in inline styles or class strings
    built outside `className` and `cx()`.
  - **Canonical units**: measurements stored in anything but grams, °C, bar or
    integer milliseconds; derived values (ratio, flow) or formatted strings
    stored; timestamps that aren't UTC ms since epoch.
  - **Design tokens**: raw palette steps or colours outside the semantic
    tokens, `signal` used for anything but shot warnings, `ink-tertiary` on
    small text, or shadows.
  - **No personal data** in the repo (see above).

## Don't report

- Anything CI already enforces: lint (including the project rules in
  `eslint-rules/`), type errors, formatting, failing unit, story or
  accessibility tests, the drift evals, or the build.
- Anything in files under `planning/`.

## Nits

At most **five** nits per review. Pick the ones most worth fixing; drop the
rest.
