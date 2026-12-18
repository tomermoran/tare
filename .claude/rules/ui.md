---
paths:
  - "src/components/**"
  - "src/app/**"
  - "src/stories/**"
  - "src/styles/**"
  - "src/i18n/**"
  - ".storybook/**"
---

# UI rules

## No hardcoded strings (i18n-ready)
- Every user-facing string lives in `src/i18n/messages/en.json`, read with
  `useTranslations` / `getTranslations`. Keys are type-checked.
- Components take text as props; they never contain copy.
- Stories take their text from `en.json` too. Developer docs (`*.mdx`,
  `src/stories/TokenDocs.tsx`) are the only place English is written inline.
- Format numbers and units with `Intl` / next-intl's `useFormatter`, or the
  helpers in `src/lib/units.ts`. Never concatenate a number and a unit by hand.

## RTL-ready: logical CSS only
- Use logical utilities: `ms-* me-* ps-* pe-* start-* end-* text-start
  text-end border-s border-e rounded-s-* rounded-e-*`.
- Never use `ml mr pl pr left right text-left text-right border-l border-r`.
- Inline styles use `insetInlineStart`, `marginInlineEnd`, etc.
- Check new components with Storybook's Direction toolbar toggle.

## Design system
- Use semantic tokens (`paper surface surface-sunken line line-strong ink
  ink-secondary ink-tertiary action on-action signal signal-subtle`), never the
  raw `grey-*` steps, and never hex values in components.
- Hierarchy comes from size, weight and spacing, not colour. Thin weights
  (200/300) for large numbers and headings, 400 for small text. Numbers are
  tabular everywhere (set globally).
- `signal` is only for shot warnings (too fast, channelling). Form errors use
  ink.
- `ink-tertiary` is for large text only (it fails contrast below 18px).
- No shadows. Separate with hairlines (`border-line`) and surface steps.
- Japandi: generous whitespace, calm, minimal. When in doubt, remove.
- Every component gets a story; story tests must pass axe accessibility
  checks (`a11y.test: "error"`).

