/** Row and view shapes returned by the Supabase client (snake_case, matching schema.sql). */

import type {
  Channel,
  Geography,
  OrgType,
  Owner,
  PriceReaction,
  Source,
  Stage,
  TaskStatus,
  Warmth,
} from "./enums";

export interface Organization {
  id: string;
  name: string;
  org_type: OrgType | null;
  geography: Geography | null;
  source: Source | null;
  relationship_owner: Owner | null;
  website: string | null;
  context: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  name: string;
  organization_id: string;
  title: string | null;
  warmth: Warmth | null;
  email: string | null;
  phone_whatsapp: string | null;
  relationship_notes: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Opportunity {
  id: string;
  name: string;
  organization_id: string;
  stage: Stage;
  owner: Owner | null;
  cohort_seats: number | null;
  value_usd: number | string | null;
  expected_close: string | null;
  price_reaction: PriceReaction | null;
  renewal_trigger_date: string | null;
  next_action: string | null;
  next_action_owner: Owner | null;
  next_action_due: string | null;
  created_at: string;
  updated_at: string;
}

export interface Interaction {
  id: string;
  occurred_on: string;
  organization_id: string;
  contact_id: string | null;
  channel: Channel | null;
  logged_by: Owner | null;
  summary: string | null;
  outcome: string | null;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  title: string;
  organization_id: string | null;
  owner: Owner | null;
  due_date: string | null;
  status: TaskStatus;
  created_at: string;
  updated_at: string;
}

/** Rows joined with their organization's name for list display. */
export type WithOrgName<T> = T & { organizations: { name: string } | null };
/** Interactions additionally carry an optional contact name. */
export type InteractionRow = WithOrgName<Interaction> & {
  contacts: { name: string } | null;
};

/** A lightweight option for organization/contact dropdowns. */
export interface OrgOption {
  id: string;
  name: string;
}
export interface ContactOption {
  id: string;
  name: string;
  organization_id: string;
}

/** dashboard_kpis view (single row). */
export interface DashboardKpis {
  open_pipeline_value: number | string;
  open_opportunity_count: number;
  committed_value: number | string;
  prices_presented_count: number;
  overdue_count: number;
  missing_data_count: number;
}

export interface StageCount {
  stage: Stage;
  count: number;
}
export interface SourceCount {
  source: Source;
  count: number;
}
