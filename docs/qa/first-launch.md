# First launch (STORY-01-01-01)

How each acceptance criterion is checked: automated where it can be, by hand
where it needs a real browser and Firebase.

| AC | What | Automated | Manual step |
| --- | --- | --- | --- |
| 1 | No sign-in, consent or survey | `StartScreen` › Starting; `StartGate` › Starts; route test "creates the account…" | 1 |
| 2 | Account, owner household and main persona created | `bootstrap.test.ts` (persona, drinks, owner, idempotent, race); `bootstrap-rollback.test.ts` | 2 |
| 3 | "Still setting up" when slow | `StartScreen` › Slow; `StartGate` › TurnsSlow | 3 |
| 4 | Failure says so, retry works, nothing partial | `StartScreen` › Failed; `StartGate` › FailsThenRetries; `bootstrap-rollback.test.ts` | 4 |
| 5 | Reopen lands in the same account | `bootstrap.test.ts` "same account on a second launch"; route test "finds the same household" | 5 |

Starter milk checks are skipped here (`it.todo`) and run in
TASK-01-01-08-QA1 once milks ship.

## Manual script

Use a test Firebase project in `.env.local` and `npm run dev`. Use a private
window so the browser starts with no Firebase account and no cookie.

A new visitor sees the landing page first (`specs/003-landing-page`). Below,
"open the app" in a new window includes pressing "Start your journal" there.

1. **First open.** Open `http://localhost:3000`. Expect the landing page and no
   `POST /api/session`. Press "Start your journal": the wordmark, then
   Brew's empty state with the tab bar. No sign-in, consent or questions.
   DevTools › Network shows exactly one `POST /api/session` → 204.
2. **What was created.** `npm run db:studio`: one new row each in `users`,
   `households` and `personas` (default), a `household_members` row with role
   `owner`, and nine `drink_types` for that household.
3. **Slow.** DevTools › Network › throttling "Slow 3G", new private window,
   open the app. After about 3 seconds "Still setting up…" appears under the
   wordmark, and the app opens when it finishes.
4. **Offline, then retry.** New private window, DevTools › Network › Offline,
   open the app. Expect "Couldn't get started", one sentence and "Try again";
   no tab bar or app content is reachable. Check in db:studio that no new
   household appeared. Go back online and press "Try again": the app opens.
5. **Reopen.** Close the tab and open the app again in the same window. It
   goes straight to the app with no `POST /api/session`. Delete the
   `tare_session` cookie (DevTools › Application › Cookies) and reload: one
   exchange, no landing page, and db:studio shows no new household (same
   Firebase account).

## Live site

After a change to the landing page or to starting, in a private window on a
computer. None of it needs the database. Keep the window open until the end, with
a second tab in it: closing a private window deletes its data.

- [ ] **1.** Open Tare: the landing page. Press "Start your journal": the
      first-run steps, with no sign-in.
- [ ] **2.** Close the tab and open Tare again in the same window: the first-run
      steps.
- [ ] **3.** Add a machine, then open `/welcome` and press the button: Brew, with
      the machine still in Setup.
- [ ] **4.** Delete the `tare_session` cookie (DevTools › Application › Cookies)
      and open Tare: Brew, with the machine still there.
- [ ] **5.** Delete both `tare_session` and `tare_started` and open Tare: Brew,
      with the machine still there. The landing page may show for a moment.
