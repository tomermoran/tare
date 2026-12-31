import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LandingScreen } from "@/components/screens/LandingScreen/LandingScreen";
import { START_PATH } from "@/lib/firstVisit";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const title = t("landing.metaTitle");
  const description = t("landing.metaDescription");
  return {
    title,
    description,
    openGraph: { type: "website", siteName: t("app.name"), title, description },
  };
}

/** What Tare is, for anyone with the link, whether or not they use it (specs/003-landing-page). */
export default function WelcomePage() {
  return <LandingScreen startHref={START_PATH} />;
}
