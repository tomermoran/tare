import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ReturningVisitor } from "@/components/landing/ReturningVisitor";
import { LandingScreen } from "@/components/screens/LandingScreen/LandingScreen";
import { START_PATH } from "@/lib/firstVisit";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const title = t("landing.metaTitle");
  const description = t("landing.metaDescription");
  // "/" shows this page to new visitors, so that is its one address in search
  // results and previews. Both need it in full, origin included.
  const url = process.env.APP_ORIGIN ? new URL("/", process.env.APP_ORIGIN).href : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: t("app.name"), title, description, url },
  };
}

/**
 * What Tare is (specs/003-landing-page): shown at "/" to new visitors
 * (src/proxy.ts), and here to anyone with the link, whether or not they use it.
 */
export default function WelcomePage() {
  return (
    <>
      <ReturningVisitor />
      <LandingScreen startHref={START_PATH} />
    </>
  );
}
