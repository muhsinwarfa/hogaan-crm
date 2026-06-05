"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { FormState, friendly, guardedDelete, guardedUpdate, s } from "./_shared";

function parse(form: FormData) {
  return {
    name: s(form, "name"),
    organization_id: s(form, "organization_id"),
    title: s(form, "title"),
    warmth: s(form, "warmth"),
    email: s(form, "email"),
    phone_whatsapp: s(form, "phone_whatsapp"),
    relationship_notes: s(form, "relationship_notes"),
    notes: s(form, "notes"),
  };
}

function validate(data: ReturnType<typeof parse>): string | null {
  if (!data.name) return "Name is required.";
  if (!data.organization_id) return "Organization is required.";
  return null;
}

export async function createContact(_prev: FormState, form: FormData): Promise<FormState> {
  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const { error } = await getSupabase().from("contacts").insert(data);
  if (error) return { error: friendly(error) };

  revalidatePath("/contacts");
  redirect("/contacts");
}

export async function updateContact(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  const updatedAt = s(form, "updated_at");
  if (!id || !updatedAt) return { error: "Missing record reference." };

  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const result = await guardedUpdate("contacts", id, updatedAt, data);
  if (result) return result;

  revalidatePath("/contacts");
  redirect("/contacts");
}

export async function deleteContact(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  if (!id) return { error: "Missing record reference." };

  const result = await guardedDelete("contacts", id);
  if (result) return result;

  revalidatePath("/contacts");
  redirect("/contacts");
}
