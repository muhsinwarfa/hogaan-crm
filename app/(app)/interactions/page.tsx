import { listInteractions } from "@/lib/queries";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { DataTable, type Column, type DataRow } from "@/components/DataTable";
import { ExportLink } from "@/components/ExportLink";
import { cell, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Interactions · Hogaan CRM" };

const columns: Column[] = [
  { header: "Date" },
  { header: "Organization" },
  { header: "Contact" },
  { header: "Channel" },
  { header: "Summary" },
];

export default async function InteractionsPage() {
  const rows = await listInteractions();

  const data: DataRow[] = rows.map((i) => ({
    id: i.id,
    href: `/interactions/${i.id}/edit`,
    cells: [
      <span className="font-medium text-navy">{formatDate(i.occurred_on)}</span>,
      cell(i.organizations?.name),
      cell(i.contacts?.name),
      cell(i.channel),
      cell(i.summary),
    ],
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Activity"
        title="Interactions"
        action={{ href: "/interactions/new", label: "+ Log" }}
      />
      {rows.length === 0 ? (
        <EmptyState
          title="No interactions logged"
          description="Log a meeting, call, or message — it takes under a minute."
          action={{ href: "/interactions/new", label: "+ Log interaction" }}
        />
      ) : (
        <>
          <DataTable columns={columns} rows={data} />
          <div className="flex justify-end">
            <ExportLink entity="interactions" />
          </div>
        </>
      )}
    </div>
  );
}
