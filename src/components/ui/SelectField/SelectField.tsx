import { cx } from "@/lib/cx";

type SelectFieldProps = {
  /** The current choice, as shown. */
  value: string;
  /** Without it the field is read-only: shown, not a button. */
  onClick?: () => void;
  /**
   * field: a labelled row on surface-sunken, like Input (shot log context).
   * quiet: the value alone with a chevron (the home screen's drink and coffee).
   */
  look?: "field" | "quiet";
  /** Visible label for the field look. */
  label?: string;
  /**
   * For the quiet look, which has no visible label: read before the value by
   * screen readers ("Change drink"), so the spoken name contains the visible text.
   */
  hiddenLabel?: string;
  /** Type classes for the quiet look's value, e.g. "text-h1". */
  valueClassName?: string;
  /** The id of an error shown with the field look. */
  describedBy?: string;
  className?: string;
};

function Chevron() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="size-3 shrink-0 fill-none stroke-current"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 4.5 6 7.5 9 4.5" />
    </svg>
  );
}

/** Shows the current choice and opens a picker (NC-06). */
export function SelectField({
  value,
  onClick,
  look = "field",
  label,
  hiddenLabel,
  valueClassName,
  describedBy,
  className,
}: SelectFieldProps) {
  if (look === "quiet") {
    return (
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onClick}
        className={cx("inline-flex items-center gap-2 text-start", className)}
      >
        <span className={valueClassName}>
          {hiddenLabel && <span className="sr-only">{hiddenLabel}: </span>}
          {value}
        </span>
        <Chevron />
      </button>
    );
  }
  if (!onClick) {
    return (
      <div className={cx("flex w-full items-center justify-between gap-3 bg-surface-sunken px-4 py-2.5", className)}>
        <span className="shrink-0 text-overline uppercase text-ink-secondary">{label}</span>
        <span className="min-w-0 text-end text-body text-ink">{value}</span>
      </div>
    );
  }
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      aria-describedby={describedBy}
      className={cx(
        "flex w-full items-center justify-between gap-3 bg-surface-sunken px-4 py-2.5 text-start transition-colors hover:bg-line",
        className,
      )}
    >
      <span className="shrink-0 text-overline uppercase text-ink-secondary">{label}</span>
      <span className="flex min-w-0 items-center gap-2 text-end text-body text-ink">
        {value}
        <Chevron />
      </span>
    </button>
  );
}
