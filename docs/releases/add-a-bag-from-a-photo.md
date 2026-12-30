# Release 1: Add a bag from a photo

**Goal:** Add a new bag by photographing it and checking the result, instead
of typing its details.

**Success metrics** (targets are proposals; the spec gives none):

- **Scan accuracy:** an eval on at least 30 labelled bag images, run in CI — target 90% of the details printed on the bag read correctly.
- **No guessing:** the same eval, counting details that aren't on the bag — target 95% left empty.
- **Scans that need no correction:** of the first 20 real bags scanned, those saved without changing a scanned detail — target 70%. Recorded as counts only, never photos or label text.

**Features, in build order:**

| Feature | What the user can do when it ships | Spec |
| --- | --- | --- |
| Scan a bag to fill in its details | Photograph a bag, correct the roaster, name, roast level, tasting notes and bag weight Tare read, and add the coffee and bag. Anything not on the label stays empty, and typing still works if a scan fails. (#160, #161, #162) | `specs/001-scan-a-bag/` |
| Recognise a coffee you already know | Scan a coffee that's already in Tare, confirm the match, and keep its recipes and history instead of creating a duplicate. | `specs/002-recognise-a-coffee/` |

The eval and monitoring ship inside the first feature, because the spec
requires both for every AI feature.

**Out of this release:** reading dates or lot from the label; AI
matching of duplicates (#40); scanning equipment; community starting recipes.

**Depends on:**

- An account and API key with the chosen AI provider, for the app and for CI.
- The three open phase 1 device checks (#859, #879, #890).

## Decided

- Any coffee can be saved without web links, scanned or typed by hand, and so
  can a new roaster. A link is one identifier among others: it helps avoid
  duplicates and identify the canonical product, but isn't required. Machines,
  grinders and baskets still need one.
- The scan also reads the bag's weight when it's printed, because it's the one
  bag detail Tare requires. Dates are still entered by hand.
- The AI provider is Google's Gemini Flash on the paid tier
  (`docs/adr/0001-read-bag-labels-with-gemini-flash.md`).
- The eval uses 30 made-up labels in the repository, run in CI, plus photos of
  about ten real bags that the product manager keeps private and checks before
  release.

## Assumptions

- Without a link, the roaster and coffee names are what catch a duplicate: the
  user is offered a matching coffee before a new one is created.
- A coffee saved without a link follows the existing rule for household
  additions: visible only to that household until verified.
- Matching uses the existing catalog search on names and aliases, and the user
  confirms it. The scanning epic (#35) leaves the method open.
- Hebrew labels count as well as English, because the starter catalog already
  has Hebrew names. The eval includes both.
- Photos are used for the scan and then discarded. The spec has no place to
  store them.

## Outcome

Filled in at the release review.
