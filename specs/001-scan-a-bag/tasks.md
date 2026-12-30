# Tasks: Scan a bag to fill in its details

Plan: `plan.md`. Each wave is one pull request; tasks within a wave don't depend on each other. Tick a task in the commit that completes it.

## Wave 1: Add any coffee without links

People can use optional links straight away. The rest prepares for scanning. Needs the production migration, run by the product manager, before merging.

- [ ] Make links optional for coffees and new roasters, and offer an exact name match before adding (S1). Done when: DAL tests save with no links, reject a bad link, offer a match once (including accented names) and add separately on a second save, and never reveal another household's coffee; equipment tests still require a link; the "Add a coffee" stories show the approved wording, and an offer made on saving comes into view with focus.
- [ ] Add the `bag_scans` table, the daily limits and scan records, and move scans when someone joins a household (S6, S8). Done when: tests show the 11th household scan and the 51st app scan refused, two scans at once can't both take the last one, a new UTC day resets both, joining still works with scans recorded, and `isolation.test.ts` covers each function.
- [ ] Write the rules for a scan result in `src/domain/scan.ts` (S2, S4). Done when: tests cover details without printed words, roast levels outside the list, more than four notes, weights in g, kg, oz and lb, filling only empty fields, and counting corrections.
- [ ] Draw 30 made-up labels and 3 photos with no label (S7). Done when: the images and expected details are in `evals/bag-labels/`, and a test checks that every image has valid expected details, at least 10 labels are Hebrew and at least 40 details are absent.

## Wave 2: Prove Tare can read a label

Needs the tests project's key in GitHub. Nothing changes for users.

- [ ] Read a label with Gemini, and test it against the targets (S2, S7). Done when: `readLabel` tests cover a good reply, a malformed one, no label, a timeout and an error, and check that storage is off; `npm run evals:scan` passes both targets in CI; the pull request gives the scores, cost and time for 3.8 Flash and 3.5 Flash-Lite.
- [ ] Prepare photos on the phone (S2, S6). Done when: tests show a large photo resized to 1600 px, hidden data removed, an unreadable file reported, and each camera case detected.
- [ ] Save a coffee and its bag together, and record the scan as saved (S3, S5, S8). Done when: tests show both added or neither, corrections kept, a match returned before anything is added, a declined match added separately, the scan marked saved with its corrections for both a new and a known coffee, another household's scan refused, and no typed text in the error log.

## Wave 3: Build scanning behind the scenes

Nothing changes for users until wave 4.

- [ ] Add `POST /api/scan` (S2, S5, S6, S8). Done when: route tests cover no session, no key, a limit reached, a file too large or not a JPEG, each outcome, and a match in and outside the household; the logged line and stored row hold no label text; the server README and product spec describe the route.
- [ ] Wire the approved screens into `ScanBagFlow`, with scanning and saving passed in (S2 to S6). Done when: story tests walk through every state in `design.md`, including a second photo that fails or hits the limit, a file that can't be opened (no retry), a match used, declined and offered on saving (it scrolls into view with focus), corrections counted without filled-in blanks, and cancelling with unsaved details.
- [ ] Add the scan report (S8). Done when: `npm run scans:report` prints outcomes, time, cost, bags saved without a correction, and that rate for the first 20 bags saved from a scan, a test checks the numbers, and a version for the live database is documented in `DEPLOYMENT.md` for the product manager to run.

## Wave 4: Scan a bag

Needs the app's key in Vercel before merging.

- [ ] Open "Add a bag" on scanning, connected to the real scan and save (S2 to S6, S8). Done when: tests show it opens on scanning, on today's form for a known coffee, a resumed draft or no key, and on the limit message when none are left; a browser run from photo to saved bag passes with a stand-in for Gemini; saving records the scan and returns to the shot being logged; the privacy line has the approved wording; the first-use check has run on this build and its findings are in the pull request.
- [ ] Write the real-device checklist in `docs/qa/bag-scanning.md` (S2, S6). Done when: it covers the camera, a photo from the device, HEIC, a refused camera, offline and one Hebrew bag, on a phone or tablet and a computer.
