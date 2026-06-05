import { getSupabase } from "@/lib/supabase/server";
import { csvResponse, toCsv } from "@/lib/csv";
import type { InteractionRow } from "@/lib/types";

export const dynamic = "force-dynamic";

// Interactions -> Activities
export async function GET() {
  const { data, error } = await getSupabase()
    .from("interactions")
    .select("*, organizations(name), contacts(name)")
    .order("occurred_on", { ascending: false });
  if (error) return new Response(error.message, { status: 500 });

  const rows = (data as InteractionRow[]) ?? [];
  const csv = toCsv(
    [
      "id",
      "occurred_on",
      "organization",
      "contact",
      "channel",
      "logged_by",
      "summary",
      "outcome",
      "created_at",
      "updated_at",
    ],
    rows.map((i) => [
      i.id,
      i.occurred_on,
      i.organizations?.name ?? null,
      i.contacts?.name ?? null,
      i.channel,
      i.logged_by,
      i.summary,
      i.outcome,
      i.created_at,
      i.updated_at,
    ]),
  );
  return csvResponse("interactions.csv", csv);
}
