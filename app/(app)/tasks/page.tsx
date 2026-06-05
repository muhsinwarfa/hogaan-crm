import { listTasks } from "@/lib/queries";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { DataTable, type Column, type DataRow } from "@/components/DataTable";
import { ExportLink } from "@/components/ExportLink";
import { cell, formatDate, isOverdue } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tasks · Hogaan CRM" };

const columns: Column[] = [
  { header: "Title" },
  { header: "Organization" },
  { header: "Owner" },
  { header: "Due" },
  { header: "Status" },
];

export default async function TasksPage() {
  const rows = await listTasks();

  const data: DataRow[] = rows.map((t) => {
    const overdue = t.status === "Open" && isOverdue(t.due_date);
    return {
      id: t.id,
      href: `/tasks/${t.id}/edit`,
      tone: overdue ? "overdue" : undefined,
      cells: [
        <span className="font-medium text-navy">{t.title}</span>,
        cell(t.organizations?.name),
        cell(t.owner),
        <span className={overdue ? "font-medium text-red-700" : undefined}>
          {formatDate(t.due_date)}
        </span>,
        cell(t.status),
      ],
    };
  });

  return (
    <div className="space-y-5">
      <PageHeader kicker="Follow-ups" title="Tasks" action={{ href: "/tasks/new", label: "+ New" }} />
      {rows.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Track the next things that need doing."
          action={{ href: "/tasks/new", label: "+ New task" }}
        />
      ) : (
        <>
          <DataTable columns={columns} rows={data} />
          <div className="flex justify-end">
            <ExportLink entity="tasks" />
          </div>
        </>
      )}
    </div>
  );
}
