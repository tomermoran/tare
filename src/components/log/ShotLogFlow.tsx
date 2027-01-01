"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useState } from "react";
import { ADD_BAG_PATH } from "@/components/beans/AddBagFlow";
import { ShotLogScreen, toDial, type ContextField, type DialValues } from "@/components/screens/ShotLogScreen/ShotLogScreen";
import { useUnsavedChanges } from "@/components/task/useUnsavedChanges";
import { Notice } from "@/components/ui/Notice/Notice";
import { SelectSheet, type SelectOption } from "@/components/ui/SelectSheet/SelectSheet";
import type { ShotValuesData } from "@/components/ui/ShotValues/ShotValues";
import { brewToStored, type BrewDial, type BrewTabs } from "@/domain/brewControls";
import type { GrindWheel } from "@/domain/grind";
import { milkAfterDrinkChange, milkStart, type MilkKey } from "@/domain/milk";
import { sameParts, type SetupPartIds } from "@/domain/carryOver";
import { prepAfterSetupChange, type Prep, type PrepKey } from "@/domain/prep";
import { clearDraft, loadDraft, saveDraft } from "@/lib/drafts";
import { LOG_RESUME } from "@/lib/logRoutes";
import { secondsToMs } from "@/lib/units";
import { DRINKS_PATH, MILKS_PATH } from "@/lib/profileRoutes";
import { withReturnTo } from "@/lib/returnTo";
import type { GrindTrailView } from "@/lib/grindTrail";
import { GrindReasonLine, GrindTrailSheet } from "@/components/recipes/GrindTrailSheet";
import { BUILDER_PATH, changePartHref, partHref } from "@/lib/setupRoutes";
import type { HardwareKind } from "@/domain/capabilities";
import { reachServer } from "@/lib/actionResult";
import { saveMeasuredShotAction } from "@/server/actions/shots";

/*
 * The shot log, wired (STORY-01-03-01). Setup, drink and coffee arrive
 * chosen; drink and coffee change through SH-SELECT. A missing setup or
 * coffee opens its add task, which comes back here with the new item
 * chosen; the dial's values travel in a draft so nothing set is lost
 * (AC 5). With more than one setup, the setup can change here too
 * (STORY-02-02-07): dose, yield and time stay; grind and temperature and
 * pressure only with the same grinder or machine (DQ-20); untouched prep
 * ticks follow the new setup. Saving on it makes it current.
 */

const DRAFT = "log";

type Draft = {
  setupId: string | null;
  drinkId: string | null;
  portionId: string | null;
  values: DialValues;
  sweetened: boolean;
  /** Changed by the user, so a setup change leaves it alone (STORY-02-01-08 AC 4). */
  sweetenedTouched?: boolean;
  prep: Prep;
  /** Ticks the user changed, which a setup change leaves alone (STORY-01-03-06 AC 4). */
  prepTouched: PrepKey[];
  /** A milk drink's milk; the amount is `values.milk`. */
  milkTypeId: string | null;
  /** Milk values the user changed, which a drink change leaves alone (STORY-01-03-07 AC 5). */
  milkTouched: MilkKey[];
};

/** What the log needs about each setup it can switch to. */
export type LogSetupChoice = SelectOption & {
  grind: GrindWheel;
  brew: BrewTabs;
  brewLast: BrewDial;
  /** Where prep ticks start on this setup. */
  prep: Prep;
  /** Where sweetened starts on this setup, when the log starts from a recipe; absent leaves it as it is. */
  sweetened?: boolean;
  /** Grind on this setup's grinder when it doesn't carry: its last measured value, else the middle. */
  startGrind: number;
  parts: SetupPartIds;
  unknownPart: { id: string; kind: HardwareKind } | null;
};

/** What the log needs about each drink's milk. */
export type DrinkMilk = { hasMilk: boolean; typicalMilkMl: number | null; lastMilkTypeId: string | null };

/**
 * Fix and dial-in modes (STORY-02-03-02, 03): the dial opens here, with a
 * suggested change already made, while `start` and `brewStart` stay what
 * "was" shows. Milk is the recipe's.
 */
