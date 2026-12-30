"use client";

import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { ROAST_LEVELS, type RoastLevel } from "@/domain/roast";
import { parseDecimal, decimalSeparator, unitSymbol } from "@/lib/units";
import { BagAddScreen, OTHER_WEIGHT, type BagAddLabels, type BagFields } from "../BagAddScreen/BagAddScreen";
import { BagScanReading, type BagScanReadingState } from "./BagScanReading";
import { BagScanReview, type ScannedCoffee } from "./BagScanReview";
import { BagScanStart } from "./BagScanStart";
import type { LabelPhoto } from "./LabelPhotos";

/*
 * Storybook only: the scan screens with fictional coffees and the app's own
 * copy, plus the whole flow to click through. Nothing here reads a photo.
 */

const TODAY = "2026-01-15";

/** A drawn label standing in for a photo: no real bag, brand or person. */
/* eslint-disable tare/no-hex-colors -- a stand-in photo: an image file can't read the tokens */
const drawnBag = (lines: string[]) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320"><rect width="240" height="320" fill="#a9a39a"/><path d="M40 34h160l12 262H28z" fill="#36322e"/><path d="M40 34h160v16H40z" fill="#24211e"/><rect x="58" y="96" width="124" height="150" fill="#f4f2ef"/><g fill="#24211e" font-family="sans-serif" text-anchor="middle">${lines
      .map((l, i) => `<text x="120" y="${128 + i * 26}" font-size="${i === 1 ? 15 : 11}">${l}</text>`)
      .join("")}</g></svg>`,
  )}`;
/* eslint-enable tare/no-hex-colors */

const FRONT = drawnBag(["EXAMPLE ROASTERS", "Morning Blend", "Medium"]);
const FULL = drawnBag(["EXAMPLE ROASTERS", "Morning Blend", "Medium", "Hazelnut, Cocoa", "250 g"]);
const BACK = drawnBag(["Tasting notes", "Hazelnut, Cocoa", "Net weight", "250 g"]);
const BLANK = drawnBag([]);
const HEBREW = drawnBag(["קלייה לדוגמה", "תערובת בוקר", "250 גרם"]);

type FieldName = "roaster" | "name" | "roastLevel" | "notes" | "weight";

const noDates = { otherWeight: "", roastDate: "", packedAt: "", bestBefore: "", lotCode: "", purchasedAt: TODAY };
const nothing = { coffee: { roaster: "", name: "", roast: null, notes: "" } as ScannedCoffee, bag: { ...noDates, size: "" } as BagFields };
export const readAll = {
  coffee: { roaster: "Example Roasters", name: "Morning Blend", roast: "Medium", notes: "Hazelnut, Cocoa" } as ScannedCoffee,
  bag: { ...noDates, size: "250" } as BagFields,
};
export const readFront = { coffee: { ...readAll.coffee, notes: "" }, bag: nothing.bag };
export const readHebrew = {
  coffee: { roaster: "קלייה לדוגמה", name: "תערובת בוקר", roast: null, notes: "" } as ScannedCoffee,
  bag: readAll.bag,
};

function usePhotos() {
  const t = useTranslations("scan");
  const photo = (src: string, alt: string): LabelPhoto => ({ src, alt });
  return {
    full: [photo(FULL, t("photoAlt"))],
    front: [photo(FRONT, t("photoAlt"))],
    both: [photo(FRONT, t("photoAlt")), photo(BACK, t("secondPhotoAlt"))],
    blank: [photo(BLANK, t("photoAlt"))],
    hebrew: [photo(HEBREW, t("photoAlt"))],
  };
}
export type PhotoSet = keyof ReturnType<typeof usePhotos>;

const noop = () => {};

export function StartExample({
  state,
  onScan = noop,
  onType = noop,
  onCancel = noop,
}: {
  state?: "ready" | "noCamera" | "limit";
  onScan?: () => void;
  onType?: () => void;
  onCancel?: () => void;
}) {
  const t = useTranslations("scan");
  const actions = useTranslations("actions");
  return (
    <BagScanStart
      state={state}
      labels={{
        title: t("title"),
        cancel: actions("cancel"),
        heading: t("heading"),
        intro: t("intro"),
        takePhoto: t("takePhoto"),
        choosePhoto: t("choosePhoto"),
        privacy: t("privacy"),
        orType: t("orType"),
        type: t("type"),
        noCameraTitle: t("noCameraTitle"),
        noCamera: t("noCamera"),
        limitTitle: t("limitTitle"),
        limit: t("limit"),
      }}
      onTakePhoto={onScan}
      onChoosePhoto={onScan}
      onType={onType}
      onCancel={onCancel}
    />
  );
}

