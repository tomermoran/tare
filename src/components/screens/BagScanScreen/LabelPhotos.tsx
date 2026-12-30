import { cx } from "@/lib/cx";

export type LabelPhoto = { src: string; alt: string };

/**
 * The photos a scan reads, one or both sides of the bag. Large while the
 * label is being read, small beside the details it filled in.
 */
export function LabelPhotos({ photos, size = "lg", busy = false }: { photos: LabelPhoto[]; size?: "lg" | "sm"; busy?: boolean }) {
  return (
    <div className={cx("flex gap-3", size === "lg" && "justify-center")}>
      {photos.map((p) => (
        // eslint-disable-next-line @next/next/no-img-element -- a photo still on the device, not an app image
        <img
          key={p.alt}
          src={p.src}
          alt={p.alt}
          className={cx(
            "rounded-md border border-line object-cover",
            size === "lg" ? "h-64 min-w-0" : "h-20 w-16",
            busy && "animate-breathe motion-reduce:animate-none",
          )}
        />
      ))}
    </div>
  );
}
