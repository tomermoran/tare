import { Button } from "@/components/ui/Button/Button";
import { Notice } from "@/components/ui/Notice/Notice";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { LabelPhotos, type LabelPhoto } from "./LabelPhotos";

/*
 * SCR-BAG-SCAN, reading: the photo while its label is read, and what to do
 * when that doesn't work. Every state but the first few seconds offers
 * entering the details by hand, so a scan is never a dead end.
 */

export type BagScanReadingState = "reading" | "slow" | "failed" | "noLabel" | "offline";

export type BagScanReadingLabels = {
  title: string;
  cancel: string;
  reading: string;
  slow: string;
  failedTitle: string;
  failed: string;
  noLabelTitle: string;
  noLabel: string;
  offlineTitle: string;
  offline: string;
  retry: string;
  anotherPhoto: string;
  typeInstead: string;
};

export function BagScanReading({
  labels,
  photos,
  state = "reading",
  onRetry,
  onAnotherPhoto,
  onType,
  onCancel,
}: {
  labels: BagScanReadingLabels;
  photos: LabelPhoto[];
  state?: BagScanReadingState;
  onRetry: () => void;
  onAnotherPhoto: () => void;
  onType: () => void;
  onCancel: () => void;
}) {
  const busy = state === "reading" || state === "slow";
  // The same photo without a label would only fail again.
  const canRetry = state === "failed" || state === "offline";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        variant="task"
        title={labels.title}
        start={
          <Button variant="ghost" size="sm" onClick={onCancel}>
            {labels.cancel}
          </Button>
        }
      />
      <LabelPhotos photos={photos} busy={busy} />
      {busy && (
        <div role="status" className="flex flex-col gap-2 text-center">
          <p className="text-h3">{labels.reading}</p>
          {state === "slow" && <p className="text-body text-ink-secondary">{labels.slow}</p>}
        </div>
      )}
      {state === "failed" && (
        <Notice urgent title={labels.failedTitle}>
          {labels.failed}
        </Notice>
      )}
      {state === "noLabel" && (
        <Notice urgent title={labels.noLabelTitle}>
          {labels.noLabel}
        </Notice>
      )}
      {state === "offline" && (
        <Notice urgent title={labels.offlineTitle}>
          {labels.offline}
        </Notice>
      )}
      {state !== "reading" && (
        <div className="flex flex-col gap-3">
          {canRetry && (
            <Button variant="primary" fullWidth onClick={onRetry}>
              {labels.retry}
            </Button>
          )}
          {!busy && state !== "offline" && (
            <Button variant={canRetry ? "secondary" : "primary"} fullWidth onClick={onAnotherPhoto}>
              {labels.anotherPhoto}
            </Button>
          )}
          <Button variant={busy ? "secondary" : "ghost"} fullWidth onClick={onType}>
            {labels.typeInstead}
          </Button>
        </div>
      )}
    </div>
  );
}
