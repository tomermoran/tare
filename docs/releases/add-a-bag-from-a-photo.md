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
| Scan a bag to fill in its details | Photograph a bag, correct the roaster, name, roast level and tasting notes Tare read, and add the coffee and bag. Anything not on the label stays empty, and typing still works if a scan fails. (#160, #161, #162) | `specs/001-scan-a-bag/` |
| Recognise a coffee you already know | Scan a coffee that's already in Tare, confirm the match, and keep its recipes and history instead of creating a duplicate. | `specs/002-recognise-a-coffee/` |

The eval and monitoring ship inside the first feature, because the spec
requires both for every AI feature.

**Out of this release:** reading dates, weight or lot from the label; AI
matching of duplicates (#40); scanning equipment; community starting recipes.

**Depends on:**

- An account and API key with the chosen AI provider, for the app and for CI.
- The three open phase 1 device checks (#859, #879, #890).

## Decided

- A scanned coffee can be saved without web links, and so can a new roaster on
  the same scan. A link is one identifier among others: it helps avoid
  duplicates and identify the canonical product, but isn't required.

## Assumptions

- Without a link, the roaster and coffee names are what catch a duplicate: the
  user is offered a matching coffee before a new one is created.
- A coffee saved without a link follows the existing rule for household
  additions: visible only to that household until verified.
- Coffees typed by hand and equipment still need a link.

- Matching uses the existing catalog search on names and aliases, and the user
  confirms it. The scanning epic (#35) leaves the method open.
- Hebrew labels count as well as English, because the starter catalog already
  has Hebrew names. The eval includes both.
- Photos are used for the scan and then discarded. The spec has no place to
  store them.

## Open questions

1. **Should the scan also read the weight and dates?** Weight is the one
   required detail of the bag itself, and the roast date drives the freshness
   clock, but the epic leaves both out. Recommended: keep them out at first and
   add them if the eval shows labels are read reliably.
2. **Which AI provider?** The spec names Gemini Flash without a version.
   Recommended: start there, on the paid tier, because Google's
   [pricing page](https://aistudio.google.com/docs/pricing) says free-tier
   content is used to improve its products (checked 2026-12-30). Confirm the
   model by running the eval.
3. **Where do the eval images come from?** The repository is public and the
   process bars real photos from it. Recommended: made-up labels in the
   repository for CI, plus a private set of real bags checked before release.

## Outcome

Filled in at the release review.
