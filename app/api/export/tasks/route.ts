import { getSupabase } from "@/lib/supabase/server";
import { csvResponse, toCsv } from "@/lib/csv";
import type { Task, WithOrgName } from "@/lib/types";

export const dynamic = "force-dynamic";

// Tasks -> Tasks
export async function GET() {
  const { data, error } = await getSupabase()
    .from("tasks")
    .select("*, organizations(name)")
    .order("created_at", { ascending: true });
  if (error) return new Response(error.message, { status: 500 });

  const rows = (data as WithOrgName<Task>[]) ?? [];
  const csv = toCsv(
    ["id", "title", "organization", "owner", "due_date", "status", "created_at", "updated_at"],
    rows.map((t) => [
      t.id,
      t.title,
      t.organizations?.name ?? null,
      t.owner,
      t.due_date,
      t.status,
      t.created_at,
      t.updated_at,
    ]),
  );
  return csvResponse("tasks.csv", csv);
}
