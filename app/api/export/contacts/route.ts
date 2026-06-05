import { getSupabase } from "@/lib/supabase/server";
import { csvResponse, toCsv } from "@/lib/csv";
import type { Contact, WithOrgName } from "@/lib/types";

export const dynamic = "force-dynamic";

// Contacts -> Contacts
export async function GET() {
  const { data, error } = await getSupabase()
    .from("contacts")
    .select("*, organizations(name)")
    .order("name", { ascending: true });
  if (error) return new Response(error.message, { status: 500 });

  const rows = (data as WithOrgName<Contact>[]) ?? [];
  const csv = toCsv(
    [
      "id",
      "name",
      "organization",
      "title",
      "warmth",
      "email",
      "phone_whatsapp",
      "relationship_notes",
      "notes",
      "created_at",
      "updated_at",
    ],
    rows.map((c) => [
      c.id,
      c.name,
      c.organizations?.name ?? null,
      c.title,
      c.warmth,
      c.email,
      c.phone_whatsapp,
      c.relationship_notes,
      c.notes,
      c.created_at,
      c.updated_at,
    ]),
  );
  return csvResponse("contacts.csv", csv);
}
