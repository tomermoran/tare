# Spec: Scan a bag to fill in its details

Release: 1, Add a bag from a photo (`docs/releases/add-a-bag-from-a-photo.md`).
Issue: #934.

Draft. Lines marked **(proposed)** are recommendations the product manager
hasn't confirmed yet.

**Problem.** Adding a coffee that isn't in the catalog means typing its
roaster, name, roast level and tasting notes, and finding web links for it. The
catalog starts with two coffees, so nearly every new bag needs this. It comes
at the worst moment: a new bag is open and the person wants to brew.

**Who it's for.** An everyday home enthusiast with a new bag in hand and their
phone nearby, including someone adding their first bag.

## In scope

- Scanning from "Add a bag", with the camera or a photo already on the device.
- Reading the roaster, coffee name, roast level (from the fixed list) and up to
  four tasting notes.
- Reading the bag's weight, when it's printed.
- One photo, with an optional second for details on the other side.
  **(proposed)**
- Labels in English and Hebrew. Names are kept as printed, not translated.
  **(proposed)**
- Checking and correcting everything on one screen, then saving the coffee and
  the bag together.
- Saving without web links. A scanned coffee stays private to the household
  until it's verified, like other additions. **(privacy proposed)**
- Making links optional for coffees typed by hand, so a failed scan never leads
  to a dead end. **(proposed)**
- An eval with a pass rate against the release's targets, and monitoring that
  records outcomes and counts, never photos or label text.

## Out of scope

- Reading the roast, packing or best-before date, lot or origin. They can still
  be entered by hand; a misread date would quietly throw off the freshness clock.
- Recognising a coffee under a different spelling or language, and confirming a
  match: that's `specs/002-recognise-a-coffee/` (#935).
- Barcodes, equipment, several bags in one photo, and suggested recipes.
- Keeping the photo. It's used for the scan and then discarded. **(proposed)**

## Acceptance at the feature level

- Given a clear photo of a bag, when it's scanned, then the details printed on
  it are filled in for checking, and nothing is saved yet.
- Given a detail that isn't on the label or can't be read, when the scan
  finishes, then that field is empty and never guessed.
- Given a scan result, when the person corrects any field and saves, then the
  coffee and the bag are added with their corrections, with no link asked for.
- Given the roaster, coffee name or weight is empty, when the person saves, then
  Tare asks for that field and keeps everything else.
- Given a scan that fails, finds no coffee label or takes too long, when it
  ends, then the person can try again or type the details, and keeps anything
  they had already entered.
- Given the camera is refused or missing, when the person wants to scan, then
  they can choose a photo or type instead.

## Screens to design

- Add a bag: with scanning as the first choice and typing still available.
- Scanning: in progress, taking longer than usual, failed, no label found,
  offline, scanning unavailable.
- Check the details: everything read, some fields empty, required field missing,
  second photo added, saving, save failed.

## Open questions

1. How many photos can one scan use? Proposed: one, with an optional second.
2. Can coffees typed by hand be saved without links? Proposed: yes. Equipment
   still needs them.
3. What happens when a scanned coffee has exactly the same roaster and name as
   one the household can already see? Every merge goes live, so this feature
   could create duplicates before #935 ships. Proposed: offer the existing
   coffee on an exact match here, and leave everything less certain to #935.
4. How is the person told that the photo goes to an outside AI provider?
   Proposed: one line beside the scan button, with no consent screen.
5. Is there a limit on scans? Tare needs no sign-in, and each scan costs money.
   Proposed: a daily limit per household, with typing always available. The
   number is set in the plan.

The AI provider and the source of the eval images are open questions in the
release plan. They're needed before the plan stage, not before design. That plan
still lists weight as out of the release; it needs updating to match this spec.
