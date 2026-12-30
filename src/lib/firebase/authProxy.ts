/*
 * Firebase's sign-in helper pages, served from this app's own origin.
 *
 * Redirect sign-in (used on iPhone, see google.ts) hands its result back
 * through an iframe on `authDomain`. Safari 16.1+, Firefox 109+ and Chrome
 * 115+ block that iframe's storage when it is on another site, so the result
 * never arrives and the person lands back signed out with no error. Firebase's
 * fix for apps not on Firebase Hosting is to proxy the helpers and point
 * `authDomain` at the app's own host:
 * https://firebase.google.com/docs/auth/web/redirect-best-practices (option 3)
 *
 * The proxy alone changes nothing; NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN turns it
 * on (see DEPLOYMENT.md, "Sign-in").
 */

/** The rewrites for next.config.ts; none without a project, e.g. in CI builds. */
export function firebaseAuthRewrites(projectId: string | undefined) {
  if (!projectId) return [];
  const helpers = `https://${projectId}.firebaseapp.com`;
  return [
    { source: "/__/auth/:path*", destination: `${helpers}/__/auth/:path*` },
    // The project's public web config, which the helper pages can ask for.
    { source: "/__/firebase/init.json", destination: `${helpers}/__/firebase/init.json` },
  ];
}
