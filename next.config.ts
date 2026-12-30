import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { firebaseAuthRewrites } from "./src/lib/firebase/authProxy";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The invitation page (TD-11): its link is a credential, so it is never
  // sent on as a referrer, cached or indexed.
  async headers() {
    return [
      {
        source: "/join/:token*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  // Firebase's sign-in helpers on our own origin, so Google sign-in by
  // redirect works on iPhone.
  async rewrites() {
    return firebaseAuthRewrites(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
