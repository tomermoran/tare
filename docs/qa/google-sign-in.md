# Google sign-in on a phone

One pass for the manual checks left in #859 (joining), #879 (linking) and #890
(keeping two histories apart). Do the settings in `DEPLOYMENT.md`, "Sign-in",
first.

**You need:** an iPhone on iOS 16.1 or later, a computer, and three Google
accounts, G1, G2 and G3, that have never been used with Tare. "Fresh" means a new
Private tab, with every other Private tab closed first. Open links in Safari
itself, not inside another app.

Tare opens on the landing page in a fresh tab. Invitation links skip it.

These checks run on the live app and leave test households behind, so don't use
your own Tare browser or Google account.

## Link a Google account (#879)

- [ ] **1. iPhone, fresh tab.** Open Tare, press "Start your journal" and add any machine (that is enough to
      count as history). Then Profile → "Link your Google account" and choose
      G1. You land back on Profile, which says "Linked to Google", and the
      machine is still in Setup. *The bug: you land back on Profile, not
      linked, with no message.*
- [ ] **2. iPhone, new fresh tab.** Press "Start your journal", then start linking, then go back from Google's
      page. You are on Profile, not linked, with no error, and the button can be
      tapped again.
- [ ] **3. Same tab, offline.** With Profile open, turn on Airplane Mode and tap
      "Link your Google account". It says "Couldn't link right now. Nothing has
      changed." with "Try again". Turn Airplane Mode off.
- [ ] **4. Computer, fresh window.** Press "Start your journal", add a machine and link G2 from Profile. A
      pop-up opens and closes, and Profile says "Linked to Google".

## Keep two histories apart (#890)

- [ ] **5. iPhone, fresh tab, decline.** Press "Start your journal", then on Brew tap "Already use Tare? Sign in
      with Google" and choose G1. "This Google account already has a Tare
      history" appears. Cancel: Brew is still empty.
- [ ] **6. Same tab, switch.** Do it again and tap "Switch to that history".
      Brew says "Switched to your Tare history." and the machine from check
      1 is in Setup.
- [ ] **7. iPhone, fresh tab with its own history.** Press "Start your journal", add a machine, then
      link G1 from Profile. It warns that switching leaves this device's shots behind. Cancel:
      the machine is still there and Profile is not linked.

## Join a household (#859)

On the computer from check 4, add someone under Profile → "People you brew for"
and make an invite link for them. Send it to the iPhone.

- [ ] **8. iPhone, fresh tab, cancel.** Open the link, tap "Sign in with Google
      to continue", then go back. The invitation is still there and the button
      can be tapped again.
- [ ] **9. Account with history.** Continue and choose G1. It says you already
      use Tare with your own history, and nothing is joined.
- [ ] **10. Join.** Continue again and choose G3, which has no history.
      "Take over …'s profile?" appears; confirm, and Brew says "You've joined. This profile is yours now."
- [ ] **11. Computer, pop-up.** Make a second invite, open it in a fresh window
      and sign in with G1. A pop-up opens and closes, and it says you already use
      Tare with your own history.

## If a check fails

| What you see | Likely cause |
| --- | --- |
| Google says `redirect_uri_mismatch` | The redirect URI is missing or misspelled in the Google Cloud console |
| Back in Tare, nothing changed, no message | The Vercel variable still names `firebaseapp.com`, or production wasn't redeployed after the change |
| Tare's "not found" page at `/__/auth/handler` | The proxy isn't deployed, or `NEXT_PUBLIC_FIREBASE_PROJECT_ID` is missing |
| "Couldn't link right now" while online | The host isn't in Firebase's authorized domains |
