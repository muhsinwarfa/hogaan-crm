import { getSupabase } from "@/lib/supabase/server";
import { csvResponse, toCsv } from "@/lib/csv";
import type { Opportunity, WithOrgName } from "@/lib/types";

export const dynamic = "force-dynamic";

// Opportunities -> Deals
export async function GET() {
  const { data, error } = await getSupabase()
    .from("opportunities")
    .select("*, organizations(name)")
    .order("created_at", { ascending: true });
  if (error) return new Response(error.message, { status: 500 });

  const rows = (data as WithOrgName<Opportunity>[]) ?? [];
  const csv = toCsv(
    [
      "id",
      "name",
      "organization",
      "stage",
      "owner",
      "cohort_seats",
      "value_usd",
      "expected_close",
      "price_reaction",
      "renewal_trigger_date",
      "next_action",
      "next_action_owner",
      "next_action_due",
      "created_at",
      "updated_at",
    ],
    rows.map((o) => [
      o.id,
      o.name,
      o.organizations?.name ?? null,
      o.stage,
      o.owner,
      o.cohort_seats,
      o.value_usd as string | number | null,
      o.expected_close,
      o.price_reaction,
      o.renewal_trigger_date,
      o.next_action,
      o.next_action_owner,
      o.next_action_due,
      o.created_at,
      o.updated_at,
    ]),
  );
  return csvResponse("opportunities.csv", csv);
}
