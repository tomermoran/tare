# Tasks: Landing page

Plan: `plan.md`. Each wave is one pull request; tasks within a wave don't depend on each other. Tick a task in the commit that completes it.

## Wave 1: See the page at /welcome and start from it

Anyone with the link can open the page on the live site. Tare's own address
doesn't change yet, so the page can be tried and shown to people first.

- [x] Show the approved screen at `/welcome`, with its button's address passed in (S1, S2). Done when: `welcomePage.test.ts` shows the page's own title and description; `LandingScreen` stories show both buttons, when to choose something else and the three starting steps.
- [x] Add `src/lib/firstVisit.ts` with the marker cookie, and set the marker at `/start` and whenever a session is created (S2, S3). Done when: `startRoute.test.ts` shows the marker set for 400 days, a redirect to the relative address `/` and no caching; `session-route-success.test.ts` shows every new session sets the marker, and `session-route.test.ts` that a refused one doesn't.
- [ ] Change the app's own description (`app.tagline` in `en.json`) to "An espresso journal for people who make coffee at home." Done when: no page's description says that Tare learns a palate. *Claude's recommendation, not yet confirmed by the product manager: point it out in the pull request, so it can be changed or dropped.*

Whole wave: a browser run against a production build opens `/welcome` with and without the marker, with no request to Firebase or `/api/session`, then presses the button and reaches the start screen at `/`.

**Then, the product manager:** show `/welcome` to two people who don't know Tare. After only the headline and the line under it, ask what it is. It passes if both say, in their own words, that it's for keeping track of espresso and getting it closer to their taste. If not, reword before wave 2.

## Wave 2: Make it the first thing new visitors see

- [ ] Show the landing page at `/` to browsers that haven't started, and take people from before the marker to Brew (S1, S2, S3). Done when: `firstVisit.test.ts` covers no cookies, the marker, a session without the marker (Brew, and the marker is set) and both, and shows the check covers only `/`; `ReturningVisitor` stories show it leaves for `/start` when a stored account is found, and stays with an empty store, no store (and creates none), unreadable storage and at `/welcome`; `welcomePage.test.ts` shows full canonical and preview addresses when `APP_ORIGIN` is set. A browser run against a production build shows a new visitor making no request to Firebase, Start then Back staying in the app, a failed start staying in the app after a reload, a stored account leading to the app, `/join` and `/__/auth` unaffected, and a dead invitation's "Open Tare" leading to the landing page.
- [ ] Update the manual checks and the documents (S1, S2, S3). Done when: `docs/qa/first-launch.md` starts at the landing page and has a "Live site" section with the five checks below, needing no database access; the fresh-tab steps in `docs/qa/google-sign-in.md` press "Start your journal" first; "Updates" in `docs/spec.md` and the Firebase line in `CLAUDE.md` say what `/` shows and when the account is created.

**Then, the product manager,** on the live site in a private window on a computer:

1. Open Tare: the landing page. Press "Start your journal": the first-run steps, with no sign-in.
2. Close the tab and open Tare again in the same window: the first-run steps.
3. Add a machine, then open `/welcome` and press the button: Brew, with the machine still in Setup.
4. Delete the `tare_session` cookie and open Tare: Brew, with the machine still there.
5. Delete both `tare_session` and `tare_started` and open Tare: Brew, with the machine still there. The landing page may show for a moment.
