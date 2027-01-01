# Plan: Landing page

Spec: `spec.md`. Screens: `design.md`. Stories: `stories.md`.

## Approach

The approved screen gets its own page at `/welcome`. Tare's address, `/`, stays
Brew. A small check that runs before the page is built decides which one a
browser gets, so a new visitor never sees a flash of the app and never gets an
account by looking.

**Knowing who is new.** The session cookie lasts 14 days, so it can't tell a new
visitor from someone who has been away. A second cookie, `tare_started`, says only
that this browser has started using Tare. It holds no ID, scripts can't read it,
and it lasts 400 days, the most browsers allow. It's set in three places: when
"Start your journal" is pressed, whenever a session is created (this covers
invitations, Google sign-in and links straight to an inner page), and when someone
with a session but no marker opens `/`.

| The browser has | `/` shows |
| --- | --- |
| The marker | Brew |
| A session but no marker | Brew, and the marker is set |
| Neither | The landing page; the address stays `/` |

**Starting.** "Start your journal" is a plain link to `/start`, which sets the
marker and sends the browser to `/`. From there everything is today's code: the
start screen, the anonymous account, the first-run steps. The server sets the
marker because Safari drops cookies set by scripts after a week. The link must not
be prefetched, or looking at the page would count as starting.

**People from before the marker.** Tare has been live since 2026-11-30, so some
sessions have already expired, and those browsers hold neither cookie. They do
still hold their Firebase account. When the landing page shows at `/`, a small
script looks for a stored user record in the browser's own storage and, if there is one,
goes to `/start`. An empty Firebase store doesn't count: cancelling Google sign-in
on an invitation can leave one. The script never creates the store. It doesn't load Firebase or contact anyone. If the storage can't
be read, the landing page stays, and "Start your journal" still opens their
history. With cookies blocked the script does nothing, because `/start` would only
lead back to the same page.

**Back after starting.** Safari can bring the landing page back from memory without
asking the server. When that happens at `/`, the same script loads the page again,
and the marker leads to Brew. Found while building wave 2, in Safari's engine.

**What this can't get in the way of.** The check runs for `/` only. Invitations
(`/join`), Google's sign-in pages (`/__/auth`), the API and every inner page never
reach it.

A throwaway build of this approach was tried on 2026-12-30 with the code then on
`main`. In a real browser, a new visitor got the landing page with no Firebase
request, Start and then Back stayed in the app, a stored account with no cookies
led to the app, and `/join` and `/__/auth` weren't intercepted. There are no
Firebase keys in the cloud session, so starting a real account wasn't tried.

## Data changes

None: no database change, no migration and no new environment variable.

## Modules and components

New:

- `src/lib/firstVisit.ts`: the marker cookie, the two paths and the rule in the
  table above.
- `src/app/(public)/welcome/page.tsx`: the approved `LandingScreen`, with its own
  title, description and link preview. The preview needs full addresses, which
  come from `APP_ORIGIN`; the trial build produced only "/". From wave 2 its canonical
  address is `/`, so search engines don't list the page twice. In wave 1 `/` is
  still the app, so the addresses wait.
- `src/app/(public)/start/route.ts`: sets the marker and redirects. It redirects
  to the relative address `/`, because the trial build showed that an address
  built from the request can name the wrong host. It's never cached.
- `src/proxy.ts`: the check, limited to `/`. Next.js 16 calls this file "proxy";
  it used to be "middleware".
- `src/components/landing/ReturningVisitor.tsx`: the script for people from before
  the marker. It draws nothing and acts only at `/`, never at `/welcome`.

Changed:

- `src/i18n/messages/en.json`: the app's description.
- `src/app/api/session/route.ts`: also sets the marker.
- `docs/qa/first-launch.md` and `docs/qa/google-sign-in.md`: a fresh browser now
  starts at the landing page.
- `docs/spec.md`, "Updates": what `/` shows, and to whom. `CLAUDE.md`: the account is
  created on starting, not on the first visit.

An early draft of the routing exists outside the repository. It's a reference, not
a base: it lacks the last script, full preview addresses and the relative
redirect.

## How the acceptance criteria are proved

Unit tests only run from `src/domain`, `src/server`, `src/db` and `src/lib`, so the
tests for the check and for `/start` live in `src/lib`.

| Story | Criteria | Tests |
| --- | --- | --- |
| S1 | Landing page for a new browser | `firstVisit.test.ts` calls the check with no cookies |
| S1 | No account by looking | Browser run: no request to Firebase or `/api/session` |
| S1 | Headline and first line are enough | The first-use check already run (`first-use.md`); its evidence is weak, see Risks |
| S1 | The example gives the app's own suggestion | `TasteDemo` stories, already written |
| S1 | When to choose something else, and how to start | `LandingScreen` stories, extended to the three steps |
| S1 | `/welcome` for everyone; title, description, full addresses | `welcomePage.test.ts`; browser run with and without the marker |
| S1 | Invitation unchanged | `firstVisit.test.ts`: the check covers only `/`; browser run on `/join`, and from a dead link's "Open Tare" |
| S2 | Start opens the app | `startRoute.test.ts`: marker set, redirect to `/`, not cached; `LandingScreen` stories: both buttons lead to `/start`; browser run |
| S2 | Slow, failed, retry | `StartGate` stories, already written; browser run: a failed start and a reload stay in the app |
| S2 | Back before adding anything; the button for someone who uses Tare | `firstVisit.test.ts`: marker means Brew; `ReturningVisitor` story: restored from memory; browser run in Chromium and WebKit; live checklist |
| S3 | Back later, session expired, joined by invitation | `firstVisit.test.ts`; `session-route-success.test.ts`: every new session sets the marker |
| S3 | From before the marker | `ReturningVisitor` stories: account found, store with no account, no store, storage unreadable, cookies blocked, at `/welcome`; browser run; live checklist with a real account |
| S3 | Browser data cleared | `firstVisit.test.ts`: no cookies means the landing page |

"Browser run" is a scripted run against a production build, reported in the pull
request. "Live checklist" is `docs/qa/first-launch.md`: it needs a real account, so
the product manager runs it on the live site after merging wave 2.

## Risks

- **Someone who uses Tare gets the landing page:** the worst outcome here. The
  marker, the session and the stored account each prevent it, and pressing the
  button opens their history anyway. No data is touched in any case.
- **Going from the button to a real account isn't tested before merging:** previews
  have no database, and the cloud session has no Firebase keys. That step is
  today's code, unchanged. The live checklist covers it straight after merging;
  Vercel's rollback undoes the change in one step.
- **Safari can delete a site's storage after a period without use.** The marker
  may then outlive the account, and the person gets an empty Brew. That is what
  happens today, and linking Google prevents it.
- **We don't really know that a stranger understands the page:** both first-use
  visitors had background on Tare. The product manager accepted this on
  2026-12-31 and chose to go straight to everyone new, without showing it to two
  people first.
- **The page goes out of date:** it says nothing about AI today, and must be
  reviewed when bag scanning or taste learning ships.

## Approval

The product manager approved the stories, this plan and the two waves on
2026-12-30. The app's description (`tasks.md`, wave 1) was confirmed on
2026-12-31.
