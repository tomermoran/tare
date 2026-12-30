import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Notice } from "@/components/ui/Notice/Notice";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";

/*
 * SCR-BAG-SCAN, start: adding a bag opens here, with scanning first and
 * entering it by hand always one tap away. Without a camera only choosing a
 * photo is offered; past the daily limit only entering it by hand is.
 */

export type BagScanStartLabels = {
  title: string;
  cancel: string;
  heading: string;
  intro: string;
  takePhoto: string;
  choosePhoto: string;
  privacy: string;
  orType: string;
  type: string;
  noCameraTitle: string;
  noCamera: string;
  limitTitle: string;
  limit: string;
};

export function BagScanStart({
  labels,
  state = "ready",
  onTakePhoto,
  onChoosePhoto,
  onType,
  onCancel,
}: {
  labels: BagScanStartLabels;
  state?: "ready" | "noCamera" | "limit";
  onTakePhoto: () => void;
  onChoosePhoto: () => void;
  onType: () => void;
  onCancel: () => void;
}) {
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
      {state === "limit" ? (
        <>
          <Notice title={labels.limitTitle}>{labels.limit}</Notice>
          <Button variant="primary" fullWidth onClick={onType}>
            {labels.type}
          </Button>
        </>
      ) : (
        <>
          {state === "noCamera" && <Notice title={labels.noCameraTitle}>{labels.noCamera}</Notice>}
          <Card className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-h2">{labels.heading}</h2>
              <p className="text-body text-ink-secondary">{labels.intro}</p>
            </div>
            <div className="flex flex-col gap-3">
              {state === "ready" && (
                <Button variant="primary" fullWidth onClick={onTakePhoto}>
                  {labels.takePhoto}
                </Button>
              )}
              <Button variant={state === "ready" ? "secondary" : "primary"} fullWidth onClick={onChoosePhoto}>
                {labels.choosePhoto}
              </Button>
              <p className="text-label text-ink-secondary">{labels.privacy}</p>
            </div>
          </Card>
          <div className="flex flex-col items-center gap-1">
            <p className="text-label text-ink-secondary">{labels.orType}</p>
            <Button variant="ghost" onClick={onType}>
              {labels.type}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
