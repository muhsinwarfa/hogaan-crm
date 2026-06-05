"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { FormState, friendly, guardedDelete, guardedUpdate, s } from "./_shared";

function parse(form: FormData) {
  return {
    title: s(form, "title"),
    organization_id: s(form, "organization_id"),
    owner: s(form, "owner"),
    due_date: s(form, "due_date"),
    status: s(form, "status") ?? "Open",
  };
}

function validate(data: ReturnType<typeof parse>): string | null {
  if (!data.title) return "Title is required.";
  return null;
}

export async function createTask(_prev: FormState, form: FormData): Promise<FormState> {
  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const { error } = await getSupabase().from("tasks").insert(data);
  if (error) return { error: friendly(error) };

  revalidatePath("/tasks");
  revalidatePath("/");
  redirect("/tasks");
}

export async function updateTask(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  const updatedAt = s(form, "updated_at");
  if (!id || !updatedAt) return { error: "Missing record reference." };

  const data = parse(form);
  const invalid = validate(data);
  if (invalid) return { error: invalid };

  const result = await guardedUpdate("tasks", id, updatedAt, data);
  if (result) return result;

  revalidatePath("/tasks");
  revalidatePath("/");
  redirect("/tasks");
}

export async function deleteTask(_prev: FormState, form: FormData): Promise<FormState> {
  const id = s(form, "id");
  if (!id) return { error: "Missing record reference." };

  const result = await guardedDelete("tasks", id);
  if (result) return result;

  revalidatePath("/tasks");
  revalidatePath("/");
  redirect("/tasks");
}
