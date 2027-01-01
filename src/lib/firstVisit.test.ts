import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "@/proxy";
import { SESSION_COOKIE } from "@/server/auth/session-shared";
import { STARTED_COOKIE } from "./firstVisit";

const ORIGIN = "https://app.example";

function open(...cookies: string[]) {
  const res = proxy(new NextRequest(`${ORIGIN}/`, { headers: { cookie: cookies.map((name) => `${name}=x`).join("; ") } }));
  const rewrite = res.headers.get("x-middleware-rewrite");
  return { shows: rewrite ? new URL(rewrite).pathname : "brew", sets: res.headers.getSetCookie() };
}

describe('what "/" shows', () => {
  it("is the landing page for a browser with neither cookie: new, or its data cleared (S1, S3)", () => {
    expect(open()).toEqual({ shows: "/welcome", sets: [] });
  });

  it("is Brew once started, even when the session has expired (S2, S3)", () => {
    expect(open(STARTED_COOKIE)).toEqual({ shows: "brew", sets: [] });
    expect(open(STARTED_COOKIE, SESSION_COOKIE)).toEqual({ shows: "brew", sets: [] });
  });

  it("is Brew for a session from before the marker, which is then set (S3)", () => {
    expect(open(SESSION_COOKIE)).toEqual({
      shows: "brew",
      sets: [expect.stringMatching(/^tare_started=1;.*Max-Age=34560000/i)],
    });
  });
});

describe("where the check runs", () => {
  const runs = (url: string) => unstable_doesMiddlewareMatch({ config, nextConfig: {}, url });

  it('covers "/", with or without a query', () => {
    expect(runs("/")).toBe(true);
    expect(runs("/?from=link")).toBe(true);
  });

  it.each(["/join/abc", "/__/auth/handler", "/api/session", "/start", "/welcome", "/beans", "/profile"])(
    "leaves %s alone",
    (url) => expect(runs(url)).toBe(false),
  );
});
