import Link from "next/link";

/** Toggles visibility of `9. Closed — lost` rows on the pipeline via the ?closed= query. */
export function ShowClosedToggle({ showClosed }: { showClosed: boolean }) {
  return (
    <Link
      href={showClosed ? "/pipeline" : "/pipeline?closed=1"}
      className="focus-ring inline-flex min-h-tap items-center rounded-xl border border-sky bg-white px-3.5 text-sm font-medium text-slate hover:text-navy"
    >
      {showClosed ? "Hide closed-lost" : "Show closed-lost"}
    </Link>
  );
}
