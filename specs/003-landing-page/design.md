# Design: Landing page

Spec: `spec.md`. Design pull request: #942.

## Screens

| Screen | States | Where to see it |
| --- | --- | --- |
| Landing page | Desktop, phone, right to left | Storybook: Screens/Landing |

Built from existing components: ShotValues, ChipGroup, SuggestionCard, ListRow,
Card and the button styles. The screens aren't connected to the app yet: showing
the page at `/` and `/welcome` belongs to the build.

## New components

- TasteDemo: the example shot and its taste chips. It joins existing components
  to the suggestion rules; nothing existing did that outside the log.

## First-use check

Run on the approved screens with a stand-in for flow's agent: `first-use.md`. No
blockers. The changes it suggests are waiting for the product manager's decision.

## Review log

### 2026-12-30, round 1 (early draft)

- **Feedback:** the draft headline, "Know what to change when your espresso
  tastes off", is off-putting. Say positively that Tare helps you get the best
  result for your taste with your equipment.
- **Changed:** the headline is now "Espresso the way you like it, on your own
  machine", and the line under it ends on getting closer to your taste. The
  second section, "Good espresso doesn't stay put", became "Keep it tasting the
  way you like" for the same reason. Section headings are smaller on phones, so
  the headline leads. The example's taste answers use the app's own words.
- **Spec changes:** none; the headline was already in the spec.

### 2026-12-30, round 2

- **Feedback:** none; the product manager approved the desktop and phone screens.
- **Changed:** nothing.
- **Spec changes:** none.
