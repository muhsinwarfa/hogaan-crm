import "server-only";
import { getSupabase } from "@/lib/supabase/server";

/** State returned by every form action and read via useActionState for inline errors. */
export type FormState = { error?: string };

export const STALE_ERROR =
  "This record changed since you opened it — reload and retry.";

/** Trimmed string, or null when blank (so empty selects/inputs become SQL NULL). */
export function s(form: FormData, key: string): string | null {
  const v = form.get(key);
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t === "" ? null : t;
}

/** Required trimmed string. */
export function req(form: FormData, key: string): string | null {
  return s(form, key);
}

/** Numeric (decimal) value, or null. */
export function num(form: FormData, key: string): number | null {
  const v = s(form, key);
  if (v === null) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/** Integer value, or null. */
export function int(form: FormData, key: string): number | null {
  const v = s(form, key);
  if (v === null) return null;
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : null;
}

/** Map common Postgres errors to friendly copy; otherwise pass the message through. */
export function friendly(error: { code?: string; message: string }): string {
  if (error.code === "23505") return "A record with that unique value already exists.";
  if (error.code === "23503") return "Remove linked records first (this row is referenced elsewhere).";
  return error.message;
}

/**
 * Update guarded by optimistic concurrency: only writes when the row's updated_at
 * still matches what the form loaded. 0 rows matched → someone else changed it.
 * Returns a FormState error, or null on success.
 */
export async function guardedUpdate(
  table: string,
  id: string,
  updatedAt: string,
  patch: Record<string, unknown>,
): Promise<FormState | null> {
  const { data, error } = await getSupabase()
    .from(table)
    .update(patch)
    .eq("id", id)
    .eq("updated_at", updatedAt)
    .select("id");
  if (error) return { error: friendly(error) };
  if (!data || data.length === 0) return { error: STALE_ERROR };
  return null;
}

/** Delete, translating FK-restrict violations into a friendly message. Returns error or null. */
export async function guardedDelete(table: string, id: string): Promise<FormState | null> {
  const { error } = await getSupabase().from(table).delete().eq("id", id);
  if (error) return { error: friendly(error) };
  return null;
}
