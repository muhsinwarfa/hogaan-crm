import { listOrganizations } from "@/lib/queries";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { DataTable, type Column, type DataRow } from "@/components/DataTable";
import { ExportLink } from "@/components/ExportLink";
import { cell } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Organizations · Hogaan CRM" };

const columns: Column[] = [
  { header: "Name" },
  { header: "Type" },
  { header: "Geography" },
  { header: "Owner" },
  { header: "Source" },
];

export default async function OrganizationsPage() {
  const rows = await listOrganizations();

  const data: DataRow[] = rows.map((o) => ({
    id: o.id,
    href: `/organizations/${o.id}/edit`,
    cells: [
      <span className="font-medium text-navy">{o.name}</span>,
      cell(o.org_type),
      cell(o.geography),
      cell(o.relationship_owner),
      cell(o.source),
    ],
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Relationships"
        title="Organizations"
        action={{ href: "/organizations/new", label: "+ New" }}
      />
      {rows.length === 0 ? (
        <EmptyState
          title="No organizations yet"
          description="Add the first institution you're tracking."
          action={{ href: "/organizations/new", label: "+ New organization" }}
        />
      ) : (
        <>
          <DataTable columns={columns} rows={data} />
          <div className="flex justify-end">
            <ExportLink entity="organizations" />
          </div>
        </>
      )}
    </div>
  );
}
