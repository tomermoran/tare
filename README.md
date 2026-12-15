# Tare

An espresso journal for everyday home enthusiasts that learns your palate and
gives drift-aware dial-in advice. A portfolio prototype.

The foundations (project setup and design system) are done, and phase 1 is
well along: logging, tasting and the Journal; recipes, setups and beans;
anonymous Firebase accounts that can be linked to Google; households with
invite links; and rule-based grind drift and suggestion engines, each checked
by a scenario suite. It runs in production on Vercel with a Turso database.
AI features come later.

## Run it

```bash
npm ci
cp .env.example .env.local   # fill in the Firebase values; every visit signs in through Firebase
npm run db:migrate           # create the local SQLite database in ./data
npm run db:seed              # load the hardware and coffee catalogs
npm run dev                  # app at http://localhost:3000
npm run storybook            # design system at http://localhost:6006
```

## Check it

```bash
npm run lint                           # ESLint, with the project rules in eslint-rules/
npx next typegen                       # route types the typecheck needs
npx tsc --noEmit                       # typecheck
npx vitest run --project unit          # domain logic, data access and actions
npx vitest run --project storybook     # story and accessibility tests (needs Playwright Chromium)
npm run evals:drift                    # drift scenarios and their pass rate
npm run build                          # production build
```

CI runs all of these on every pull request and push to `main`.

## Where things are

- `src/app`: routes (App Router)
- `src/components`: screens and components, each with stories;
  `src/components/ui` holds the design system primitives
- `src/styles/tokens.css`: design tokens (colour, type, spacing, radius)
- `src/i18n`: translatable strings
- `src/domain`: domain logic, including the drift (`drift/`) and
  suggestion (`suggest/`) engines
- `src/server`: data access, server actions and auth
- `src/db`: Drizzle schema, migrations, client (libSQL) and seed catalogs
- `scripts`: the seed and drift eval scripts
- `docs/spec.md`: product spec
- `CLAUDE.md`: project rules; `REVIEW.md`: code review guide
- `DEPLOYMENT.md`: Vercel, Turso and Firebase setup
