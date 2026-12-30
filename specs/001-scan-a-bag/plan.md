# Plan: Scan a bag to fill in its details

Spec: `spec.md`. Screens: `design.md`. Stories: `stories.md`. Provider:
`docs/adr/0001-read-bag-labels-with-gemini-flash.md`.

## Approach

**On the phone.** "Take a photo" and "Choose a photo" are file inputs; the first
asks for the camera. The browser redraws the photo as a JPEG of at most 1600 px on
its long side. That keeps it far below Vercel's 4.5 MB request limit and drops
hidden data such as location. The photo lives in memory only.

**On the server.** `POST /api/scan` checks the session, takes one scan from
today's allowance, sends the photo to Gemini, cleans the reply, looks for an exact
match among the coffees the household can see, and returns the result. It's a
route rather than a Server Action because actions run one after another: someone
who gives up on a slow scan and types would have to wait for it before saving. A
route can also be cancelled.

**Reading the label.** One function, `readLabel(photo)`, is the only code that
knows about Gemini. It uses the Interactions API with `store: false`, low
thinking, a fixed JSON shape and a 2,048-token output cap, and stops after 30
seconds. It's a plain `fetch`, since Google's SDK would add four dependencies for
one call.

**Never guessing.** For each detail the model also returns the words it read on
the label. Code then drops any detail without them, any roast level outside the
fixed list and any weight that isn't a sensible number. The person sees an empty
field instead. It also drops a roaster or name that differs from its quoted words.
A model can still invent the words, so the label test is what proves the rule.

**Checking and saving.** The approved screens stay as they are, plus two small states
listed in `design.md`. One new action
saves the coffee and bag in a single database batch, so neither exists alone. It
looks for an exact name match first and returns it instead of saving, unless the
person was already shown that match. The offer then scrolls into view, takes focus
and says that saving again adds a separate coffee. `createCoffeeEntry` and `addBag`
each run their own batch today, so both are split into reusable statements.

**Counting corrections.** A scan returns its ID, and saving sends it back with the
number of scanned details that were changed. The browser counts them, because the
server keeps no label text. The server checks that the scan belongs to the
household. Using a known coffee records the same way. Filling an empty field isn't
a correction.

**The second photo** is sent alone and only fills fields that are still empty. If
it fails, or the limit is reached, the approved message shows, and typing or
cancelling there returns to the details as they were.

**Off without a key.** With no `GEMINI_API_KEY`, "Add a bag" opens on today's form.
Previews and local copies keep working. To turn scanning off, remove the key in
Vercel and redeploy.

## Daily limits and cost (proposed)

| Limit | Value | Why |
| --- | --- | --- |
| Per household | 10 scans a day | Five bags with both sides photographed |
| Whole app | 50 scans a day | Caps the bill, whoever is scanning |

Every photo sent counts, including second photos, retries and failures, because
each one can cost money. Days are counted in UTC, so scanning returns at 02:00 in
Israel in winter and 03:00 in summer. Someone who hits the limit just after
midnight there waits less than "tomorrow" suggests. Both numbers are constants in one file.

Estimates at the price from 2027-01-01; the first test run replaces them:

| | Per scan | 50 scans a day, every day |
| --- | --- | --- |
| Expected (about 1,700 tokens in, 1,000 out) | $0.01 | $15 a month |
| Worst case (output at twice its cap, as some developers report) | $0.035 | $53 a month |

At five scans a day, expect about $1.50 a month. A test run of 33 photos costs
about $0.35.

Anonymous accounts are free to create, so the household limit slows a determined
person but the app limit is what holds. Someone could use up a day's scans for
everyone; typing still works. Google's own spending controls are the backstop.

## What the product manager sets up

Never paste a key into chat, an issue or a file in the repository.

**Before merging wave 1:** once its pull request is reviewed, run
`npm run db:migrate:prod` from that branch. Merging deploys, and joining a
household would fail without the new table. The live app ignores it until then.

**Before wave 2** (the label test):

