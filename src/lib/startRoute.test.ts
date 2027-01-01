import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/(public)/start/route";

// connection() only works inside a running Next.js request.
vi.mock("next/server", async (original) => ({
  ...(await original<typeof import("next/server")>()),
  connection: async () => undefined,
}));

describe("GET /start", () => {
  it("remembers for 400 days that this browser has started (S2)", async () => {
    const cookies = (await GET()).headers.getSetCookie();
    expect(cookies).toHaveLength(1);
    expect(cookies[0]).toMatch(/^tare_started=1;/);
    expect(cookies[0]).toMatch(/Max-Age=34560000/i);
    expect(cookies[0]).toMatch(/Path=\/(;|$)/i);
    expect(cookies[0]).toMatch(/HttpOnly/i);
    expect(cookies[0]).toMatch(/SameSite=lax/i);
  });

  it("opens the app at a relative address, whatever host the request names (S2)", async () => {
    const res = await GET();
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("/");
  });

  it("is never cached, so every press sets the cookie", async () => {
    expect((await GET()).headers.get("cache-control")).toBe("no-store");
  });
});
