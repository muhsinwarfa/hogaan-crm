/**
 * Enum option arrays — the single JS-side source of truth for every dropdown.
 * These MUST stay byte-identical to the Postgres enums in supabase/schema.sql
 * (the database is the ultimate enforcer; these feed the UI selects).
 */

export const ORG_TYPES = [
  "Foundation",
  "NGO / Nonprofit",
  "Government",
  "Employer (pilot)",
  "Impact investor",
  "Other",
] as const;

export const SOURCES = [
  "Founder network",
  "Referral",
  "Inbound",
  "Outbound",
  "Event / conference",
  "Partner intro",
  "Other",
] as const;

export const GEOGRAPHIES = [
  "USA",
  "Kenya",
  "Somalia/Somaliland",
  "East Africa (other)",
  "Europe",
  "Global",
] as const;

export const STAGES = [
  "1. Identified",
  "2. Contacted",
  "3. Meeting held",
  "4. Price presented",
  "5. Verbal commit",
  "6. Agreement signed",
  "7. Active cohort",
  "8. Renewal",
  "9. Closed — lost",
] as const;

export const OWNERS = ["Hamse", "Muhsinka", "Ifrah"] as const;

export const WARMTHS = ["Orbit-warm", "Introduced", "Cold"] as const;

export const CHANNELS = ["Meeting", "Call", "Email", "WhatsApp", "Event", "Other"] as const;

export const PRICE_REACTIONS = [
  "Not yet presented",
  "Accepted as-is",
  "Negotiated down",
  "Pushed back - too high",
  "Asked for bespoke",
  "Declined",
] as const;

export const TASK_STATUSES = ["Open", "Done", "Blocked"] as const;

/** The single closed-lost stage — excluded from KPIs and health (accepted deviation). */
export const CLOSED_LOST_STAGE = "9. Closed — lost";

/** Stages counted as "open" pipeline (1–5). */
export const OPEN_STAGES = STAGES.slice(0, 5);

export type OrgType = (typeof ORG_TYPES)[number];
export type Source = (typeof SOURCES)[number];
export type Geography = (typeof GEOGRAPHIES)[number];
export type Stage = (typeof STAGES)[number];
export type Owner = (typeof OWNERS)[number];
export type Warmth = (typeof WARMTHS)[number];
export type Channel = (typeof CHANNELS)[number];
export type PriceReaction = (typeof PRICE_REACTIONS)[number];
export type TaskStatus = (typeof TASK_STATUSES)[number];
