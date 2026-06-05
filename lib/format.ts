import { CLOSED_LOST_STAGE } from "./enums";

/** Today's date as YYYY-MM-DD (server timezone). Used for date defaults and overdue checks. */
export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Format a USD amount; null/undefined → "$0" so KPI tiles read cleanly with zero data. */
export function usd(value: number | string | null | undefined): string {
  const n = value == null ? 0 : typeof value === "string" ? Number(value) : value;
  return USD.format(Number.isFinite(n) ? n : 0);
}

/** Generic table-cell value; empty → an em dash so blanks look intentional. */
export function cell(value: string | number | null | undefined): string {
  if (value == null || value === "") return "—";
  return String(value);
}

const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

/** Format a YYYY-MM-DD date string as e.g. "Jun 5, 2026"; null → em dash. */
export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  // Parse as a plain date (avoid timezone shifting a date-only value).
  const [y, m, d] = value.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return "—";
  return DATE_FMT.format(new Date(Date.UTC(y, m - 1, d)));
}

/** True when a YYYY-MM-DD date is strictly before today. */
export function isOverdue(value: string | null | undefined): boolean {
  if (!value) return false;
  return value.slice(0, 10) < todayISO();
}

export type Health = "OK" | "⚠ MISSING" | "⚠ OVERDUE";

/**
 * Per-opportunity health. Mirrors the `opportunity_health` SQL view EXACTLY:
 * closed-lost → null (no badge); MISSING (any of owner/next_action/next_action_due
 * null) takes precedence over OVERDUE (next_action_due < today).
 */
export function opportunityHealth(o: {
  stage: string;
  owner: string | null;
  next_action: string | null;
  next_action_due: string | null;
}): Health | null {
  if (o.stage === CLOSED_LOST_STAGE) return null;
  if (!o.owner || !o.next_action || !o.next_action_due) return "⚠ MISSING";
  if (isOverdue(o.next_action_due)) return "⚠ OVERDUE";
  return "OK";
}