export function ReadingExample({
  state,
  photos = "full",
  onRetry = noop,
  onAnotherPhoto = noop,
  onType = noop,
  onCancel = noop,
}: {
  state?: BagScanReadingState;
  photos?: PhotoSet;
  onRetry?: () => void;
  onAnotherPhoto?: () => void;
  onType?: () => void;
  onCancel?: () => void;
}) {
  const t = useTranslations("scan");
  const actions = useTranslations("actions");
  const sets = usePhotos();
  return (
    <BagScanReading
      state={state}
      photos={sets[photos]}
      labels={{
        title: t("title"),
        cancel: actions("cancel"),
        reading: t("reading"),
        slow: t("slow"),
        failedTitle: t("failedTitle"),
        failed: t("failed"),
        noLabelTitle: t("noLabelTitle"),
        noLabel: t("noLabel"),
        offlineTitle: t("offlineTitle"),
        offline: t("offline"),
        retry: actions("retry"),
        anotherPhoto: t("anotherPhoto"),
        typeInstead: t("typeInstead"),
      }}
      onRetry={onRetry}
      onAnotherPhoto={onAnotherPhoto}
      onType={onType}
      onCancel={onCancel}
    />
  );
}

function useBagLabels(title: string): BagAddLabels {
  const t = useTranslations();
  const format = useFormatter();
  const locale = useLocale();
  return {
    title,
    cancel: t("actions.cancel"),
    coffee: t("bag.coffee"),
    chooseCoffee: t("bag.chooseCoffee"),
    change: t("bag.change"),
    coffeeMissing: t("bag.coffeeMissing"),
    weight: t("bag.weight"),
    sizes: [250, 340, 500, 1000].map((g) => ({
      value: String(g),
      label: format.number(g, { style: "unit", unit: "gram", unitDisplay: "narrow" }),
    })),
    otherWeight: t("bag.otherWeight"),
    otherWeightLabel: t("bag.otherWeightLabel"),
    gramUnit: unitSymbol(locale, "gram"),
    weightRequired: t("bag.weightRequired"),
    roastDate: t("bag.roastDate"),
    roastDateHint: t("bag.roastDateHint"),
    otherDates: t("bag.otherDates"),
    packedDate: t("bag.packedDate"),
    bestBefore: t("bag.bestBefore"),
    datesHint: t("bag.datesHint"),
    more: t("bag.more"),
    lot: t("bag.lot"),
    purchased: t("bag.purchased"),
    save: t("bag.save"),
    saveFailedTitle: t("bag.saveFailedTitle"),
    saveFailed: t("states.saveFailed"),
  };
}

type SaveState = "idle" | "saving" | "failed";

