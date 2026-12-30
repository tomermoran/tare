# Stories: Scan a bag to fill in its details

Spec: `spec.md`. Screens: `design.md`, in Storybook under `Screens/Scan a bag`.
Eight stories, 30 points. Each becomes an issue once approved.

"Home enthusiast" is the spec's everyday home enthusiast, with a new bag in hand
and a phone nearby.

## S1. Add a coffee without a web link (3 points)

As a home enthusiast, I want to add a coffee by hand without finding links for
it, so that I can always get a new bag into Tare.

- Given a coffee typed by hand with a roaster and name and no links, when I save,
  then it's added and chosen for my bag, visible only to my household.
- Given a new roaster with no website, when I save, then the roaster is added too.
- Given text in a link field that isn't a link, when I save, then Tare says so and
  keeps everything I entered.
- Given a roaster and name that exactly match a coffee my household can see, when I
  save, then Tare brings the offer of that coffee into view and says that saving
  again adds mine separately.
- Given a machine, grinder or basket, when I add it, then it still needs its link.

Screens: today's "Add a coffee", with the link fields optional and reworded.

## S2. Fill in a bag's details from a photo (5 points)

As a home enthusiast, I want to photograph my bag and have its details filled in,
so that I don't type them while I'm waiting to brew.

- Given I open "Add a bag", when it loads, then scanning is the first choice,
  "Enter it yourself" is there too, and a line says the photo goes to an AI
  service and Tare doesn't keep it.
- Given I open "Add a bag" from a coffee's own page, when it loads, then scanning
  is skipped, because the coffee is already known.
- Given a clear photo, taken now or already on my device, when it's read, then the
  roaster, name, roast level, up to four tasting notes and the weight printed on
  it are filled in, and nothing is saved yet.
- Given a detail that isn't printed or can't be read, when the scan finishes, then
  that field is empty and named as not found.
- Given a label in Hebrew, when it's read, then names stay as printed.

Screens: Start, DesktopStart, Reading, CheckEverythingRead, CheckSomeMissing,
CheckHebrewLabel, RightToLeft.

## S3. Check the details, then save the coffee and bag together (5 points)

As a home enthusiast, I want to correct what Tare read and save once, so that my
coffee and bag are right without going through two forms.

- Given a scan result, when I change any field and save, then the coffee and bag
  are both added with my corrections, and no link is asked for.
- Given the roaster, name or weight is empty, when I save, then Tare asks for that
  field and keeps everything else.
- Given saving fails, when I see the message, then neither the coffee nor the bag
  was added, my details are still there and I can save again.
- Given I came from logging a shot, when I save, then I return there with the new
  bag selected.
- Given I've got details on screen, when I cancel, then Tare checks before
  discarding them.

Screens: CheckEverythingRead, CheckRequiredMissing, Saving, SaveFailed,
DesktopCheck.

## S4. Add a photo of the other side (3 points)

As a home enthusiast, I want to photograph the other side when something is
missing, so that Tare can fill in the rest.

- Given something wasn't found in one photo, when I check the details, then I can
  photograph the other side. When everything was found, it isn't offered.
- Given a second photo, when it's read, then only fields that are still empty are
  filled, and nothing I typed or the first photo gave is changed.
- Given details are still missing after two photos, when I check them, then Tare
  names them and offers no third photo.
- Given the second photo can't be read, or today's scans run out, when I choose not
  to continue, then I return to the details as I left them.

Screens: CheckSomeMissing, CheckSecondPhotoAdded, CheckMissingAfterTwo, and
Reading with its failures.

## S5. Use a coffee I already have (3 points)

As a home enthusiast buying a coffee again, I want Tare to recognise its exact
name, so that its recipes and history stay in one place.

- Given the scanned roaster and name exactly match a coffee my household can see,
  when I check the details, then Tare offers that coffee.
- Given I choose it, when the bag form opens, then the coffee is chosen, the
  weight and any dates I entered are kept, and saving adds only a bag.
- Given I correct the names so that they match one, when I save, then Tare brings
  the offer into view and says that saving again adds mine separately. Nothing is
  added yet.
- Given I was offered it and save without using it, when saving finishes, then mine
  is added as a separate coffee.
- Given a match that only another household has added, when I scan, then I'm never
  told about it.

Screens: CheckAlreadyInTare, UsingTheKnownCoffee, and a new state for an offer
made on saving.

## S6. Carry on when a scan can't happen (3 points)

As a home enthusiast, I want a way forward whenever scanning doesn't work, so
that I can still add my bag.

- Given no camera, or one Tare can tell was refused, when I open "Add a bag", then
  I can choose a photo or type.
- Given a scan takes longer than 8 seconds, when I'm waiting, then Tare says so and I
  can keep waiting or type instead.
- Given a scan fails or I'm offline, when I'm told, then I can retry with the same
  photo or type instead.
- Given a photo with no coffee label, or one that can't be opened, when I'm told,
  then Tare offers another photo or typing, not the same photo again.
- Given my household or the whole app has used today's scans, when I open "Add a
  bag" or try to scan, then Tare says scanning is back tomorrow and I can type.

Screens: StartNoCamera, StartLimitReached, ReadingSlow, ReadingFailed,
NoLabelFound, Offline, DesktopReading, and a new state for a file that can't be
opened.

## S7. Test label reading before it ships (5 points)

As the Head of Product, I want label reading tested against clear targets, so
that I can trust it before anyone uses it.

- Given a change to how labels are read, when its pull request is checked, then 30
  made-up labels are scanned, and the check fails below 90% of printed details read
  correctly or 95% of absent details left empty.
- Given a photo with no coffee label, when the check runs, then it must be reported
  as having none. These photos are scored separately.
- Given my own photos of real bags, when I run the same check on my computer, then
  I get the same scores and no photo enters the repository.

Screens: none.

## S8. See how scanning does on the live app (3 points)

As the Head of Product, I want live scans counted, so that I know whether they
work, what they cost and how often people correct them.

- Given scans on the live app, when I run the report, then I see how many there
  were, their outcomes, time and cost, and how many of the first 20 bags saved from
  a scan needed no correction. Abandoned scans are counted apart.
- Given a bag saved from a scan, when it's counted, then the report shows whether a
  scanned detail was changed. Filling in an empty field isn't a correction.
- Given I used a coffee Tare already had, when the bag is saved, then it counts too.
- Given any scan, when it's recorded, then no photo or label text is stored or
  logged.

Screens: none.
