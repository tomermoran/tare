"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { ChipGroup } from "@/components/ui/ChipGroup/ChipGroup";
import { ShotValues } from "@/components/ui/ShotValues/ShotValues";
import { SuggestionCard } from "@/components/ui/SuggestionCard/SuggestionCard";
import { suggest, type Answers, type SuggestInput } from "@/domain/suggest";
import { suggestionWords } from "@/lib/suggestionWords";

const SHOT = { grind: 15, dose: 18, yield: 38, timeMs: 27_600 };
const UNANSWERED: Answers = { balance: null, strength: null, body: null, sweetness: null };

const TASTES = {
  sour: { answers: { ...UNANSWERED, balance: -2 }, tags: [] },
  bitter: { answers: { ...UNANSWERED, balance: 1 }, tags: [] },
  weak: { answers: { ...UNANSWERED, strength: -2 }, tags: [] },
  uneven: { answers: UNANSWERED, tags: ["sourAndBitter"] },
} satisfies Record<string, Pick<SuggestInput, "answers" | "tags">>;
type Taste = keyof typeof TASTES;
const ORDER: Taste[] = ["sour", "bitter", "weak", "uneven"];

const clocks = { roasting: null, opened: null };

/** An example shot with the app's own suggestion rules behind it, so the page can't promise what Tare doesn't do. */
export function TasteDemo() {
  const t = useTranslations();
  const format = useFormatter();
  const [taste, setTaste] = useState<Taste>("sour");

  const suggestion = suggest({
    ...TASTES[taste],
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
      <h2 id="demo" className="text-body text-ink-secondary">
        {t("landing.demo.title")}
      </h2>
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
