"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { FormState, friendly, guardedDelete, guardedUpdate, int, num, s } from "./_shared";

function parse(form: FormData) {
  return {
    name: s(form, "name"),
    organization_id: s(form, "organization_id"),
    stage: s(form, "stage") ?? "1. Identified",
    owner: s(form, "owner"),
    cohort_seats: int(form, "cohort_seats"),
    value_usd: num(form, "value_usd"),
    expected_close: s(form, "expected_close"),
    price_reaction: s(form, "price_reaction"),
    renewal_trigger_date: s(form, "renewal_trigger_date"),
    next_action: s(form, "next_action"),
    next_action_owner: s(form, "next_action_owner"),
    next_action_due: s(form, "next_action_due"),
  };
}

/**
 * No orphan deals: every opportunity must carry owner + next_action + next_action_due.
 * The DB keeps these nullable so the health view can flag any that slip through, but
 * the UI refuses to save one without them.
 */
function validate(data: ReturnType<typeof parse>): string | null {
  if (!data.name) return "Name is required.";
  if (!data.organization_id) return "Organization is required.";
  if (!data.owner) return "Owner is required.";
  if (!data.next_action) return "Next action is required.";
  if (!data.next_action_due) return "Next action due date is required.";
  return null;
}

export async function createOpportunity(_prev: FormState, form: FormData): Promise<FormState> {
  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const { error } = await getSupabase().from("opportunities").insert(data);
  if (error) return { error: friendly(error) };

  revalidatePath("/pipeline");
  revalidatePath("/");
  redirect("/pipeline");
}

export async function updateOpportunity(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  const updatedAt = s(form, "updated_at");
  if (!id || !updatedAt) return { error: "Missing record reference." };

  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const result = await guardedUpdate("opportunities", id, updatedAt, data);
  if (result) return result;

  revalidatePath("/pipeline");
  revalidatePath("/");
  redirect("/pipeline");
}

export async function deleteOpportunity(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  if (!id) return { error: "Missing record reference." };

  const result = await guardedDelete("opportunities", id);
  if (result) return result;

  revalidatePath("/pipeline");
  revalidatePath("/");
  redirect("/pipeline");
}
