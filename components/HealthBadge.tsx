import type { Health } from "@/lib/format";

/** OK / Missing (gold-amber) / Overdue (red). Closed-lost passes null → no badge. */
export function HealthBadge({ health }: { health: Health | null }) {
  if (!health) return null;

  if (health === "OK") {
    return (
      <span className="inline-flex items-center rounded-full bg-ice px-2.5 py-0.5 text-xs font-medium text-slate">
        OK
      </span>
    );
  }
  if (health === "⚠ MISSING") {
    return (
      <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-xs font-semibold text-gold">
        ⚠ Missing
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
      ⚠ Overdue
    </span>
  );
}
