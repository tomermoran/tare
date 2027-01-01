import { createTranslator } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import { generateMetadata } from "@/app/(public)/welcome/page";
import messages from "@/i18n/messages/en.json";

// The real getTranslations needs a running Next.js request.
vi.mock("next-intl/server", () => ({
  getTranslations: async () => createTranslator({ locale: "en", messages }),
}));

afterEach(() => vi.unstubAllEnvs());

describe("/welcome metadata", () => {
  it("has the page's own title and description, in results and link previews (S1)", async () => {
    const { metaTitle: title, metaDescription: description } = messages.landing;
    expect(await generateMetadata()).toMatchObject({ title, description, openGraph: { title, description } });
    expect(title).not.toBe(messages.app.name);
    expect(description).not.toBe(messages.app.tagline);
  });

  it("gives its address in full, as the site's own, so it's listed once (S1)", async () => {
    vi.stubEnv("APP_ORIGIN", "https://app.example");
    expect(await generateMetadata()).toMatchObject({
      alternates: { canonical: "https://app.example/" },
      openGraph: { url: "https://app.example/" },
    });
  });

  it("names no address when the origin isn't set (local development)", async () => {
    vi.stubEnv("APP_ORIGIN", "");
    const { alternates, openGraph } = await generateMetadata();
    expect(alternates).toBeUndefined();
    expect(openGraph?.url).toBeUndefined();
  });

  it("promises no palate learning, here or in the app's own description", () => {
    expect(`${messages.landing.metaDescription} ${messages.app.tagline}`).not.toMatch(/learn|palate/i);
  });
});
