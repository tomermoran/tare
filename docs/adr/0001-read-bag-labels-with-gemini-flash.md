# 0001: Read bag labels with Google's Gemini Flash, on the paid tier

Status: Accepted
Date: 2026-12-30

## Context

Scanning a bag (`specs/001-scan-a-bag/`) needs a service that reads a photo of a
label, in English or Hebrew, and returns its details. The product spec already
named Gemini Flash without a version. The photo comes from someone's home, the
repository is public, and Tare has no budget beyond a prototype's.

Checked in Google's documentation on 2026-12-30:

- **Model:** `gemini-3.8-flash` is stable, with no shutdown date
  ([models](https://ai.google.dev/gemini-api/docs/models),
  [deprecations](https://ai.google.dev/gemini-api/docs/deprecations)).
- **Price per million tokens:** $0.75 in and $3.75 out through 2026-12-31, then
  $1.50 and $7.50 ([pricing](https://aistudio.google.com/docs/pricing)). Tare will
  launch at the higher price.
- **Training:** paid-tier content isn't used to improve Google's products;
  free-tier content is ([terms](https://ai.google.dev/gemini-api/terms)).
- **Retention:** even on the paid tier, Google keeps requests for 55 days to
  detect misuse
  ([abuse monitoring](https://ai.google.dev/gemini-api/docs/usage-policies)).
- **Logging:** separately, new projects also store every request by default,
  unless told not to ([logs](https://aistudio.google.com/docs/logs-datasets)).
- **Who may use it:** the app can't be directed at, or likely to be used by,
  under-18s. Israel and Germany are both supported
  ([regions](https://ai.google.dev/gemini-api/docs/available-regions)).

## Decision

Use Gemini Flash on the paid tier, starting with `gemini-3.8-flash`. Every
request turns Google's optional storage off. Tare never stores or logs the photo
or the label's text.

Test it with about 30 made-up labels in the repository, plus photos of real bags
that the product manager keeps on their own computer.

## Alternatives considered

- **The free tier:** Google may use its content to improve its products, and
  people there may read it.
- **Gemini 3.5 Flash-Lite:** $0.30 in and $2.50 out, so several times cheaper.
  Accuracy on labels is unknown, so the same test runs on it for comparison.
- **Real bag photos in the repository:** the repository is public and bars them.

## Consequences

- One paid service to set up, with a key for the app and another for the tests.
- Scans cost money without a sign-in, so daily limits are part of the feature.
- "Tare doesn't keep it" is true of Tare, not of Google's 55 days.
- Tare must stay a product for adults while it uses this service.
- Reading a label sits behind one function, so another model or provider can
  replace it if the test shows it's better.
- Revisit when the first test results are in, and when Google announces a
  shutdown date.
