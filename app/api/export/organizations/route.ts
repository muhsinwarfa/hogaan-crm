import { getSupabase } from "@/lib/supabase/server";
import { csvResponse, toCsv } from "@/lib/csv";
import type { Organization } from "@/lib/types";

export const dynamic = "force-dynamic";

// Organizations -> Companies
export async function GET() {
  const { data, error } = await getSupabase()
    .from("organizations")
    .select("*")
    .order("name", { ascending: true });
  if (error) return new Response(error.message, { status: 500 });

  const rows = (data as Organization[]) ?? [];
  const csv = toCsv(
    [
      "id",
      "name",
      "org_type",
      "geography",
      "source",
      "relationship_owner",
      "website",
      "context",
      "notes",
      "created_at",
      "updated_at",
    ],
    rows.map((o) => [
      o.id,
      o.name,
      o.org_type,
      o.geography,
      o.source,
      o.relationship_owner,
      o.website,
      o.context,
      o.notes,
      o.created_at,
      o.updated_at,
    ]),
  );
  return csvResponse("organizations.csv", csv);
}
