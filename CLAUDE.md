@AGENTS.md

# Tare

An espresso journal for everyday home enthusiasts that learns your palate and
gives drift-aware dial-in advice. Portfolio prototype. Product spec:
`docs/spec.md` (its "Updates" section overrides older sections).

## Phases

- **Phase 0, foundations (done):** project setup and the design system
  (tokens, Button, Card, Input, NumberWheel).
- **Phase 1 (current):** a basic app for logging shots and managing recipes,
  setups and beans. **One AI feature so far:** bag scanning, being built from
  `specs/001-scan-a-bag/`. No other LLM calls, Diagnostic Coach or network
  cold-start yet.
- **Later:** AI features, each shipped with evals and observability.

Built so far in phase 1:
- Logging, tasting and the Journal; recipes, setups, beans and the coffee
  clocks; drinks, milks and the people you brew for.
- A landing page at `/` for browsers that haven't started, and at `/welcome` for
  everyone; `src/proxy.ts` decides (`specs/003-landing-page/`).
- Firebase Auth: an anonymous account on starting ("Start your journal", or a
  link straight into the app), never by looking at the landing page. There is no
  sign-in screen, and it can be linked to Google to keep history across phones.
- Households: invite links, joining, pending invites and leaving.
- The grind drift engine (`src/domain/drift`) and the suggestion engine
  (`src/domain/suggest`). Both are plain rules, not AI, and each has a
  scenario suite that must pass in full.
- Production on Vercel with a Turso database, both in Frankfurt
  (see `DEPLOYMENT.md`).

## Process

This project follows the flow process (the `flow` plugin from
tomermoran/product-workflow): `/flow:roadmap`, `/flow:release`,
`/flow:feature`, `/flow:wave`, `/flow:ship`, `/flow:status`,
`/flow:sync-spec`, `/flow:adr`. Roadmap: `docs/roadmap.md`. Each feature's
spec, design, plan and tasks live in `specs/NNN-<feature>/`. Code review
uses the built-in `/code-review` with the rules in `REVIEW.md`.

- Status lives in GitHub; `docs/` and `specs/` hold intent.
- Every change reaches `main` through a pull request that passes CI. The
  person merges; agents never do.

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
- Before Claude finishes, flow's check runs the commands in
  `.flow/config.json` (lint, typecheck, unit tests) when code has changed on
  the branch, committed or not.
- `.claude/settings.json` blocks reading the local secret env files, running
  the production scripts, merging, pushing to `main` and force-pushing.
- `REVIEW.md` tells `/code-review` what counts as important.

## Rules

Rules for one area of the code live in `.claude/rules/` and load only when
Claude works there:
- `ui.md` (components, routes, stories, styles, messages): no hardcoded
  strings, logical CSS only, and the design system.
- `data.md` (database, domain, server): canonical floats in the database.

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
