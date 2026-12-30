# Spec: Landing page

Release: none; it stands alone, before release 1 (`docs/roadmap.md`).

**Problem.** A first visit to Tare opens straight into setup: add your machine,
grinder and basket. Nothing says what Tare is, what it does or why to use it,
so someone arriving from a portfolio can't tell what they're looking at.

**Who it's for.** Someone who makes espresso at home and has never heard of
Tare, and a portfolio visitor who may not make espresso at all.

## Main message

**Headline:** "Espresso the way you like it, on your own machine" (chosen by the
product manager).

Tare helps you get the best espresso for your taste, with the equipment you
have. The headline says this first, and says it positively: what you gain, not
what goes wrong. Suggesting what to change after a shot is how Tare does it, so
it comes after the headline.

## In scope

- A page at `/` for anyone who hasn't started using Tare on this browser: what
  it is, what it does that matters, when to choose something else, how to start.
- An example shot to try, answered by the app's own suggestion rules.
- One action, "Start your journal", which opens the app as a first visit does
  today.
- The same page at `/welcome` for everyone, so people who use Tare can see it.
- The page's own title and description, used in search results and link previews.

## Out of scope

- Any change to setup, sign-in or the app after "Start your journal".
- Naming or ranking other products, testimonials, usage numbers, analytics.
- AI features and palate learning: neither exists yet, so neither is mentioned.
  The page says "the way you like it", never that Tare learns your taste. That
  can change when learning ships (release 2).

## Acceptance at the feature level

- Given a browser that has never used Tare, when it opens `/`, then it shows the
  landing page and no account is created.
- Given the landing page, when the person presses "Start your journal", then the
  app opens at the first-run steps, with no sign-in.
- Given someone who has used Tare on this browser, when they open `/`, then they
  get Brew, even if their 14-day session has expired.
- Given the example shot, when the visitor chooses how it tasted, then the
  change shown is the one the app would suggest.
- Given an invitation link, when it's opened by a new visitor, then the
  invitation shows as before, not the landing page.
- Given a first-time visitor, when they read only the headline and the line under
  it, then they know that Tare is an espresso journal and that it works towards
  their taste on their own equipment.

## Screens to design

- Landing page: one state, at phone and desktop widths.

## What the page claims, and why it's true

| Claim | Where it comes from |
| --- | --- |
| Works towards your taste | Taste answers are relative to what's just right for that person, and suggestions follow them (`src/domain/suggest`) |
| Works with your equipment | Recipes belong to one machine, grinder and basket; changes come in that grinder's own steps and within the basket's dose range |
| One change to try after an off shot | `src/domain/suggest` |
| Grind follows the beans' age, after a saved recipe and a few measured shots | `src/domain/drift` (at least 3 shots) |
| Re-dial one coffee and the other recipes can follow | `src/domain/servicing.ts`; the person confirms the shift |
| The next bag of the same coffee starts from the recipe that worked | A recipe belongs to the coffee, not to one bag, unless the person chooses "this bag only" (`docs/spec.md`, DQ-29) |
| Separate recipes for each person | Recipes belong to a persona |
| Many other apps log shots, and some suggest a change | Store listings and sites of Beanconqueror, Degas, Tampio, Brewmie, Mr Beanbag, Espresso Metrix and HomeBarista, checked 2026-12-30 from copies dated October to December 2026 |

None of those seven listings mentions carrying recipes across a grinder service
or keeping recipes for several people. A listing can leave a feature out, so the
page says what Tare does and never claims to be the only one. Suggesting a grind
from taste, and allowing for bean age, are **not** unique: at least three of the
seven do the first, and Degas, Brewmie and Espresso Metrix mention the second.

## Open questions

- The app's own description still says it "learns your palate", which is planned
  for release 2. The landing page doesn't repeat it. Should the app's change too?
  Planned for wave 1 as "An espresso journal for people who make coffee at home.",
  on Claude's recommendation; the product manager confirms or changes it when
  reviewing that pull request.
