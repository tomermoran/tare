# Spec: Edit and judge the evals in Tare's own screens

Release: none; it stands alone (`docs/roadmap.md`). Status: draft, not approved.

**Problem.** The evals that check Tare's advice are written as code. Reading,
adding or correcting one means editing a TypeScript file, so only someone who
codes can say what good advice looks like. Nobody who makes espresso has checked
the expected answers by hand, because there's no way to do it.

**Who it's for.** The product manager, who decides what good advice is, and a
human tester: someone who knows espresso, has no GitHub account and may never
have used Tare.

## What an eval is today

| Set | Cases | One case is | Expected answer |
| --- | --- | --- | --- |
| Suggestions (`src/domain/suggest/__tests__/scenarios.test.ts`) | 55 | One shot, how it tasted, the equipment | The one change for the next shot, or no change |
| Grind drift (`src/domain/drift/scenarios.ts`) | 25 | Recent shots, the recipes, the grinder, the beans' age | Finer, coarser or no change, and by how many steps |

Both check plain rules, and CI requires every case to pass. The bag label test
(`specs/001-scan-a-bag/`) will be a third set, and isn't built yet.

## The idea

A case is shown as the shot it describes, using the screens people already use to
log and taste a shot. Setting up a case feels like logging a shot, and the
expected answer looks like the advice Tare gives.

| Part of a case | Shown and edited with |
| --- | --- |
| Grind, dose, yield, time, temperature, milk | The shot dial from "New shot" |
| Puck prep | The WDT and puck screen toggles |
| How it tasted | The taste rows: balance, strength, body, sweetness |
| What was noticed | The "Noticed anything?" chips |
| Grinder direction and steps, basket range, temperature control | The setup choices, including "not sure" |
| The shot before it | A second, smaller shot, off by default |
| Recent shots, recipes and bean age (drift) | A list of shots like the Journal; each opens in the shot dial |
| Expected change | The "Next shot" card, filled in by choosing the change, direction and amount |
| Expected drift | Finer, coarser or no change, with a smallest and largest number of steps |

## In scope

- **Cases:** both sets in one list, grouped as they are today, each passing or
  not, with the pass rate for each set.
- **Edit:** change, add, copy or remove a case. Tare's real answer updates beside
  the expected one on every change, using the app's own rules.
- **Judge:** the tester sees a case without Tare's answer or the expected one,
  says what they'd change, then sees all three. They can add a short note.
- **Send:** a set of edits or judgements goes to GitHub as one proposed change.
  Nothing counts until the product manager merges it.
- A private link opens it, with no account needed. It isn't linked from the app.
- Phone and desktop.

## Out of scope

- Changing the rules or their numbers, such as the 2 g yield step. This changes
  what's expected, never how Tare decides.
- Editing bag label cases. They join once that test exists.
- Turning people's logged shots into cases: they're personal and the repository
  is public.
- Scoring testers, or comparing several testers' answers.

## Acceptance at the feature level

- Given a case, when it's opened, then it reads as a shot in the app's own words
  and controls, with no code or field names.
- Given an open case, when any value or expected answer changes, then Tare's
  answer and pass or fail update at once, and match what CI would report.
- Given a tester judging a case, when they haven't answered yet, then neither
  Tare's answer nor the expected one is shown, and the case's name, which often
  gives the answer away, is hidden.
- Given a judgement that differs from the expected answer, when it's sent, then
  it arrives as a disagreement to review, and the expected answer is unchanged.
- Given an edited case that Tare's rules don't meet, when it's sent, then it's
  marked as failing, and the proposed change can't pass CI until the rule or the
  case changes.
- Given sending fails, or the case changed on `main` meanwhile, when that
  happens, then the work is kept and the person is told what to do.

## Screens to design

- **Cases:** all passing, some failing, filtered, unsent changes, link not valid.
- **Edit a suggestion case:** passing, failing, expecting no change, new and
  empty, missing a required value, leaving with unsaved changes.
- **Edit a drift case:** the same, plus no shots and many shots.
- **Judge a case:** before answering, agrees, disagrees, all done.
- **Send:** reviewing, sending, sent, failed, changed on `main` meanwhile.

## Decided

- Changes go to GitHub as a pull request the product manager merges, not straight
  to the database (product manager, 2027-01-01).

## Assumptions

- "Evals" means the two sets above.
- Notes are public once sent, so the note field says so and no tester's name is
  asked for or stored.
- A new case gets a plain name suggested from its values, which can be changed.

## Open questions

- Does a human tester judge cases without seeing the answer, as written here, or
  edit them like the product manager?
