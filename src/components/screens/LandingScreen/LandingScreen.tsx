import { useFormatter, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { LogoWordmark } from "@/components/brand/Logo/Logo";
import { TasteDemo } from "@/components/landing/TasteDemo";
import { buttonClass } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Icon } from "@/components/ui/Icon/Icon";
import { ListRow } from "@/components/ui/ListRow/ListRow";
import { ShotValues } from "@/components/ui/ShotValues/ShotValues";

/*
 * SCR-LANDING (specs/003-landing-page): what Tare is, what it does that
 * matters, and when to choose something else, for someone who has never
 * heard of it. The examples are fictional and drawn with the app's own
 * components. Every claim here must be true of the app today.
 */
export function LandingScreen({ startHref }: { startHref: string }) {
  const t = useTranslations();
  const format = useFormatter();
  const grind = (n: number, decimals = 0) => format.number(n, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  // A plain link: it leaves for a route that sets a cookie, so it must not be prefetched.
  const start = (
    <div className="flex flex-col items-start gap-3">
      <a href={startHref} className={buttonClass({ variant: "primary" })}>
        {t("landing.start")}
      </a>
      <p className="text-label text-ink-secondary">{t("landing.startNote")}</p>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-4 py-8 sm:px-6 lg:gap-32 lg:px-12 lg:py-12">
      <div className="flex flex-col gap-12 lg:gap-16">
        <LogoWordmark name={t("app.wordmark")} size={32} />
        <section className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-24">
          <div className="flex flex-col gap-6">
            <h1 className="max-w-[16ch] text-h1 text-balance text-ink lg:text-display">{t("landing.hero.title")}</h1>
            <p className="max-w-[46ch] text-body text-ink-secondary">{t("landing.hero.body")}</p>
            <div className="mt-2">{start}</div>
          </div>
          <TasteDemo />
        </section>
      </div>

      <section className="flex flex-col gap-16 lg:gap-24">
        <div className="flex flex-col gap-4">
          <h2 className="text-h2 text-balance text-ink lg:text-h1">{t("landing.moving.title")}</h2>
          <p className="max-w-[60ch] text-body text-ink-secondary">{t("landing.moving.body")}</p>
        </div>

        <Feature title={t("landing.ageing.title")} body={t("landing.ageing.body")}>
          <ListRow primary={t("drift.recipe")} end={grind(15, 1)} />
          <ListRow primary={t("drift.agedDays", { days: 18 })} end={t("drift.finer", { value: grind(0.5, 1) })} />
          <div className="flex items-baseline justify-between gap-4 pt-4">
            <span className="text-body text-ink">{t("drift.shown")}</span>
            <span className="text-display text-ink">{grind(14.5, 1)}</span>
          </div>
        </Feature>

        <Feature title={t("landing.servicing.title")} body={t("landing.servicing.body")}>
          <p className="text-label text-ink-secondary">{t("landing.servicing.caption")}</p>
          {(
            [
              ["washed", 18, 15],
              ["natural", 21, 18],
              ["blend", 16, 13],
            ] as const
          ).map(([coffee, from, to]) => (
            <ListRow
              key={coffee}
              primary={t(`landing.examples.${coffee}`)}
              end={
                <span className="flex items-center gap-2 text-body">
                  <span className="text-ink-secondary">{grind(from)}</span>
                  <Icon name="arrow" size={14} label={t("offset.to")} />
                  <span>{grind(to)}</span>
                </span>
              }
              className="last:border-b-0"
            />
          ))}
        </Feature>

        <Feature title={t("landing.people.title")} body={t("landing.people.body")}>
          <p className="text-label text-ink-secondary">{t("landing.people.caption")}</p>
          <ListRow
            primary={t("landing.people.you")}
            secondary={t("drinks.espresso")}
            end={<ShotValues size="compact" values={{ grind: 14, dose: 18, yield: 36, timeMs: 29_000 }} />}
          />
          <ListRow
            primary={t("landing.people.other")}
            secondary={t("drinks.flatWhite")}
            end={<ShotValues size="compact" values={{ grind: 15, dose: 18, yield: 40, timeMs: 27_000 }} />}
            className="border-b-0"
          />
        </Feature>
      </section>

      <section className="flex flex-col gap-8">
        <h2 className="text-h2 text-balance text-ink lg:text-h1">{t("landing.compare.title")}</h2>
        <dl className="border-t border-line">
          {(["feel", "notebook", "apps", "not"] as const).map((k) => (
            <div key={k} className="grid gap-2 border-b border-line py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12 lg:py-8">
              <dt className="text-h3 text-ink">{t(`landing.compare.${k}.title`)}</dt>
              <dd className="max-w-[60ch] text-body text-ink-secondary">{t(`landing.compare.${k}.body`)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-8 pb-16 lg:grid-cols-2 lg:gap-24">
        <div className="flex flex-col gap-8">
          <h2 className="text-h2 text-balance text-ink lg:text-h1">{t("landing.begin.title")}</h2>
          {start}
        </div>
        <div className="flex flex-col gap-6">
          <ol className="flex flex-col">
            {(["equipment", "bag", "shot"] as const).map((k, i) => (
              <li key={k} className="flex items-baseline gap-6 border-b border-line py-4">
                <span aria-hidden className="text-h2 text-ink-tertiary">
                  {format.number(i + 1)}
                </span>
                <span className="text-body text-ink">{t(`landing.begin.${k}`)}</span>
              </li>
            ))}
          </ol>
          <p className="max-w-[52ch] text-label text-ink-secondary">{t("landing.begin.keep")}</p>
        </div>
      </section>
    </div>
  );
}

function Feature({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-24">
      <div className="flex flex-col gap-3">
        <h3 className="text-h3 text-balance text-ink lg:text-h2">{title}</h3>
        <p className="max-w-[52ch] text-body text-ink-secondary">{body}</p>
      </div>
      <Card tone="outline">{children}</Card>
    </div>
  );
}
