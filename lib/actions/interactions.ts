"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { todayISO } from "@/lib/format";
import { FormState, friendly, guardedDelete, guardedUpdate, s } from "./_shared";

function parse(form: FormData) {
  return {
    occurred_on: s(form, "occurred_on") ?? todayISO(),
    organization_id: s(form, "organization_id"),
    contact_id: s(form, "contact_id"),
    channel: s(form, "channel"),
    logged_by: s(form, "logged_by"),
    summary: s(form, "summary"),
    outcome: s(form, "outcome"),
  };
}

function validate(data: ReturnType<typeof parse>): string | null {
  if (!data.organization_id) return "Organization is required.";
  return null;
}

export async function createInteraction(_prev: FormState, form: FormData): Promise<FormState> {
  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const { error } = await getSupabase().from("interactions").insert(data);
  if (error) return { error: friendly(error) };

  revalidatePath("/interactions");
  redirect("/interactions");
}

export async function updateInteraction(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  const updatedAt = s(form, "updated_at");
  if (!id || !updatedAt) return { error: "Missing record reference." };

  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const result = await guardedUpdate("interactions", id, updatedAt, data);
  if (result) return result;

  revalidatePath("/interactions");
  redirect("/interactions");
}

export async function deleteInteraction(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  if (!id) return { error: "Missing record reference." };

  const result = await guardedDelete("interactions", id);
  if (result) return result;

  revalidatePath("/interactions");
  redirect("/interactions");
}
