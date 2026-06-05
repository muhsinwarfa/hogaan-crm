import clsx from "clsx";

/** A single dashboard metric. Overdue/missing accents only fire when the count is non-zero. */
export function KpiTile({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "overdue" | "missing";
}) {
  return (
    <div className="rounded-2xl border border-sky bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate">{label}</p>
      <p
        className={clsx(
          "mt-1 font-heading text-2xl font-semibold tabular-nums",
          tone === "overdue" ? "text-red-700" : tone === "missing" ? "text-gold" : "text-navy",
        )}
      >
        {value}
      </p>
    </div>
  );
}
