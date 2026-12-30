import type { ComponentProps } from "react";
import { CoffeeDetails, type CoffeeDetailsLabels } from "@/components/catalog/CoffeeDetails";
import { Input } from "@/components/ui/Input/Input";
import { Notice } from "@/components/ui/Notice/Notice";
import { BagAddScreen } from "../BagAddScreen/BagAddScreen";
import { LabelPhotos, type LabelPhoto } from "./LabelPhotos";

/*
 * SCR-BAG-SCAN, check the details: what the scan read, all of it editable,
 * above the same bag fields as adding one by hand. What wasn't found stays
 * empty and is named once, with the offer to photograph the other side. A
 * coffee Tare already knows is offered before a second one is made.
 */

export type ScannedCoffee = { roaster: string; name: string; roast: string | null; notes: string };

export type BagScanReviewLabels = {
  intro: string;
  roaster: string;
  name: string;
  addSecond: string;
  useKnown: string;
  details: CoffeeDetailsLabels;
};

type BagProps = Omit<ComponentProps<typeof BagAddScreen>, "coffee" | "onChooseCoffee" | "coffeeFields" | "coffeeMissing">;

export function BagScanReview({
  scanLabels,
  photos,
  scanned,
  onScannedChange,
  missing,
  onSecondPhoto,
  known,
  onUseKnown,
  errors = {},
  ...bag
}: BagProps & {
  scanLabels: BagScanReviewLabels;
  photos: LabelPhoto[];
  scanned: ScannedCoffee;
  onScannedChange: (patch: Partial<ScannedCoffee>) => void;
  /** The sentence naming what wasn't found; left out when everything was. */
  missing?: string;
  /** Offered while there's one photo and something is missing. */
  onSecondPhoto?: () => void;
  /** The sentence about the coffee Tare already has with this roaster and name. */
  known?: string;
  onUseKnown?: () => void;
  errors?: { roaster?: string; name?: string };
}) {
  return (
    <BagAddScreen
      {...bag}
      coffee={null}
      onChooseCoffee={() => {}}
      coffeeFields={
        <>
          <div className="flex items-center gap-4">
            <LabelPhotos photos={photos} size="sm" />
            <p className="min-w-0 flex-1 text-label text-ink-secondary">{scanLabels.intro}</p>
          </div>
          {known && (
            <Notice action={onUseKnown && { label: scanLabels.useKnown, onClick: onUseKnown }}>{known}</Notice>
          )}
          {missing && (
            <Notice action={onSecondPhoto && { label: scanLabels.addSecond, onClick: onSecondPhoto }}>{missing}</Notice>
          )}
          {/* Labels can be in any language, so each value sets its own direction. */}
          <Input
            dir="auto"
            label={scanLabels.roaster}
            value={scanned.roaster}
            error={errors.roaster}
            maxLength={80}
            autoComplete="off"
            onChange={(e) => onScannedChange({ roaster: e.target.value })}
          />
          <Input
            dir="auto"
            label={scanLabels.name}
            value={scanned.name}
            error={errors.name}
            maxLength={80}
            autoComplete="off"
            onChange={(e) => onScannedChange({ name: e.target.value })}
          />
          <CoffeeDetails
            labels={scanLabels.details}
            roast={scanned.roast}
            onRoastChange={(roast) => onScannedChange({ roast })}
            notes={scanned.notes}
            onNotesChange={(notes) => onScannedChange({ notes })}
          />
        </>
      }
    />
  );
}