export function ReviewExample({
  start = readAll,
  photos = "full",
  missing = [],
  known = false,
  showErrors = false,
  state = "idle",
  onSecondPhoto = noop,
  onUseKnown = noop,
  onSaved = noop,
  onCancel = noop,
}: {
  start?: { coffee: ScannedCoffee; bag: BagFields };
  photos?: PhotoSet;
  /** What the scan didn't find, as it was before any editing. */
  missing?: FieldName[];
  known?: boolean;
  showErrors?: boolean;
  state?: SaveState;
  onSecondPhoto?: () => void;
  onUseKnown?: (bag: BagFields) => void;
  onSaved?: () => void;
  onCancel?: () => void;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const locale = useLocale();
  const labels = useBagLabels(t("scan.checkTitle"));
  const sets = usePhotos();
  const [coffee, setCoffee] = useState(start.coffee);
  const [bag, setBag] = useState(start.bag);
  const [checked, setChecked] = useState(showErrors);
  const [open, setOpen] = useState({ dates: false, more: false });

  const lacking = {
    roaster: !coffee.roaster.trim(),
    name: !coffee.name.trim(),
    weight: bag.size === OTHER_WEIGHT ? !parseDecimal(bag.otherWeight, decimalSeparator(locale)) : !bag.size,
  };
  const two = photos === "both";
  const fields = format.list(missing.map((f) => t(`scan.field.${f}`)));

  return (
    <BagScanReview
      labels={labels}
      scanLabels={{
        intro: t("scan.checkIntro"),
        roaster: t("catalog.roaster"),
        name: t("catalog.bean"),
        addSecond: t("scan.addSecond"),
        useKnown: t("scan.useKnown"),
        details: {
          roastLevel: t("catalog.roastLevel"),
          levels: Object.fromEntries(ROAST_LEVELS.map((l) => [l, t(`catalog.roast.${l}`)])) as Record<RoastLevel, string>,
          notSure: t("catalog.cap.notSure"),
          notes: t("catalog.tastingNotes"),
          notesHint: t("catalog.tastingNotesHint"),
        },
      }}
      photos={sets[photos]}
      scanned={coffee}
      onScannedChange={(patch) => setCoffee((c) => ({ ...c, ...patch }))}
      missing={missing.length ? t(two ? "scan.missingAfterTwo" : "scan.missing", { fields }) : undefined}
      onSecondPhoto={two ? undefined : onSecondPhoto}
      known={known ? t("scan.known", { name: start.coffee.name, roaster: start.coffee.roaster }) : undefined}
      onUseKnown={() => onUseKnown(bag)}
      errors={{
        roaster: checked && lacking.roaster ? t("catalog.roasterNameMissing") : undefined,
        name: checked && lacking.name ? t("catalog.beanMissing") : undefined,
      }}
      weightMissing={checked && lacking.weight}
      fields={bag}
      onChange={(patch) => setBag((b) => ({ ...b, ...patch }))}
      otherDatesOpen={open.dates}
      onOpenOtherDates={() => setOpen((o) => ({ ...o, dates: true }))}
      moreOpen={open.more}
      onOpenMore={() => setOpen((o) => ({ ...o, more: true }))}
      today={TODAY}
      state={state}
      onSave={() => {
        setChecked(true);
        if (!Object.values(lacking).some(Boolean)) onSaved();
      }}
      onCancel={onCancel}
    />
  );
}

/** The existing bag form: with the coffee Tare already had, or empty when entering it by hand. */
export function BagFormExample({
  known = true,
  bag = readAll.bag,
  onSaved = noop,
  onCancel = noop,
}: {
  known?: boolean;
  bag?: BagFields;
  onSaved?: () => void;
  onCancel?: () => void;
}) {
  const t = useTranslations();
  const labels = useBagLabels(t("bag.addTitle"));
  const [fields, setFields] = useState(known ? bag : nothing.bag);
  const [open, setOpen] = useState({ dates: false, more: false });
  const [checked, setChecked] = useState(false);
  return (
    <BagAddScreen
      labels={labels}
      coffee={known ? { name: readAll.coffee.name, roaster: readAll.coffee.roaster } : null}
      onChooseCoffee={noop}
      coffeeMissing={checked}
      weightMissing={checked && !fields.size}
      fields={fields}
      onChange={(patch) => setFields((f) => ({ ...f, ...patch }))}
      otherDatesOpen={open.dates}
      onOpenOtherDates={() => setOpen((o) => ({ ...o, dates: true }))}
      moreOpen={open.more}
      onOpenMore={() => setOpen((o) => ({ ...o, more: true }))}
      today={TODAY}
      onSave={() => {
        setChecked(true);
        if (known && fields.size) onSaved();
      }}
      onCancel={onCancel}
    />
  );
}

export const SCAN_OUTCOMES = ["all", "some", "known", "slow", "noLabel", "failed", "offline"] as const;
export type ScanOutcome = (typeof SCAN_OUTCOMES)[number];
type Step = "start" | "reading" | "readingSecond" | "review" | "reviewSecond" | "known" | "type";

/** The whole flow, clickable. `outcome` is what the next scan does; trying again after a problem works. */
export function ScanWalkthrough({
  outcome = "some",
  readMs = 1600,
  onSaved = noop,
}: {
  outcome?: ScanOutcome;
  /** How long a pretend scan takes. */
  readMs?: number;
  onSaved?: () => void;
}) {
  const [step, setStep] = useState<Step>("start");
  const [result, setResult] = useState<ScanOutcome>("all");
  const [trouble, setTrouble] = useState<BagScanReadingState>("reading");
  const [saving, setSaving] = useState(false);
  const [bag, setBag] = useState<BagFields>(readAll.bag);

  const reading = (step === "reading" || step === "readingSecond") && (trouble === "reading" || trouble === "slow");
  useEffect(() => {
    if (!reading) return;
    const timer = setTimeout(() => {
      if (step === "readingSecond") return setStep("reviewSecond");
      if (result === "noLabel" || result === "failed" || result === "offline") return setTrouble(result);
      if (result === "slow" && trouble === "reading") return setTrouble("slow");
      setStep("review");
    }, trouble === "slow" ? readMs * 3 : readMs);
    return () => clearTimeout(timer);
  }, [reading, readMs, result, step, trouble]);

  useEffect(() => {
    if (!saving) return;
    const timer = setTimeout(() => {
      setSaving(false);
      setStep("start");
      onSaved();
    }, readMs / 2);
    return () => clearTimeout(timer);
  }, [saving, readMs, onSaved]);

  const scan = (next: ScanOutcome) => {
    setResult(next);
    setTrouble("reading");
    setStep("reading");
  };
  const restart = () => setStep("start");
  const save = () => setSaving(true);
  const state = saving ? "saving" : "idle";

  if (step === "start") return <StartExample onScan={() => scan(outcome)} onType={() => setStep("type")} />;
  if (step === "reading" || step === "readingSecond") {
    return (
      <ReadingExample
        state={trouble}
        photos={step === "readingSecond" ? "both" : result === "some" ? "front" : result === "noLabel" ? "blank" : "full"}
        onRetry={() => scan("all")}
        onAnotherPhoto={() => scan("all")}
        onType={() => setStep("type")}
        onCancel={restart}
      />
    );
  }
  if (step === "review") {
    const some = result === "some";
    return (
      <ReviewExample
        key="first"
        start={some ? readFront : readAll}
        photos={some ? "front" : "full"}
        missing={some ? ["notes", "weight"] : []}
        known={result === "known"}
        state={state}
        onSecondPhoto={() => {
          setTrouble("reading");
          setStep("readingSecond");
        }}
        onUseKnown={(b) => {
          setBag(b);
          setStep("known");
        }}
        onSaved={save}
        onCancel={restart}
      />
    );
  }
  if (step === "reviewSecond") return <ReviewExample key="second" photos="both" state={state} onSaved={save} onCancel={restart} />;
  return <BagFormExample key={step} known={step === "known"} bag={bag} onSaved={save} onCancel={restart} />;
}
