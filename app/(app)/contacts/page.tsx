import { listContacts } from "@/lib/queries";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { DataTable, type Column, type DataRow } from "@/components/DataTable";
import { ExportLink } from "@/components/ExportLink";
import { cell } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contacts · Hogaan CRM" };

const columns: Column[] = [
  { header: "Name" },
  { header: "Organization" },
  { header: "Title" },
  { header: "Warmth" },
  { header: "Email" },
];

export default async function ContactsPage() {
  const rows = await listContacts();

  const data: DataRow[] = rows.map((c) => ({
    id: c.id,
    href: `/contacts/${c.id}/edit`,
    cells: [
      <span className="font-medium text-navy">{c.name}</span>,
      cell(c.organizations?.name),
      cell(c.title),
      cell(c.warmth),
      cell(c.email),
    ],
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="People"
        title="Contacts"
        action={{ href: "/contacts/new", label: "+ New" }}
      />
      {rows.length === 0 ? (
        <EmptyState
          title="No contacts yet"
          description="Add the people behind your organizations."
          action={{ href: "/contacts/new", label: "+ New contact" }}
        />
      ) : (
        <>
          <DataTable columns={columns} rows={data} />
          <div className="flex justify-end">
            <ExportLink entity="contacts" />
          </div>
        </>
      )}
    </div>
  );
}
