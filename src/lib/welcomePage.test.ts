import { createTranslator } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import { generateMetadata } from "@/app/(public)/welcome/page";
import messages from "@/i18n/messages/en.json";

// The real getTranslations needs a running Next.js request.
vi.mock("next-intl/server", () => ({
  getTranslations: async () => createTranslator({ locale: "en", messages }),
}));

describe("/welcome metadata", () => {
  it("has the page's own title and description, in results and link previews (S1)", async () => {
    const { metaTitle: title, metaDescription: description } = messages.landing;
    expect(await generateMetadata()).toMatchObject({ title, description, openGraph: { title, description } });
    expect(title).not.toBe(messages.app.name);
    expect(description).not.toBe(messages.app.tagline);
  });

  it("promises no palate learning, here or in the app's own description", () => {
    expect(`${messages.landing.metaDescription} ${messages.app.tagline}`).not.toMatch(/learn|palate/i);
  });
});
