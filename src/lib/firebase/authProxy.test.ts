import { getRewrittenUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import { firebaseAuthRewrites } from "./authProxy";

/*
 * Firebase's sign-in helpers on the app's own origin, matched by Next.js's
 * own config matcher. No real Firebase project.
 */

const APP = "https://tare.example";
const rewritten = async (path: string, projectId: string | undefined = "demo-project") => {
  const response = await unstable_getResponseFromNextConfig({
    url: `${APP}${path}`,
    nextConfig: { rewrites: async () => firebaseAuthRewrites(projectId) },
  });
  // A 3xx would send the browser to the other site, which is what this avoids.
  expect(response.headers.get("location")).toBeNull();
  return getRewrittenUrl(response);
};

describe("firebaseAuthRewrites", () => {
  it.each(["handler", "handler.js", "experiments.js", "iframe", "iframe.js", "links", "links.js"])("proxies the %s helper", async (file) => {
    expect(await rewritten(`/__/auth/${file}`)).toBe(`https://demo-project.firebaseapp.com/__/auth/${file}`);
  });

  it("keeps the query Google and the SDK send", async () => {
    const url = new URL((await rewritten("/__/auth/handler?state=abc&code=xyz"))!);
    expect(url.pathname).toBe("/__/auth/handler");
    expect(Object.fromEntries(url.searchParams)).toEqual({ state: "abc", code: "xyz" });
  });

  it("proxies the project's web config", async () => {
    expect(await rewritten("/__/firebase/init.json")).toBe("https://demo-project.firebaseapp.com/__/firebase/init.json");
  });

  it("leaves the app's own pages alone", async () => {
    for (const path of ["/", "/profile", "/join/token", "/api/session", "/__/other"]) expect(await rewritten(path)).toBeNull();
  });

  it("adds nothing when no Firebase project is set", () => {
    expect(firebaseAuthRewrites(undefined)).toEqual([]);
    expect(firebaseAuthRewrites("")).toEqual([]);
  });
});
