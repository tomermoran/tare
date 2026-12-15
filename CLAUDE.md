@AGENTS.md

# Tare

An espresso journal for everyday home enthusiasts that learns your palate and
gives drift-aware dial-in advice. Portfolio prototype. Product spec:
`docs/spec.md` (its "Updates" section overrides older sections).

## Phases

- **Phase 0, foundations (done):** project setup and the design system
  (tokens, Button, Card, Input, NumberWheel).
- **Phase 1 (current):** a basic app for logging shots and managing recipes,
  setups and beans. **No AI features yet**: no LLM calls, bag
  scanning, Diagnostic Coach or network cold-start.
- **Later:** AI features, each shipped with evals and observability.

Built so far in phase 1:
- Logging, tasting and the Journal; recipes, setups, beans and the coffee
  clocks; drinks, milks and the people you brew for.
- Firebase Auth: an anonymous account on first visit, with no sign-in screen,
  that can be linked to Google to keep history across phones.
- Households: invite links, joining, pending invites and leaving.
- The grind drift engine (`src/domain/drift`) and the suggestion engine
  (`src/domain/suggest`). Both are plain rules, not AI, and each has a
  scenario suite that must pass in full.
- Production on Vercel with a Turso database, both in Frankfurt
  (see `DEPLOYMENT.md`).

## Stack

- Next.js 16 (App Router, `src/`), React 19, TypeScript
- Tailwind CSS v4, tokens in `src/styles/tokens.css`
- next-intl, messages in `src/i18n/messages/<locale>.json`
- Drizzle ORM + SQLite via libSQL (`src/db`, local file in `./data`;
  Turso in production)
- Firebase Auth (anonymous, linkable to Google), `firebase` in the browser and
  `firebase-admin` on the server (`src/server/auth`)
- Storybook 10 (`@storybook/nextjs-vite`) with Vitest story tests and axe checks
- Hosted on Vercel; deployment and environment variables in `DEPLOYMENT.md`

## Commands

- `npm ci`: install exactly what the lockfile pins
- `npm run dev`: the app on :3000
- `npm run storybook`: the design system on :6006
- `npm run lint`: ESLint, including the project rules in `eslint-rules/`
- `npx tsc --noEmit`: typecheck. In a fresh clone run `npx next typegen` first:
  it generates the global `PageProps` and `LayoutProps` types into `.next`
- `npx vitest run --project unit`: domain logic, data access and actions, in
  Node, each test file on its own in-memory database
- `npx vitest run --project storybook`: story tests, including accessibility
  (contrast etc.), in headless Chromium through Playwright
- `npx vitest run`: both projects
- `npm run evals:drift`: the drift scenarios and their pass rate
- `npm run build`: production build
- `npm run db:generate` / `db:migrate` / `db:studio`: local database
- `npm run db:seed`: load the hardware and coffee catalogs into the local
  database (safe to run again)

Production scripts. **Never run these without asking first**; they change the
live app or its data:
- `npm run db:migrate:prod`: apply migrations to the Turso database
- `npm run db:seed:prod`: seed the Turso database
- `vercel deploy --prod`: deploy the working folder to production

## Quality gates

- CI (`.github/workflows/ci.yml`) runs on every pull request and push to
  `main`: lint, typecheck, both Vitest projects, the drift evals and the build.
- `.claude/settings.json` lints each TypeScript file Claude edits, and runs
  the typecheck and unit tests before Claude finishes when `.ts`/`.tsx` files
  have changed. It also blocks reading the local secret env files and running
  the production scripts.
- `REVIEW.md` tells Claude Code Review what counts as important.

## Rules

### No hardcoded strings (i18n-ready)
- Every user-facing string lives in `src/i18n/messages/en.json`, read with
  `useTranslations` / `getTranslations`. Keys are type-checked.
- Components take text as props; they never contain copy.
- Stories take their text from `en.json` too. Developer docs (`*.mdx`,
  `src/stories/TokenDocs.tsx`) are the only place English is written inline.
- Format numbers and units with `Intl` / next-intl's `useFormatter`, or the
  helpers in `src/lib/units.ts`. Never concatenate a number and a unit by hand.

### RTL-ready: logical CSS only
- Use logical utilities: `ms-* me-* ps-* pe-* start-* end-* text-start
  text-end border-s border-e rounded-s-* rounded-e-*`.
- Never use `ml mr pl pr left right text-left text-right border-l border-r`.
- Inline styles use `insetInlineStart`, `marginInlineEnd`, etc.
- Check new components with Storybook's Direction toolbar toggle.

### Canonical floats in the database
- Measurements are `real` columns in one fixed unit: grams (dose, yield),
  °C (temperature), bar (pressure).
- Shot time is the exception: an `integer` in milliseconds, displayed in
  seconds with one decimal (27.6 s), like a scale timer. Convert with
  `msToSeconds` / `secondsToMs` in `src/lib/units.ts`.
- Convert units only for display. Never store derived values (ratio, flow) or
  formatted strings. Timestamps are integer ms since epoch, UTC.

### Design system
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

### No personal data in the repo
- The repo is public. Never put real people's names, emails or other personal
  details in code, docs, specs, fixtures, tests, stories or agent prompts.
- Describe people by role: household, household member, main persona, sub
  persona, Head of Product.
- Example data must be obviously fictional or generic.

### Commits
- Small and focused: one concern per commit, clear imperative subject, a body
  that says why.
- Run lint, typecheck and story tests before committing.
