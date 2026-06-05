import { listOpportunities } from "@/lib/queries";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { DataTable, type Column, type DataRow } from "@/components/DataTable";
import { ExportLink } from "@/components/ExportLink";
import { ShowClosedToggle } from "@/components/ShowClosedToggle";
import { HealthBadge } from "@/components/HealthBadge";
import { CLOSED_LOST_STAGE } from "@/lib/enums";
import { cell, formatDate, isOverdue, opportunityHealth, usd } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pipeline · Hogaan CRM" };

const columns: Column[] = [
  { header: "Name" },
  { header: "Organization" },
  { header: "Stage" },
  { header: "Owner" },
  { header: "Value" },
  { header: "Next due" },
  { header: "Health" },
];

export default async function PipelinePage({
  searchParams,
}: {
  searchParams: Promise<{ closed?: string }>;
}) {
  const { closed } = await searchParams;
  const showClosed = closed === "1";
  const rows = await listOpportunities(showClosed);

  const data: DataRow[] = rows.map((o) => {
    const health = opportunityHealth(o);
    const tone = health === "⚠ OVERDUE" ? "overdue" : health === "⚠ MISSING" ? "missing" : undefined;
    const dueOverdue = o.stage !== CLOSED_LOST_STAGE && isOverdue(o.next_action_due);
    return {
      id: o.id,
      href: `/pipeline/${o.id}/edit`,
      tone,
      cells: [
        <span className="font-medium text-navy">{o.name}</span>,
        cell(o.organizations?.name),
        cell(o.stage),
        cell(o.owner),
        o.value_usd != null ? usd(o.value_usd) : "—",
        <span className={dueOverdue ? "font-medium text-red-700" : undefined}>
          {formatDate(o.next_action_due)}
        </span>,
        <HealthBadge health={health} />,
      ],
    };
  });

  return (
    <div className="space-y-5">
      <PageHeader kicker="Deals" title="Pipeline" action={{ href: "/pipeline/new", label: "+ New" }} />
      <div className="flex items-center justify-between gap-3">
        <ShowClosedToggle showClosed={showClosed} />
        {rows.length > 0 ? <ExportLink entity="opportunities" /> : null}
      </div>
      {rows.length === 0 ? (
        <EmptyState
          title={showClosed ? "No opportunities yet" : "No open opportunities"}
          description={
            showClosed
              ? "Add the first deal you're working."
              : "Add a deal, or show closed-lost to see archived ones."
          }
          action={{ href: "/pipeline/new", label: "+ New opportunity" }}
        />
      ) : (
        <DataTable columns={columns} rows={data} />
      )}
    </div>
  );
}
