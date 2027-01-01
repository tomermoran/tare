# Spec: See, judge and improve the evals in one place

Release: none; it stands alone (`docs/roadmap.md`). Status: draft, not approved.

**Problem.** The evals that check Tare's advice are written as code. Only someone
who codes can read or correct them, nothing says whether they are the right ones
or enough of them, and there is no record that a person who makes espresso ever
confirmed an expected answer.

**Who it's for.**

- **Product manager:** decides what good advice is and when the evals are ready.
- **Tester:** knows espresso, doesn't code, and may never have used Tare.
- **Developer:** fixes what fails.

It is also a portfolio piece: it should show how such a group could work together.

## How the group works

1. The product manager approves the minimum requirements for a set of evals.
2. An agent finds what's missing and drafts cases for it.
3. Testers judge cases without seeing the expected answer.
4. The product manager settles disagreements.
5. Developers fix what fails. Changes reach `main` through a pull request the
   product manager merges.

## What a case looks like

A case is shown as the shot it describes, in the screens people already use to
log and taste a shot. The expected answer looks like the advice Tare gives.

| Part of a case | Shown and edited with |
| --- | --- |
| Grind, dose, yield, time, temperature, milk | The shot dial from "New shot" |
| Puck prep | The WDT and puck screen toggles |
| How it tasted, what was noticed | The taste rows and the "Noticed anything?" chips |
| Grinder direction and steps, basket range, temperature control | The setup choices, including "not sure" |
| The shot before it | A second, smaller shot, off by default |
| Recent shots, recipes and bean age (drift) | A list of shots like the Journal; each opens in the shot dial |
| Expected change | The "Next shot" card: the change, its direction and amount |
| Expected drift | Finer, coarser or no change, with a smallest and largest number of steps |

Every case also carries:

- **Source:** system or person. It never changes, even after a person confirms it.
- **Status:** draft, confirmed or disputed. Confirmed means a person judged it
  without seeing the expected answer and agreed, or the product manager settled it.
- **Owner:** an owner ID and a role, never a name or email, because the
  repository is public. Names show only to signed-in members. Before step 3, a
  case has a role and no owner ID.

Today's 80 cases start as system cases that aren't confirmed yet.

## Readiness

The agent proposes the requirements and the product manager approves them. Plain
checks then measure them, so readiness is never an AI's opinion. Each unmet
requirement says what's missing and leads to the work that would fix it.

Proposed requirements, counted from the code on 2027-01-01. The numbers are
starting values for the product manager to approve:

| Requirement, for each set | Suggestions (55 cases) | Grind drift (25 cases) |
| --- | --- | --- |
| Every rule or situation has at least 2 cases | Met: 6 of 6 | Met: 7 of 7 |
| Every possible answer has at least 2 cases | **Not met:** 10 of 14. One case each for puck screen, more yield, more milk, cooler water | Met: 3 of 3 |
| At least 15% of cases expect no change | Met: 18% | Met: 48% |
| A person has confirmed at least one case per rule or situation, and half the set | **Not met:** none recorded | **Not met:** none recorded |
| A target pass rate is set | **Not met:** only "all must pass" in the tests | **Not met:** the eval script says "not set" |

Two pass rates are shown, never blended into one score: confirmed cases, and the
rest. Confirmed cases decide a release. Until they're confirmed, today's 80 keep
blocking a release as they do now. New drafts never block.

## In scope, in three steps

Each step is useful by itself. Step 1 is enough to demo.

1. **See, judge and edit**
   - Overview: readiness and both pass rates for each set.
   - Cases: list, filter by source, status and result, and open one.
   - Judge: the tester sees a case without its name, Tare's answer or the expected
     one, says what they'd change, then sees all of them. A short note is optional.
   - Settle: the product manager sees each disagreement and picks the answer.
   - Edit: change, add, copy or remove a case, with Tare's real answer beside it.
   - Send: judgements and edits go to GitHub as one pull request. A private link
     for each role opens it, with no account.
2. **Cases drafted by an agent**
   - The agent proposes requirements, and drafts cases for the gaps.
   - It writes the situation and suggests an answer with a reason. It never takes
     the answer from Tare's own rules: such a case always passes and proves nothing.
   - Drafts are marked as system cases and wait for a person.
3. **Members, roles and owners**
   - Sign-in, three roles (product manager, tester, developer) and owner IDs.
   - How often testers agree when they judge the same case.

## Out of scope

- Changing the rules or their numbers. This changes what's expected, never how
  Tare decides.
- A single weighted score: it can hide a failure that matters.
- Ranking testers.
- Turning people's logged shots into cases: they're personal and the repository is
  public.
- Bag label cases, until that test exists (`specs/001-scan-a-bag/`). They're the
  first evals of real AI, so the overview must allow for a third set.

## Acceptance at the feature level

- Given a set of evals, when the overview opens, then each requirement shows as met
  or not met with its count, and the same cases always give the same result.
- Given a case, when it's opened, then it reads as a shot in the app's own words,
  with its source, status and owner or role, and no code or field names.
- Given a tester who hasn't answered yet, when they judge a case, then its name,
  Tare's answer and the expected one are hidden.
- Given a judgement that differs from the expected answer, when it's sent, then the
  case is disputed until the product manager settles it, and the expected answer
  is unchanged until then.
- Given a case drafted by the agent, when no person has confirmed it, then it
  doesn't count towards the confirmed pass rate and can't block a release.
- Given sending fails, or a case changed on `main` meanwhile, when that happens,
  then the work is kept and the person is told what to do.

## Screens to design

Step 1 first; the others when their step starts.

- **Overview:** ready, not ready, a failing confirmed case, no target set.
- **Cases:** all, filtered, no results, unsent changes, link not valid.
- **Case, suggestion and drift:** passing, failing, draft, confirmed, disputed;
  editing, new and empty, a required value missing, unsaved changes.
- **Judge:** before answering, agrees, disagrees, all done.
- **Settle a disagreement:** one answer, several different answers, none left.
- **Send:** reviewing, sending, sent, failed, changed on `main` meanwhile.

Phone and desktop for all of them.

## Decided by the product manager, 2027-01-01

- Changes go to GitHub as a pull request, not straight to the database.
- Testers judge without seeing the expected answer.
- Readiness is measured by plain checks against requirements a person approves.
- System cases stay drafts until a person confirms them, and two pass rates
  replace a weighted score.
- It's built in the three steps above.

## Assumptions

- "Evals" means the suggestion cases
  (`src/domain/suggest/__tests__/scenarios.test.ts`) and the grind drift cases
  (`src/domain/drift/scenarios.ts`).
- Notes are public once sent, so the note field says so.
- Editing an expected answer makes a case unconfirmed again.

## Open questions

- Are the requirement numbers right (2 cases, 15%, half confirmed), and what target
  pass rate should each set have? They can be settled while the screens are designed.
- Which AI provider drafts cases, and what may it cost? Decide before step 2.
