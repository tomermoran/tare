# Design: Scan a bag to fill in its details

Spec: `spec.md`. Click-through version and every state on one page (private to
the product manager): https://claude.ai/artifact/EziPaFv8QKXDzvu9L6rySr

## Screens

In Storybook, under `Screens/Scan a bag`. The app shows the same single column
on a wide screen, so desktop has one story per screen.

| Screen | States | Stories |
| --- | --- | --- |
| Whole flow | Clickable; the `outcome` control changes what the scan does | Walkthrough |
| Add a bag, start | Ready, no camera, daily limit reached | Start, StartNoCamera, StartLimitReached, DesktopStart |
| Reading the label | In progress, longer than usual, failed, no label found, offline | Reading, ReadingSlow, ReadingFailed, NoLabelFound, Offline, DesktopReading |
| Check the details | Everything read, some missing, second photo added, still missing after two, required missing, coffee already in Tare, using that coffee, Hebrew label, saving, save failed | CheckEverythingRead, CheckSomeMissing, CheckSecondPhotoAdded, CheckMissingAfterTwo, CheckRequiredMissing, CheckAlreadyInTare, UsingTheKnownCoffee, CheckHebrewLabel, Saving, SaveFailed, DesktopCheck, RightToLeft |

## New components

- `BagScanStart`, `BagScanReading`, `BagScanReview`: the three screens.
- `LabelPhotos`: the photo or photos being read. Nothing existing shows an image.
- `BagAddScreen` takes an optional `coffeeFields`, so checking a scan reuses the
  bag form for the weight, dates and saving.

## Choices approved with the screens

- "Add a bag" opens on scanning. "Enter it yourself" leads to today's form, so
  entering by hand takes one more tap than now. Adding a bag from a coffee's own
  page skips scanning, because the coffee is already known.
- The second photo is offered only when something wasn't found.
- "Take a photo" opens the phone's own camera, not a camera inside Tare.

## For the plan

- A second scan that fails returns to the details with what the first one read.
- A coffee entered by hand no longer needs links: the link fields on today's "Add
  a coffee" screen stay but become optional, with the wording changed to match.
- Whether a refused camera can be detected depends on the browser. Choosing a
  photo is always on offer, so the flow works either way.

## States added while planning

Approved with the plan; built in wave 3.

- Reading the label, file can't be opened: like ReadingFailed, without "Try again".
- Check the details, coffee offered on saving: like CheckAlreadyInTare, scrolled
  into view, saying that saving again adds a separate coffee.

The note under the scan buttons now also names Google and its 55 days.

## First-use check

Not run. The check needs the project's `playwright` browser server, which wasn't
connected in the session that built these screens.

## Review log

### 2026-12-30, round 1

- **Feedback:** none; the product manager approved the screens as shown.
- **Changed:** nothing.
- **Spec changes:** none.
