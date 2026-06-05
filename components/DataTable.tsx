import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

export type RowTone = "overdue" | "missing" | undefined;

export interface Column {
  header: string;
  /** Optional extra classes for this column's desktop cell. */
  className?: string;
}

export interface DataRow {
  id: string;
  href: string;
  cells: ReactNode[];
  tone?: RowTone;
}

/**
 * Responsive list: stacked cards below md, a table at md+. Row tone tints overdue
 * (red) and missing-data (gold-amber) rows in both layouts.
 */
export function DataTable({ columns, rows }: { columns: Column[]; rows: DataRow[] }) {
  const cardTone = (t: RowTone) =>
    t === "overdue"
      ? "border-red-200 bg-red-50"
      : t === "missing"
        ? "border-gold/30 bg-gold/5"
        : "border-sky bg-white";
  const rowTone = (t: RowTone) =>
    t === "overdue" ? "bg-red-50" : t === "missing" ? "bg-gold/5" : "";

  return (
    <>
      {/* Mobile: cards */}
      <ul className="space-y-3 md:hidden">
        {rows.map((r) => (
          <li key={r.id}>
            <Link
              href={r.href}
              className={clsx("focus-ring block rounded-2xl border p-4 shadow-sm", cardTone(r.tone))}
            >
              <dl className="space-y-1.5">
                {columns.map((c, i) => (
                  <div key={i} className="flex justify-between gap-3 text-sm">
                    <dt className="shrink-0 text-slate">{c.header}</dt>
                    <dd className="text-right font-medium text-ink">{r.cells[i]}</dd>
                  </div>
                ))}
              </dl>
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop: table */}
      <div className="hidden overflow-hidden rounded-2xl border border-sky bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-ice text-xs uppercase tracking-wide text-slate">
            <tr>
              {columns.map((c, i) => (
                <th key={i} className={clsx("px-4 py-3 font-semibold", c.className)}>
                  {c.header}
                </th>
              ))}
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-sky/60">
            {rows.map((r) => (
              <tr key={r.id} className={clsx("hover:bg-ice/60", rowTone(r.tone))}>
                {r.cells.map((cellNode, i) => (
                  <td key={i} className={clsx("px-4 py-3 align-top text-ink", columns[i]?.className)}>
                    {cellNode}
                  </td>
                ))}
                <td className="px-4 py-3 text-right">
                  <Link href={r.href} className="font-medium text-blue hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
