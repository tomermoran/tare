# Spec: Scan a bag to fill in its details

Release: 1, Add a bag from a photo (`docs/releases/add-a-bag-from-a-photo.md`).
Issue: #934.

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
- Labels in English and Hebrew. Names are kept as printed, not translated.
- Checking and correcting everything on one screen, then saving the coffee and
  the bag together.
- Saving without web links. A scanned coffee stays private to the household
  until it's verified, like other additions.
- Making links optional for coffees typed by hand, so a failed scan never leads
  to a dead end. Equipment still needs links.
- Offering the existing coffee when the roaster and name exactly match one the
  household can already see, so buying it again doesn't create a duplicate.
- One line beside the scan button saying the photo is sent to an AI service and
  Tare doesn't keep it. There's no separate consent step.
- Scanning without a sign-in, up to a daily limit per household and one for the
  whole app, because each scan costs money. Past either, people type instead.
- An eval with a pass rate against the release's targets, and monitoring that
  records outcomes and counts, never photos or label text.

## Out of scope

- Reading the roast, packing or best-before date, lot or origin. They can still
  be entered by hand; a misread date would quietly throw off the freshness clock.
- Recognising a coffee under a different spelling or language: that's `specs/002-recognise-a-coffee/` (#935).
- Barcodes, equipment, several bags in one photo, and suggested recipes.
- Keeping the photo. It's used for the scan and then discarded.

## Acceptance at the feature level

- Given a clear photo of a bag, when it's scanned, then the details printed on
  it are filled in for checking, and nothing is saved yet.
- Given a detail that isn't on the label or can't be read, when the scan
  finishes, then that field is empty and never guessed.
- Given a scan result, when the person corrects any field and saves, then the
  coffee and the bag are added with their corrections, with no link asked for.
- Given a scanned roaster and name that exactly match a coffee the household can
  see, when the person checks the details, then Tare offers that coffee, and
  using it keeps its recipes and history.
- Given the roaster, coffee name or weight is empty, when the person saves, then
  Tare asks for that field and keeps everything else.
- Given no camera, a daily limit reached, or a scan that fails, finds no label or
  takes too long, when that happens, then Tare says so, the person can type the
  details instead, and anything they had already entered is kept.

## Screens to design

- Add a bag: with scanning as the first choice and typing still available.
- Scanning: in progress, taking longer than usual, failed, no label found,
  offline, camera refused, daily limit reached.
- Check the details: everything read, some fields empty, required field missing,
  second photo added, coffee already in Tare, saving, save failed.

## Assumptions

- Hebrew labels count as well as English, because the starter catalog already
  has Hebrew names.
- A scanned coffee stays private until verified, because every household
  addition does today.

## Open questions

None block design. Before the plan stage:

- Which AI provider, and where do the eval images come from? Both are in the
  release plan.
- What are the daily limits? They depend on the provider's price per scan.
