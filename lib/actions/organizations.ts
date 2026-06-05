"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { FormState, friendly, guardedDelete, guardedUpdate, s } from "./_shared";

function parse(form: FormData) {
  return {
    name: s(form, "name"),
    org_type: s(form, "org_type"),
    geography: s(form, "geography"),
    source: s(form, "source"),
    relationship_owner: s(form, "relationship_owner"),
    website: s(form, "website"),
    context: s(form, "context"),
    notes: s(form, "notes"),
  };
}

export async function createOrganization(_prev: FormState, form: FormData): Promise<FormState> {
  const data = parse(form);
  if (!data.name) return { error: "Name is required." };

  const { error } = await getSupabase().from("organizations").insert(data);
  if (error) return { error: friendly(error) };

  revalidatePath("/organizations");
  revalidatePath("/");
  redirect("/organizations");
}

export async function updateOrganization(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  const updatedAt = s(form, "updated_at");
  if (!id || !updatedAt) return { error: "Missing record reference." };

  const data = parse(form);
  if (!data.name) return { error: "Name is required." };

  const result = await guardedUpdate("organizations", id, updatedAt, data);
  if (result) return result;

  revalidatePath("/organizations");
  revalidatePath("/");
  redirect("/organizations");
}

export async function deleteOrganization(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  if (!id) return { error: "Missing record reference." };

  const result = await guardedDelete("organizations", id);
  if (result) return result;

  revalidatePath("/organizations");
  revalidatePath("/");
  redirect("/organizations");
}