1. In [Google AI Studio](https://aistudio.google.com/), create two projects, one
   for the app and one for the tests, so tests can't use up the app's budget.
2. Set up billing on both. New accounts prepay, $5 at least. Leave automatic
   top-up off: when the credit runs out, scans stop and people type.
3. On AI Studio's Spend page, set a monthly cap: $20 for the app, $10 for tests.
   Google applies caps with a delay of about 10 minutes.
4. In both projects' Logs settings, turn logging off. The code also asks for this
   on every request.
5. Create a key in the tests project. Add it in GitHub: repository Settings →
   Secrets and variables → Actions → New repository secret, named
   `GEMINI_API_KEY`.
6. To test your own bags, put the same key in `.env.local` on your computer.

**Before wave 4** (scanning goes live):

7. Create a key in the app project. Add it in Vercel: Project → Settings →
   Environment Variables, named `GEMINI_API_KEY`, for Production only, marked
   Sensitive. Scanning turns on when wave 4 deploys.

**Before the release:** photograph about ten real bags, for the private test.

## Data changes

One new table, `bag_scans`, one row per photo sent. It serves the limits, the
monitoring and the release's "no correction" metric, because Vercel keeps logs
for an hour on its free plan and a day on Pro.

| Column | Holds |
| --- | --- |
| `id`, `household_id`, `created_at` | Which household, when |
| `day` | UTC day, `YYYY-MM-DD`; indexed alone and with the household |
| `photo` | 1 or 2 |
| `outcome` | started, read, noLabel, failed or timedOut |
| `duration_ms`, `model`, `tokens_in`, `tokens_out` | Speed and cost |
| `fields_found` | How many of the five details were read |
| `saved_at`, `fields_corrected` | On the first photo's row, when the bag is saved |

It only adds a table, so the deployed code is unaffected. Taking a scan counts
both limits and inserts the row in one immediate transaction, so two phones can't
both take the last one.

Joining another household deletes the joiner's empty one, so
`src/server/dal/joining.ts` must move its scans to the new household. Otherwise
the delete fails.

No other schema change: links are already separate rows, so a coffee can have none.

## Modules and components

New:

- `src/domain/scan.ts`: the result's type, the cleaning rules (weights in g, kg,
  oz or lb become grams), filling empty fields from a second photo, and counting
  corrections.
- `src/domain/scanLimits.ts`: the two limits.
- `src/server/ai/readLabel.ts`: the prompt and the Gemini call.
- `src/server/dal/bagScans.ts`: allowance, outcomes, and marking a scan as saved.
- `src/app/api/scan/route.ts`: the endpoint. It rejects bodies over 2 MB and
  anything that isn't a JPEG.
- `src/lib/labelPhoto.ts`: resizing on the phone, and whether a camera is likely.
- `src/components/beans/ScanBagFlow.tsx`: the wired flow. It takes its scan and
  save functions as props, so stories can run every state.
- `evals/bag-labels/`: the made-up labels, their expected details and the script
  that draws them. `evals/private/` is gitignored.
- `scripts/evalsScan.ts`, `scripts/scanReport.ts` and
  `.github/workflows/scan-evals.yml`.

Changed:

- `src/server/dal/catalogAdd.ts`: links optional for coffees and roasters, and the
  exact match on roaster and name. Capitals and extra spaces are ignored, compared
  in code because SQLite only lowers unaccented letters; other
  spellings and languages belong to `specs/002-recognise-a-coffee/`.
- `src/server/dal/bags.ts` and `src/server/actions/bags.ts`: saving a coffee and
  bag together. A failure logs its type only, since database errors can quote what
  was typed.
- `CoffeeAddFlow`, `CatalogAddScreen` and `en.json`: optional links.
- `src/app/(task)/beans/add/page.tsx` and `AddBagFlow`: start on scanning unless a
  coffee is chosen, a draft is resumed or scanning is off.
- `src/server/observe.ts`: a `scan.outcome` line with counts and outcomes only.
- `CLAUDE.md`: the new commands. Its "no AI features yet" rule is lifted for bag
  scanning in the planning pull request, once the plan is approved.
- `src/server/README.md` and `docs/spec.md` ("Server Actions for writes"): the new
  route.
- `DEPLOYMENT.md`, `.env.example` and `.flow/config.json`: the key and the eval.

## How the label test works

- 30 made-up labels: at least 10 in Hebrew, and some angled, blurred or badly lit.
  At least 40 of their 150 details are absent, so one mistake moves that score by
  no more than 2.5 points. Three more photos have no coffee label.
