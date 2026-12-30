# Roadmap

First make a new bag quick to add, then tune the advice to each person's
taste, then learn from other people with a similar palate.

| Horizon | Release | Outcome for the user |
| --- | --- | --- |
| Now | 1. Add a bag from a photo ([plan](releases/add-a-bag-from-a-photo.md)) | Photograph a bag, check what Tare read, and save it with little typing (#35) |
| Next | 2. Advice tuned to your taste | Get suggestions that aim for what you like in each drink, learned from your shots with no survey (#37) |
| Next | 3. A coach that explains the fix | After a bad shot, understand what went wrong and why the change should help, based on guides and your equipment's manuals (#36) |
| Later | 4. Share your shots, if you choose | Opt in to share your measured shots anonymously, with duplicate coffees merged so they line up (#38, #40) |
| Later | 5. Start a new bag from similar palates | Start a new bag from what worked for people with your taste, instead of from scratch (#39) |

Also Later, not yet placed: weather as a drift factor, pressure profiles, a
combined freshness score.

**Before release 1:** phase 1 is built, but three checks on real devices with
a real Google account are still open: joining a household (#859), linking
Google (#879) and keeping two histories apart (#890).

**Also before release 1:** a [landing page](../specs/003-landing-page/spec.md)
that tells new visitors what Tare is and why to use it. It stands alone and
doesn't move any release.

## Which AI feature comes first

**Recommended: bag scanning (#35).** It is awaiting the product manager's
choice; the order above assumes it.

| Option | For | Against |
| --- | --- | --- |
| **Bag scanning (#35)**, size M | Works from the first bag, with no history needed. A label gives a clear right or wrong answer, so it is the easiest first eval. The user checks every result, so a wrong read does little harm. | A convenience, used only when a bag is bought. Not one of the two core differentiators. |
| **Palate learning (#37)**, size M | A core differentiator. Taste answers are already recorded, but suggestions only use the current shot and the one before it. | Needs enough rated shots per person and drink. "Drink style" isn't defined, and there is no agreed way to score a learned taste. May need only rules, not AI. |
| **Diagnostic Coach (#36)**, size L | Helps at the most frustrating moment, a bad shot. | The rule-based suggestions already give one change with a reason, so the gain is smaller. Needs a golden dataset and licensed guides and manuals. Its evals score fit to palate, which needs #37 first. |

The community features (#38, #39, #40) can't come first: they need shared
shots, and matching people needs palate learning.

**Choose palate learning instead** if showing the differentiator early matters
more than a small, low-risk first AI release. Releases 1 and 2 then swap, and
nothing else moves.

## Assumptions

- Phase 1's scope is complete apart from the three checks above.
- Palate learning comes before the Coach because the Coach's evals depend on
  it. The spec doesn't set this order.
- Sharing and merging duplicates are one release because the community release
  needs both. It may split when planned.
- No dates: the spec and issues give none.

## Open questions

- Which AI feature comes first: scanning, palate learning or the Coach?
- Is palate learning rules, AI or both? Decide when planning release 2.
- Who supplies the Coach's guides, manuals and golden dataset, and under what
  licence? Decide before planning release 3.
- How do people withdraw consent, and what happens to shots they already
  shared? Decide before planning release 4.
