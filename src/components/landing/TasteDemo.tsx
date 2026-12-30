"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { ChipGroup } from "@/components/ui/ChipGroup/ChipGroup";
import { ShotValues } from "@/components/ui/ShotValues/ShotValues";
import { SuggestionCard } from "@/components/ui/SuggestionCard/SuggestionCard";
import { suggest, type Answers } from "@/domain/suggest";
import { suggestionWords } from "@/lib/suggestionWords";
import { msToSeconds } from "@/lib/units";

const SHOT = { grind: 15, dose: 18, yield: 38, timeMs: 27_600 };
const UNANSWERED: Answers = { balance: null, strength: null, body: null, sweetness: null };

const TASTES = {
  sour: { ...UNANSWERED, balance: -2 },
  bitter: { ...UNANSWERED, balance: 1 },
  weak: { ...UNANSWERED, strength: -2 },
} satisfies Record<string, Answers>;
type Taste = keyof typeof TASTES;
const ORDER: Taste[] = ["sour", "bitter", "weak"];

const clocks = { roasting: null, opened: null };

/** An example shot with the app's own suggestion rules behind it, so the page can't promise what Tare doesn't do. */
export function TasteDemo() {
  const t = useTranslations();
  const format = useFormatter();
  const [taste, setTaste] = useState<Taste>("sour");

  const suggestion = suggest({
    answers: TASTES[taste],
    tags: [],
    shot: { ...SHOT, brewTempC: null, prep: { wdt: true, puckScreen: false }, milkMl: null, milkDrink: false },
    recipe: null,
    setup: { grind: { type: "stepped", min: 0, max: 40, step: 1, coarser: "higher" }, temperature: false, doseRange: { min: 17, max: 19 } },
    previous: null,
    clocks,
  });
  const words = suggestionWords(suggestion, { milkDrink: false, clocks }, t, format);

  return (
    // On a phone it sits on the page, so the values get the full width as they do in the app.
    <section aria-labelledby="demo" className="flex flex-col gap-6 border-t border-line pt-6 sm:rounded-lg sm:border-t-0 sm:bg-surface sm:p-8">
      <div className="flex flex-col gap-1">
        <h2 id="demo" className="text-body text-ink">
          {t("landing.demo.title")}
        </h2>
        <p className="text-label text-ink-secondary">
          {t("landing.demo.explain", {
            grind: format.number(SHOT.grind),
            dose: format.number(SHOT.dose, { style: "unit", unit: "gram", unitDisplay: "short" }),
            yield: format.number(SHOT.yield, { style: "unit", unit: "gram", unitDisplay: "short" }),
            time: format.number(msToSeconds(SHOT.timeMs), { style: "unit", unit: "second", unitDisplay: "long", maximumFractionDigits: 1 }),
          })}
        </p>
      </div>
      <ShotValues values={SHOT} />
      <div className="flex flex-col gap-3 border-t border-line pt-6">
        <p className="text-body text-ink">{t("landing.demo.question")}</p>
        <ChipGroup
          label={t("landing.demo.question")}
          options={ORDER.map((value) => ({ value, label: t(`landing.demo.${value}`) }))}
          value={taste}
          onChange={(value) => setTaste(value as Taste)}
        />
      </div>
      {/* Tall enough for the longest suggestion, so the page doesn't jump. */}
      <div className="min-h-38">
        {words && (
          <SuggestionCard
            labels={{ title: t("suggest.title"), dismiss: t("suggest.dismiss"), to: t("suggest.to") }}
            change={words.change}
            values={words.values}
            reason={words.reason}
          />
        )}
      </div>
    </section>
  );
}