export type LogApplied = {
  values: ShotValuesData;
  brew: BrewDial;
  prep: Prep;
  milk: { milkTypeId: string | null; ml: number; wasMl: number } | null;
  /** The recipe's sweetened tick, or a past shot's own (STORY-02-01-08). */
  sweetened: boolean;
};

export function ShotLogFlow({
  setupId,
  setup,
  drinks,
  defaultDrinkId,
  portions,
  defaultPortionId,
  selectedPortionId,
  start,
  grind,
  brew,
  brewLast,
  prep,
  drinkMilk,
  milks,
  unknownPart = null,
  setupChoices = [],
  selectedSetupId = null,
  resume,
  mode = "new",
  brewStart,
  applied,
  locked = false,
  note,
  banner,
  redial = false,
  grindTrail,
  forPerson,
  tasteFrom,
  portionClocks = {},
}: {
  setupId: string | null;
  /** The setup's name; null when there is none yet. */
  setup: string | null;
  drinks: SelectOption[];
  defaultDrinkId: string | null;
  portions: SelectOption[];
  defaultPortionId: string | null;
  /** A portion just added from the log (add a bag came back with it). */
  selectedPortionId: string | null;
  start: ShotValuesData;
  grind?: GrindWheel;
  /** The setup machine's temperature and pressure tabs. */
  brew: BrewTabs;
  /** The last temperature and pressure used, where "add" starts. */
  brewLast: BrewDial;
  /** Where the puck prep ticks start (prepStart). */
  prep: Prep;
  /** Each drink's milk facts, by drink ID. */
  drinkMilk: Record<string, DrinkMilk>;
  /** The household's visible milks, in list order. */
  milks: SelectOption[];
  /** A setup part with "not sure" answers, for the quiet link (STORY-01-06-08 AC 6). */
  unknownPart?: { id: string; kind: HardwareKind } | null;
  /** The household's setups, current first; with two or more the setup can change here. */
  setupChoices?: LogSetupChoice[];
  /** A setup the builder just made or chose (change a part came back with it). */
  selectedSetupId?: string | null;
  resume: boolean;
  mode?: "new" | "fix" | "dialIn";
  /** Prefilled temperature and pressure, before any change ("was"). */
  brewStart?: BrewDial;
  applied?: LogApplied;
  /** Fix mode: setup, drink and coffee stay the one-tap shot's. */
  locked?: boolean;
  note?: string[];
  /** One quiet line under the header, e.g. re-dialling after servicing (STORY-04-03-04 AC 5). */
  banner?: string;
  /** Re-dialling after servicing: tasting and pinning carry it to the offset sheet. */
  redial?: boolean;
  /** Why the grind isn't the recipe's (STORY-04-02-06 AC 3); only on the setup it was worked out for. */
  grindTrail?: GrindTrailView;
  forPerson?: string;
  /** Tasting after a fix or dial-in offers pinning first (STORY-02-03-02 AC 4). */
  tasteFrom?: "fix" | "dialIn";
  /** By portion: how long it's been open, or "from frozen" (STORY-03-03-03 AC 1). */
  portionClocks?: Record<string, string>;
}) {
  const t = useTranslations();
  const router = useRouter();

  const milkFor = (drinkId: string | null) => {
    const drink = drinkId ? drinkMilk[drinkId] : undefined;
    return drink ? milkStart({ drink, lastMilkOfDrink: drink.lastMilkTypeId, milks }) : null;
  };
  const fresh = (): Draft => {
    const drinkHasMilk = defaultDrinkId ? !!drinkMilk[defaultDrinkId]?.hasMilk : false;
    const milk = applied && drinkHasMilk ? (applied.milk ?? milkFor(defaultDrinkId)) : milkFor(defaultDrinkId);
    return {
      setupId,
      drinkId: defaultDrinkId,
      portionId: defaultPortionId,
      values: { ...toDial(applied?.values ?? start, applied?.brew ?? brewStart), ...(milk && { milk: milk.ml }) },
      // A log from a recipe starts as the recipe has it; a blank one starts off (STORY-02-01-08).
      sweetened: applied?.sweetened ?? false,
      sweetenedTouched: false,
      prep: applied?.prep ?? prep,
      prepTouched: [],
      milkTypeId: milk?.milkTypeId ?? null,
      milkTouched: [],
    };
  };
  const [draft, setDraft] = useState<Draft>(fresh);
  // What the log opened with: leaving with nothing changed asks nothing.
  const [initial] = useState<Draft>(fresh);
  const [trailOpen, setTrailOpen] = useState(false);
  const [sheet, setSheet] = useState<"setup" | "drink" | "coffee" | "milk" | null>(null);
  const [missing, setMissing] = useState<"setup" | "coffee" | null>(null);
  const [state, setState] = useState<"idle" | "saving" | "failed" | "portionFinished">("idle");

  // Session storage exists only in the browser: restore after hydration.
  useEffect(() => {
    const saved = resume ? loadDraft<Draft>(DRAFT) : null;
    if (!saved) return;
    const known = (id: string | null, list: SelectOption[]) => (id && list.some((o) => o.id === id) ? id : null);
    const restored: Draft = {
      ...saved,
      setupId: known(saved.setupId ?? null, setupChoices) ?? setupId,
      // Drafts from before puck prep have no ticks.
      prep: saved.prep ?? prep,
      prepTouched: saved.prepTouched ?? [],
      sweetenedTouched: saved.sweetenedTouched ?? false,
      milkTypeId: known(saved.milkTypeId ?? null, milks),
      milkTouched: saved.milkTouched ?? [],
      drinkId: known(saved.drinkId, drinks) ?? defaultDrinkId,
      portionId: selectedPortionId ?? known(saved.portionId, portions) ?? defaultPortionId,
    };
    // Back from change a part: carry the values over to the setup it made (AC 3).
    const next = known(selectedSetupId, setupChoices);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one restore on mount
    setDraft(next ? switchSetup(restored, next) : restored);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on mount
  }, []);

  // Next keeps a left page's state; a task starts fresh each time.
  useLayoutEffect(
    () => () => {
      setDraft(fresh());
      setSheet(null);
      setMissing(null);
      setState("idle");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset on hide only
    [],
  );

  const choice = (id: string | null) => setupChoices.find((c) => c.id === id);
  const active = choice(draft.setupId);
  const current = {
    label: active?.primary ?? setup,
    grind: active?.grind ?? grind,
    brew: active?.brew ?? brew,
    brewLast: active?.brewLast ?? brewLast,
    unknownPart: active ? active.unknownPart : unknownPart,
  };

  /** STORY-02-02-07 AC 4 and AC 5, DQ-20. */
  function switchSetup(d: Draft, id: string): Draft {
    const from = choice(d.setupId);
    const to = choice(id);
    if (!to || id === d.setupId) return d;
    const same = from ? sameParts(from.parts, to.parts) : { grinder: false, machine: false };
    return {
      ...d,
      setupId: id,
      values: {
        ...d.values,
        grind: same.grinder ? d.values.grind : to.startGrind,
        temperature: same.machine ? d.values.temperature : null,
        pressure: same.machine ? d.values.pressure : null,
      },
      prep: prepAfterSetupChange(d.prep, new Set(d.prepTouched), to.prep),
      sweetened: d.sweetenedTouched || to.sweetened === undefined ? d.sweetened : to.sweetened,
    };
  }

  const startMilk = milkFor(draft.drinkId);
  // The recipe's milk in fix and dial-in modes, while the drink is the one it was for.
  const recipeMilk = applied?.milk && draft.drinkId === defaultDrinkId ? applied.milk : null;
  const dirty =
    draft.setupId !== initial.setupId ||
    draft.milkTouched.length > 0 ||
    draft.milkTypeId !== initial.milkTypeId ||
    draft.drinkId !== initial.drinkId ||
    draft.portionId !== initial.portionId ||
    draft.sweetened !== initial.sweetened ||
    draft.prep.wdt !== initial.prep.wdt ||
    draft.prep.puckScreen !== initial.prep.puckScreen ||
    (Object.keys(initial.values) as (keyof DialValues)[]).some((k) => {
      const a = draft.values[k] ?? null;
      const b = initial.values[k] ?? null;
      return a === null || b === null ? a !== b : Math.abs(a - b) > 1e-9;
    });
  const { leave, proceed, confirm } = useUnsavedChanges(dirty, () => {
    clearDraft(DRAFT);
    router.replace("/");
  });

  /** Leaves for an add task, keeping the draft for the way back. */
  const sideTrip = (path: string) => {
    saveDraft(DRAFT, draft);
    setSheet(null);
    proceed(() => router.replace(withReturnTo(path, LOG_RESUME)));
  };

  const onPick = (field: ContextField) => {
    if (field === "setup") return setupChoices.length > 1 ? setSheet("setup") : setup ? undefined : sideTrip(BUILDER_PATH);
    if (field === "coffee" && portions.length === 0) return sideTrip(ADD_BAG_PATH);
    setSheet(field);
  };

  const label = (list: SelectOption[], id: string | null) => list.find((o) => o.id === id)?.primary ?? "";

  const save = async (values: ShotValuesData, sweetened: boolean, dial: BrewDial, ticks: Prep) => {
    if (!draft.setupId) return setMissing("setup");
    if (!draft.portionId || !draft.drinkId) return setMissing("coffee");
    setMissing(null);
    setState("saving");
    const result = await reachServer(saveMeasuredShotAction({
      setupId: draft.setupId,
      drinkTypeId: draft.drinkId,
      portionId: draft.portionId,
      ...values,
      ...brewToStored(current.brew, dial),
      sweetened,
      usedWdt: ticks.wdt,
      usedPuckScreen: ticks.puckScreen,
      // Milk only for a milk drink with a milk chosen (STORY-01-03-07 AC 2, AC 6).
      ...(startMilk && draft.milkTypeId
        ? { milkTypeId: draft.milkTypeId, milkMl: draft.values.milk ?? startMilk.ml }
        : { milkTypeId: null, milkMl: null }),
    }));
    if (!result.ok) {
      // Values stay as they are, so trying again sends the same shot (AC 4).
      setState(result.error === "portionFinished" ? "portionFinished" : "failed");
      return;
    }
    clearDraft(DRAFT);
    // The shot is saved; tasting is optional (SCR-TASTE).
    const query = new URLSearchParams({ ...(tasteFrom && { from: tasteFrom }), ...(redial && { redial: "1" }) }).toString();
    proceed(() => router.replace(`/taste/${result.data.id}${query ? `?${query}` : ""}`));
  };
  const retry = () => {
    const v = draft.values;
    void save({ grind: v.grind, dose: v.dose, yield: v.yield, timeMs: secondsToMs(v.time) }, draft.sweetened, {
      temperature: v.temperature ?? null,
      pressure: v.pressure ?? null,
    }, draft.prep);
  };

  return (
    <>
      <ShotLogScreen
        mode={mode}
        setup={current.label ?? t("log.missingSetup")}
        drink={label(drinks, draft.drinkId)}
        coffee={
          !portions.length
            ? t("log.missingCoffee")
            : draft.portionId && portionClocks[draft.portionId]
              ? t("log.coffeeClock", { coffee: label(portions, draft.portionId), clock: portionClocks[draft.portionId] })
              : label(portions, draft.portionId)
        }
        start={start}
        brewStart={draft.setupId === setupId ? brewStart : undefined}
        grind={current.grind}
        brew={current.brew}
        brewLast={current.brewLast}
        values={draft.values}
        onValuesChange={(values) =>
          setDraft((d) => ({
            ...d,
            values,
            milkTouched: values.milk !== d.values.milk ? [...new Set<MilkKey>([...d.milkTouched, "ml"])] : d.milkTouched,
          }))
        }
        milk={startMilk ? { name: label(milks, draft.milkTypeId) || null, startMl: recipeMilk?.wasMl ?? startMilk.ml } : null}
        note={note}
        banner={banner}
        grindReason={grindTrail && draft.setupId === setupId ? <GrindReasonLine label={grindTrail.line} onClick={() => setTrailOpen(true)} /> : undefined}
        forPerson={forPerson}
        sweetened={draft.sweetened}
        onSweetenedChange={(sweetened) => setDraft((d) => ({ ...d, sweetened, sweetenedTouched: true }))}
        prep={draft.prep}
        onPrepChange={(key, value) =>
          setDraft((d) => ({ ...d, prep: { ...d.prep, [key]: value }, prepTouched: [...new Set([...d.prepTouched, key])] }))
        }
        readOnly={locked ? ["setup", "drink", "coffee"] : setup && setupChoices.length < 2 ? ["setup"] : []}
        capLink={
          current.unknownPart
            ? { label: t("log.capUnknown", { kind: current.unknownPart.kind }), onClick: () => sideTrip(partHref(current.unknownPart!.id)) }
            : undefined
        }
        notice={
          missing ? (
            <Notice urgent>{t(missing === "setup" ? "log.missingSetupNote" : "log.missingCoffeeNote")}</Notice>
          ) : state === "failed" ? (
            <Notice urgent title={t("log.saveFailedTitle")} action={{ label: t("actions.retry"), onClick: retry }}>
              {t("states.saveFailed")}
            </Notice>
          ) : state === "portionFinished" ? (
            <Notice urgent>{t("log.portionFinished")}</Notice>
          ) : undefined
        }
        saving={state === "saving"}
        onPick={onPick}
        onCancel={leave}
        onSave={save}
      />
      <SelectSheet
        open={sheet === "setup"}
        onClose={() => setSheet(null)}
        title={t("log.setup")}
        closeLabel={t("actions.close")}
        options={setupChoices}
        value={draft.setupId}
        onChoose={(id) => {
          setDraft((d) => switchSetup(d, id));
          setSheet(null);
        }}
        footerRow={draft.setupId ? { label: t("setup.changePart"), onClick: () => sideTrip(changePartHref(draft.setupId!)) } : undefined}
      />
      <SelectSheet
        open={sheet === "drink"}
        onClose={() => setSheet(null)}
        title={t("log.drink")}
        closeLabel={t("actions.close")}
        options={drinks}
        value={draft.drinkId}
        onChoose={(drinkId) => {
          setDraft((d) => {
            // Untouched milk values follow the new drink; none for a drink without milk (AC 5).
            const current = milkFor(d.drinkId) ? { milkTypeId: d.milkTypeId, ml: d.values.milk ?? 0 } : null;
            const next = milkAfterDrinkChange(current, new Set(d.milkTouched), milkFor(drinkId));
            const { milk: _old, ...rest } = d.values;
            void _old;
            return {
              ...d,
              drinkId,
              milkTypeId: next?.milkTypeId ?? null,
              values: next ? { ...rest, milk: next.ml } : rest,
            };
          });
          setSheet(null);
        }}
        footerRow={{ label: t("drinkList.manage"), icon: "chevron", onClick: () => sideTrip(DRINKS_PATH) }}
      />
      <SelectSheet
        open={sheet === "coffee"}
        onClose={() => setSheet(null)}
        title={t("log.coffee")}
        closeLabel={t("actions.close")}
        options={portions}
        value={draft.portionId}
        onChoose={(portionId) => {
          setDraft((d) => ({ ...d, portionId }));
          setMissing(null);
          setState("idle");
          setSheet(null);
        }}
        footerRow={{ label: t("log.addBag"), onClick: () => sideTrip(ADD_BAG_PATH) }}
      />
      <SelectSheet
        open={sheet === "milk"}
        onClose={() => setSheet(null)}
        title={t("log.milk")}
        closeLabel={t("actions.close")}
        options={milks}
        value={draft.milkTypeId}
        onChoose={(milkTypeId) => {
          setDraft((d) => ({ ...d, milkTypeId, milkTouched: [...new Set<MilkKey>([...d.milkTouched, "milkTypeId"])] }));
          setSheet(null);
        }}
        footerRow={{ label: t("milkList.manage"), icon: "chevron", onClick: () => sideTrip(MILKS_PATH) }}
      />
      {grindTrail && <GrindTrailSheet open={trailOpen} onClose={() => setTrailOpen(false)} view={grindTrail} />}
      {confirm}
    </>
  );
}
