import { getDashboardKpis, getOrganizationsBySource, getPipelineByStage } from "@/lib/queries";
import { PageHeader } from "@/components/PageHeader";
import { KpiTile } from "@/components/KpiTile";
import { usd } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard · Hogaan CRM" };

function BreakdownTable({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; count: number }[];
}) {
  return (
    <div className="rounded-2xl border border-sky bg-white p-4 shadow-sm sm:p-5">
      <h2 className="font-heading text-sm font-semibold text-navy">{title}</h2>
      <table className="mt-3 w-full text-sm">
        <tbody className="divide-y divide-sky/60">
          {rows.map((r) => (
            <tr key={r.label}>
              <td className="py-2 pr-3 text-slate">{r.label}</td>
              <td className="py-2 text-right font-medium tabular-nums text-ink">{r.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function DashboardPage() {
  const [kpis, byStage, bySource] = await Promise.all([
    getDashboardKpis(),
    getPipelineByStage(),
    getOrganizationsBySource(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <PageHeader kicker="Overview" title="Dashboard" />
        <p className="mt-1 text-sm text-slate">Computed live from your pipeline.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <KpiTile label="Open pipeline" value={usd(kpis.open_pipeline_value)} />
        <KpiTile label="Committed value" value={usd(kpis.committed_value)} />
        <KpiTile label="Open opportunities" value={String(kpis.open_opportunity_count)} />
        <KpiTile label="Prices presented" value={String(kpis.prices_presented_count)} />
        <KpiTile
          label="Overdue"
          value={String(kpis.overdue_count)}
          tone={kpis.overdue_count > 0 ? "overdue" : "default"}
        />
        <KpiTile
          label="Missing data"
          value={String(kpis.missing_data_count)}
          tone={kpis.missing_data_count > 0 ? "missing" : "default"}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <BreakdownTable
          title="Pipeline by stage"
          rows={byStage.map((r) => ({ label: r.stage, count: r.count }))}
        />
        <BreakdownTable
          title="Organizations by source"
          rows={bySource.map((r) => ({ label: r.source, count: r.count }))}
        />
      </div>
    </div>
  );
}