- Five details are scored on each label. A printed one must match, ignoring
  capitals and spacing; the tasting notes must all match. An absent one must be
  empty. The three photos with no label must be reported as such, and don't count
  towards either rate.
- `npm run evals:scan` prints both rates, English and Hebrew separately, the cost
  and the time, and fails when the combined rates are below 90% or 95%. `-- --private` uses your own photos;
  `-- --model gemini-3.5-flash-lite` tries the cheaper model.
- In CI it runs only when the label-reading code or the test changes, because
  each run costs money. Pull requests from forks have no key, so it can't run
  there.

## How the acceptance criteria are proved

| Story | Criteria | Tests |
| --- | --- | --- |
| S1 | Saved without links; bad link; exact match, accents included; equipment unchanged | `catalogAddCoffee.test.ts`, `catalogAdd.test.ts`, "Add a coffee" stories |
| S2 | Filled in, absent details empty, names as printed | `scan.test.ts`, `readLabel.test.ts` with recorded replies, the label test |
| S2 | Scanning first, skipped for a known coffee, privacy line | `ScanBagFlow` and `AddBagFlow` stories |
| S3 | Both saved or neither; corrections kept; required fields; return to the shot | `bags.test.ts`, `ScanBagFlow` stories |
| S4 | Only empty fields filled; no third photo; failure returns to the details | `scan.test.ts`, `ScanBagFlow` stories |
| S5 | Offered, used, declined; other households never revealed | `catalogAddCoffee.test.ts`, `isolation.test.ts`, `ScanBagFlow` stories |
| S6 | Each problem and its way forward | `labelPhoto.test.ts`, `scan-route.test.ts`, `ScanBagFlow` stories |
| S6 | Both limits, including two scans at once | `bagScans.test.ts` |
| S7 | Targets enforced; private photos stay private | The label test in CI, a scoring unit test |
| S8 | Report; corrections counted on both ways of saving; nothing personal recorded | `bagScans.test.ts`, `scan-route.test.ts` checks the logged line |

Real cameras, HEIC photos and a refused camera can't be tested in CI. They go in
a checklist for real devices, `docs/qa/bag-scanning.md`. The first-use check that
didn't run at the design stage runs on wave 4's build.

## Risks

- **Accuracy misses its target, Hebrew most likely:** wave 2 finds out before any
  scan screen is wired. Fallbacks, in order: a better prompt, more thinking, then
  asking whether to change model or target.
- **Made-up labels are easier than real bags:** the private test before release is
  the real check.
- **Google changes the model, price or defaults:** the model name is one constant,
  the test reports cost, and storage is refused on every request.
- **Opening the camera makes a phone reload the page:** the person starts the scan
  again. Nothing was saved or lost except the photo.
- **A photo format the browser can't open,** such as HEIC outside Safari: shown as
  "Couldn't read the photo", with another photo or typing on offer and no retry.
- **The Interactions API is newer than the older one it replaces:** only
  `readLabel` depends on it.

## For approval

- **Mentioning Google's 55 days.** The approved line says "Your photo is sent to an
  AI service to be read. Tare doesn't keep it." That's true, but Google keeps it
  for up to 55 days to check for misuse. Recommended: "Your photo is sent to Google's
  AI to be read. Tare doesn't keep it. Google may keep it for up to 55 days to check
  for misuse."
- **Declining a match.** The spec says Tare offers a matching coffee, not what
  happens if the person saves anyway. The stories add theirs separately, after
  this line: "Not the same coffee? Save again to add yours separately."
- **Wording for optional links.** "Product page link (optional)" and "Roaster's
  website (optional)", with "That doesn't look like a link. Fix it or leave it
  empty." for a bad one.
- **A file that can't be opened.** A new state of "Couldn't read the photo", without
  "Try again": "Tare can't open this file. Use another photo."
- **Hebrew.** Its scores are shown separately but don't fail the check alone.
  Recommended: see the first results before giving it a target of its own.
- **Lifting the "no AI features yet" rule** in `CLAUDE.md`, for bag scanning only.
- **Adults only.** Google doesn't allow apps likely to be used by under-18s. Tare is
  aimed at adults and has no age check; the plan adds none.
