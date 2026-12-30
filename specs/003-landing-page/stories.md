# Stories: Landing page

Spec: `spec.md`. Screens: `design.md`, in Storybook under `Screens/Landing`.
Three stories, 8 points. Each becomes an issue once approved.

"New visitor" is either person in the spec who has never used Tare on this
browser: someone who makes espresso at home, or someone arriving from a
portfolio.

## S1. See what Tare is before starting (3 points)

As a new visitor, I want to see what Tare does and try it on an example, so that
I can tell whether it's for me before I set anything up.

- Given a browser that has never used Tare, when I open Tare's address, then I
  see the landing page, and no account is created.
- Given I read only the headline and the line under it, then I know that Tare is
  an espresso journal and that it works towards my taste on my own equipment.
- Given the example shot, when I choose how it tasted, then I see the change the
  app itself would suggest for that shot.
- Given I read on, then the page tells me when to choose something else and the
  three things I do to start.
- Given any browser, whether or not it has used Tare, when I open `/welcome`,
  then I see the same page.
- Given an invitation link, when I open it as a new visitor, then I see the
  invitation as today. If it no longer works, its "Open Tare" leads to the landing
  page.

The page's title, description and address in search results and link previews are
part of this story. Screens: Page, Phone, RightToLeft. The invitation is today's
screen.

## S2. Start my journal without signing up (2 points)

As a new visitor, I want one button that opens the app, so that I can start
without creating an account.

- Given the landing page, when I press either "Start your journal" button, then
  the app opens at the first-run steps, with no sign-in and no questions.
- Given starting is slow or fails, when I wait or press "Try again", then I see
  the same messages as today and don't go back to the landing page.
- Given I started but added nothing, when I come back to Tare's address, then I
  get the first-run steps, not the landing page.
- Given I already use Tare, when I press the button on `/welcome`, then I get my
  own Brew with everything still there.

Screens: Page, Phone. The start screen and the first-run steps are today's.

## S3. Go straight to Brew when I come back (3 points)

As someone who uses Tare, I want its address to keep opening Brew, so that the
landing page never stands between me and my next shot.

- Given I've used Tare on this browser, when I open its address, then I get Brew.
- Given my 14-day session has expired, when I open its address, then I get Brew
  with the same history.
- Given I last used Tare before the landing page existed and my session has
  expired, when I open its address, then I'm taken to Brew without pressing
  anything. The landing page may show for a moment.
- Given I joined a household from an invitation, when I open Tare's address
  later, then I get Brew.
- Given I've cleared this browser's data, when I open its address, then I see the
  landing page, because the browser no longer holds my journal.

Screens: none new; Brew as today.
