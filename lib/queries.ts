import "server-only";
import { getSupabase } from "./supabase/server";
import { CLOSED_LOST_STAGE } from "./enums";
import type {
  Contact,
  ContactOption,
  DashboardKpis,
  Interaction,
  InteractionRow,
  Opportunity,
  Organization,
  OrgOption,
  SourceCount,
  StageCount,
  Task,
  WithOrgName,
} from "./types";

/** Throw on a Supabase error so the server component surfaces it instead of rendering bad data. */
function unwrap<T>(result: { data: T | null; error: { message: string } | null }): T {
  if (result.error) throw new Error(result.error.message);
  return result.data as T;
}

// ── Organizations ──────────────────────────────────────────────────────────
export async function listOrganizations(): Promise<Organization[]> {
  return unwrap(
    await getSupabase().from("organizations").select("*").order("name", { ascending: true }),
  );
}

export async function getOrganization(id: string): Promise<Organization | null> {
  const { data, error } = await getSupabase()
    .from("organizations")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as Organization | null;
}

/** {id, name} feed for organization dropdowns. */
export async function listOrgOptions(): Promise<OrgOption[]> {
  return unwrap(
    await getSupabase().from("organizations").select("id, name").order("name", { ascending: true }),
  );
}

// ── Contacts ───────────────────────────────────────────────────────────────
export async function listContacts(): Promise<WithOrgName<Contact>[]> {
  return unwrap(
    await getSupabase()
      .from("contacts")
      .select("*, organizations(name)")
      .order("name", { ascending: true }),
  );
}

export async function getContact(id: string): Promise<Contact | null> {
  const { data, error } = await getSupabase()
    .from("contacts")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as Contact | null;
}

/** {id, name, organization_id} feed for contact dropdowns. */
export async function listContactOptions(): Promise<ContactOption[]> {
  return unwrap(
    await getSupabase()
      .from("contacts")
      .select("id, name, organization_id")
      .order("name", { ascending: true }),
  );
}

// ── Opportunities ──────────────────────────────────────────────────────────
export async function listOpportunities(includeClosed: boolean): Promise<WithOrgName<Opportunity>[]> {
  let query = getSupabase()
    .from("opportunities")
    .select("*, organizations(name)")
    .order("stage", { ascending: true })
    .order("next_action_due", { ascending: true, nullsFirst: false });
  if (!includeClosed) query = query.neq("stage", CLOSED_LOST_STAGE);
  return unwrap(await query);
}

export async function getOpportunity(id: string): Promise<Opportunity | null> {
  const { data, error } = await getSupabase()
    .from("opportunities")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as Opportunity | null;
}

// ── Interactions ───────────────────────────────────────────────────────────
export async function listInteractions(): Promise<InteractionRow[]> {
  return unwrap(
    await getSupabase()
      .from("interactions")
      .select("*, organizations(name), contacts(name)")
      .order("occurred_on", { ascending: false }),
  );
}

export async function getInteraction(id: string): Promise<Interaction | null> {
  const { data, error } = await getSupabase()
    .from("interactions")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as Interaction | null;
}

// ── Tasks ──────────────────────────────────────────────────────────────────
export async function listTasks(): Promise<WithOrgName<Task>[]> {
  return unwrap(
    await getSupabase()
      .from("tasks")
      .select("*, organizations(name)")
      .order("status", { ascending: true })
      .order("due_date", { ascending: true, nullsFirst: false }),
  );
}

export async function getTask(id: string): Promise<Task | null> {
  const { data, error } = await getSupabase().from("tasks").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Task | null;
}

// ── Dashboard views ────────────────────────────────────────────────────────
export async function getDashboardKpis(): Promise<DashboardKpis> {
  return unwrap(await getSupabase().from("dashboard_kpis").select("*").single());
}

export async function getPipelineByStage(): Promise<StageCount[]> {
  return unwrap(
    await getSupabase().from("pipeline_by_stage").select("*").order("stage", { ascending: true }),
  );
}

export async function getOrganizationsBySource(): Promise<SourceCount[]> {
  return unwrap(
    await getSupabase()
      .from("organizations_by_source")
      .select("*")
      .order("source", { ascending: true }),
  );
}
